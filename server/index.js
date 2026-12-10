require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sessions (in-memory — survives server restarts via short maxAge)
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
}));

// API routes
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/moonfam', require('./moonfam').router);
app.use('/api/applications', require('./routes/applications'));
app.use('/admin', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));

// Newsletter signup
app.use('/api/newsletter', require('./routes/newsletter'));

// Public pricing endpoint (no auth) — used by tickets.html and book.html
app.use('/api/public/pricing', require('./routes/public-pricing'));

// Public tribal lunch availability (defined in admin router but needed unauthenticated)
app.get('/api/public/tribal-lunch', (() => {
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(require('path').join(__dirname, '../data/moonfestival.db'));
  return (req, res) => {
    const TRIBAL_CAP = 70;
    const byDay = {};
    ['26','27','28'].forEach(d => {
      const row = db.prepare(`SELECT COALESCE(SUM(guest_count),0) as total FROM bookings WHERE status IN ('paid','pending','upi_pending') AND addons LIKE ?`).get(`%Tribal Lunch (${d} Nov)%`);
      const booked = row ? row.total : 0;
      byDay[d] = { booked, cap: TRIBAL_CAP, remaining: Math.max(0, TRIBAL_CAP - booked), soldOut: booked >= TRIBAL_CAP };
    });
    res.json({ cap: TRIBAL_CAP, byDay });
  };
})());
app.use('/img', require('./routes/images'));

// Until Moon 2027 is started from the dashboard, booking pages go to the holding page.
// Admin, my-booking, pay, UPI/bank pay pages and payment webhooks keep working.
const { seasonOpen } = require('./settings');
// The old stay page is retired: stays are chosen on the tickets page.
app.get(['/stay', '/stay.html'], (req, res) => res.redirect(302, '/tickets'));
// HALFMOON promo is closed: its links show the Moon 2027 loading page (halfmoon.html) instead of tickets.
app.get(['/tickets', '/tickets.html'], (req, res, next) => String(req.query.promo || '').toUpperCase() === 'HALFMOON' ? res.redirect(302, '/halfmoon') : next());
const SEASON_CLOSED_PAGES = ['tickets', 'book', 'pricing', 'accommodations', 'venue', 'festival-pass'];
app.get(SEASON_CLOSED_PAGES.flatMap(p => [`/${p}`, `/${p}.html`]), (req, res, next) => seasonOpen() ? next() : res.redirect(302, '/'));
// Moon Fam page still shows the 2026 line-up: keep it closed until the 2027 line-up is in.
app.get(['/moonfam', '/moonfam.html'], (req, res) => res.redirect(302, '/'));

// Custom payment page + API
app.get('/pay', (req, res) => res.sendFile('pay.html', { root: path.join(__dirname, '..') }));
app.use('/api/custom-payment', require('./routes/custompay'));

// Serve UPI screenshots (admin only — basic auth check done in admin route)
app.use('/data/screenshots', require('./routes/auth').requireAdmin, express.static(path.join(__dirname, '../data/screenshots')));

// Never serve the database, server code, docs or tooling as static files.
// Must stay above the HTML-partials middleware and express.static below.
app.use(require('./private-guard').privateGuard);

// Inject nav + footer partials into HTML pages
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PARTIALS = path.join(ROOT, 'partials');

function getPartial(name) {
  return fs.readFileSync(path.join(PARTIALS, name), 'utf8');
}

app.use((req, res, next) => {
  // Home page: the full 2027 site once the season is started, otherwise the holding page
  const isHome = req.path === '/' || req.path === '/index.html';
  let filePath = path.join(ROOT, isHome ? (seasonOpen() ? 'index.html' : 'coming-2027.html') : req.path);
  // Clean URL support: try appending .html if no extension and file doesn't exist
  if (!path.extname(req.path) && !fs.existsSync(filePath)) {
    const withHtml = filePath + '.html';
    if (fs.existsSync(withHtml)) filePath = withHtml;
  }
  if (!filePath.endsWith('.html') || !fs.existsSync(filePath)) return next();
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace('<!-- NAV -->', getPartial('nav.html'));
  html = html.replace('<!-- FOOTER -->', getPartial('footer.html').replace('{{YEAR}}', String(new Date().getFullYear())));
  res.type('html').send(html);
});

// Allow cross-origin image loads for Facilitator Photos (used in Canva/IG tools)
app.use('/Facilitator%20Photos', (req, res, next) => { res.set('Access-Control-Allow-Origin', '*'); next(); });
app.use('/Facilitator Photos', (req, res, next) => { res.set('Access-Control-Allow-Origin', '*'); next(); });
app.use(express.static(path.join(__dirname, '..')));

const { startDailyReport, sendDailyReport } = require('./whatsapp');
const { sendDailyBackup } = require('./email');

const DB_PATH = path.join(__dirname, '../data/moonfestival.db');

function scheduleDailyBackup() {
  function msUntil(hour, minute) {
    const now = new Date();
    const next = new Date(now);
    next.setHours(hour, minute, 0, 0);
    if (next <= now) next.setDate(next.getDate() + 1);
    return next - now;
  }
  // Fire at 08:00 every day
  setTimeout(function fire() {
    sendDailyBackup(DB_PATH).catch(e => console.error('[backup] Daily backup failed:', e.message));
    setTimeout(fire, 24 * 60 * 60 * 1000);
  }, msUntil(8, 0));
  console.log('[backup] Daily backup scheduled at 08:00');
}

const PORT = process.env.PORT || 4000;
const server = app.listen(PORT, () => {
  console.log(`\n🌙 Moon Festival server running at http://localhost:${PORT}`);
  console.log(`   Admin dashboard: http://localhost:${PORT}/admin\n`);
  startDailyReport();
  scheduleDailyBackup();
});

// Graceful shutdown: on a deploy/restart (pm2 sends SIGINT/SIGTERM) checkpoint
// the SQLite WAL and close the DB so recent bookings are never lost. This is the
// fix for the WAL-loss-on-restart data-loss bug.
const { closeDb } = require('./db');
let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`[shutdown] ${signal} received — checkpointing DB and closing`);
  try { closeDb(); } catch (e) { console.error('[shutdown] closeDb failed:', e.message); }
  try { server.close(() => process.exit(0)); } catch (_) { process.exit(0); }
  // Hard fallback if connections keep the socket open
  setTimeout(() => process.exit(0), 3000).unref();
}
process.on('SIGINT',  () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
