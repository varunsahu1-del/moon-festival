// Meta Conversions API: server-side Purchase event.
// Sent once per booking, the moment the booking becomes paid (online payment, webhook or admin).
// Requires META_CAPI_TOKEN in .env. Without it nothing is sent.
// Optional META_TEST_EVENT_CODE in .env sends events to Meta's "Test events" screen only.
// Pixel ID is hard-coded because it never changes across environments.
//
// The browser pixel sends the same Purchase with eventID "purchase-<booking ref>";
// Meta uses that shared id to count the two as one.

const https = require('https');
const crypto = require('crypto');

const PIXEL_ID = '2620039581784763';
const API_VERSION = 'v24.0';

const hash = v => v ? crypto.createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex') : undefined;

function purchaseEventId(bookingRef) { return 'purchase-' + bookingRef; }

// Read the pixel's cookies, IP and browser from the request that creates a booking.
function attributionFromRequest(req) {
  const out = { fbp: null, fbc: null, ip: null, ua: null };
  try {
    const cookies = {};
    String(req.headers.cookie || '').split(';').forEach(part => {
      const i = part.indexOf('=');
      if (i > 0) cookies[part.slice(0, i).trim()] = part.slice(i + 1).trim();
    });
    const clean = v => (v && /^fb\.[\w.\-]{1,300}$/.test(v)) ? v : null;
    out.fbp = clean(cookies._fbp);
    out.fbc = clean(cookies._fbc);
    const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    out.ip = (fwd || req.socket?.remoteAddress || '').slice(0, 64) || null;
    out.ua = String(req.headers['user-agent'] || '').slice(0, 400) || null;
  } catch (_) {}
  return out;
}

function buildPurchasePayload({ bookingRef, amountINR, venue, roomType, email, phone, fbp, fbc, ip, ua }) {
  const userData = {};
  if (email) userData.em = [hash(email)];
  if (phone) {
    let digits = String(phone).replace(/\D/g, '').replace(/^0+/, '');
    if (digits.length === 10) digits = '91' + digits; // Indian number without country code
    if (digits) userData.ph = [hash(digits)];
  }
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;
  if (ip) userData.client_ip_address = ip;
  if (ua) userData.client_user_agent = ua;

  const body = {
    data: [{
      event_name: 'Purchase',
      event_time: Math.floor(Date.now() / 1000),
      event_id: purchaseEventId(bookingRef),
      action_source: 'website',
      event_source_url: 'https://moonfestival.in/tickets.html',
      user_data: userData,
      custom_data: {
        currency: 'INR',
        value: amountINR,
        content_name: `${venue} · ${roomType}`,
        order_id: bookingRef,
      },
    }],
  };
  if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;
  return body;
}

// Low-level send. onDone(ok) is called once with true only when Meta accepted the event.
function sendCapiPurchase(event, onDone) {
  const done = ok => { try { if (onDone) onDone(ok); } catch (_) {} };
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return done(false); // not configured: send nothing

  const payload = JSON.stringify(buildPurchasePayload(event));
  const options = {
    hostname: 'graph.facebook.com',
    path: `/${API_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
  };
  const req = https.request(options, res => {
    let body = '';
    res.on('data', d => { body += d; });
    res.on('end', () => {
      if (res.statusCode !== 200) console.error('[capi] Purchase event failed:', res.statusCode, body.slice(0, 200));
      done(res.statusCode === 200);
    });
  });
  req.on('error', e => { console.error('[capi] request error:', e.message); done(false); });
  req.setTimeout(10000, () => req.destroy(new Error('timeout')));
  req.write(payload);
  req.end();
}

// Report a paid booking to Meta, once. Safe to call from every place that marks a booking paid:
// it never throws, never blocks the caller, and skips bookings already reported.
function reportPurchase(db, bookingRef) {
  try {
    if (!process.env.META_CAPI_TOKEN || !bookingRef) return;
    const bk = db.prepare('SELECT * FROM bookings WHERE booking_ref=?').get(bookingRef);
    if (!bk || bk.status !== 'paid' || bk.meta_capi_sent_at) return;
    const guest1 = db.prepare('SELECT email, whatsapp FROM guests WHERE booking_id=? AND guest_number=1').get(bk.id);
    const amountINR = Math.round(parseFloat(String(bk.total_price || '0').replace(/[^\d.]/g, '')) || 0);
    if (amountINR <= 0) return; // free / complimentary bookings are not purchases
    sendCapiPurchase({
      bookingRef,
      amountINR,
      venue: bk.venue || '',
      roomType: bk.room_type || '',
      email: guest1?.email || '',
      phone: guest1?.whatsapp || '',
      fbp: bk.meta_fbp, fbc: bk.meta_fbc, ip: bk.meta_ip, ua: bk.meta_ua,
    }, ok => {
      if (ok) db.prepare('UPDATE bookings SET meta_capi_sent_at=CURRENT_TIMESTAMP WHERE booking_ref=? AND meta_capi_sent_at IS NULL').run(bookingRef);
    });
  } catch (e) { console.error('[capi] error preparing event:', e.message); }
}

module.exports = { sendCapiPurchase, reportPurchase, attributionFromRequest, buildPurchasePayload, purchaseEventId };
