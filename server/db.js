const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const db = new DatabaseSync(path.join(dataDir, 'moonfestival.db'));

db.exec(`PRAGMA journal_mode = WAL`);
db.exec(`PRAGMA foreign_keys = ON`);
// Durability hardening (prevents the WAL-loss-on-restart bug):
// - synchronous=NORMAL is safe under WAL and fsyncs at each checkpoint
// - autocheckpoint every 100 pages (~400KB) so the main .db never lags far behind
// - busy_timeout so a concurrent checkpoint/writer waits instead of erroring
try { db.exec(`PRAGMA synchronous = NORMAL`); } catch (_) {}
try { db.exec(`PRAGMA wal_autocheckpoint = 100`); } catch (_) {}
try { db.exec(`PRAGMA busy_timeout = 5000`); } catch (_) {}

db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_ref         TEXT UNIQUE,
    venue               TEXT NOT NULL,
    room_type           TEXT NOT NULL,
    total_price         TEXT NOT NULL,
    guest_count         INTEGER NOT NULL DEFAULT 1,
    status              TEXT NOT NULL DEFAULT 'pending',
    razorpay_order_id   TEXT,
    razorpay_payment_id TEXT,
    gst_number          TEXT,
    gst_name            TEXT,
    email_sent          INTEGER DEFAULT 0,
    created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
    paid_at             DATETIME
  );

  CREATE TABLE IF NOT EXISTS guests (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id   INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    guest_number INTEGER NOT NULL,
    full_name    TEXT NOT NULL,
    whatsapp     TEXT NOT NULL,
    email        TEXT NOT NULL,
    city         TEXT,
    age          INTEGER,
    gender       TEXT,
    address      TEXT,
    state        TEXT,
    pin          TEXT,
    room_number  TEXT,
    notes        TEXT
  );
`);

// Migrate existing DBs — add columns if they don't exist yet
const existingBookingCols = db.prepare("PRAGMA table_info(bookings)").all().map(r => r.name);
if (!existingBookingCols.includes('gst_number'))  db.exec("ALTER TABLE bookings ADD COLUMN gst_number TEXT");
if (!existingBookingCols.includes('gst_name'))    db.exec("ALTER TABLE bookings ADD COLUMN gst_name TEXT");
if (!existingBookingCols.includes('email_sent'))  db.exec("ALTER TABLE bookings ADD COLUMN email_sent INTEGER DEFAULT 0");
if (!existingBookingCols.includes('addons'))        db.exec("ALTER TABLE bookings ADD COLUMN addons TEXT");
if (!existingBookingCols.includes('payment_method')) db.exec("ALTER TABLE bookings ADD COLUMN payment_method TEXT");
if (!existingBookingCols.includes('upi_screenshot')) db.exec("ALTER TABLE bookings ADD COLUMN upi_screenshot TEXT");
if (!existingBookingCols.includes('arrival_date'))   db.exec("ALTER TABLE bookings ADD COLUMN arrival_date TEXT");
if (!existingBookingCols.includes('organizer_note')) db.exec("ALTER TABLE bookings ADD COLUMN organizer_note TEXT");
if (!existingBookingCols.includes('addons_collected')) db.exec("ALTER TABLE bookings ADD COLUMN addons_collected INTEGER DEFAULT 0");
if (!existingBookingCols.includes('payment_link_url')) db.exec("ALTER TABLE bookings ADD COLUMN payment_link_url TEXT");
if (!existingBookingCols.includes('extra_addons')) db.exec("ALTER TABLE bookings ADD COLUMN extra_addons TEXT");
if (!existingBookingCols.includes('addons_collection_method')) db.exec("ALTER TABLE bookings ADD COLUMN addons_collection_method TEXT");
if (!existingBookingCols.includes('addons_collected_at')) db.exec("ALTER TABLE bookings ADD COLUMN addons_collected_at TEXT");
// Admin add-ons sent on a payment link (snapshot at link creation) and those confirmed paid by the Razorpay webhook.
// Paid items tick in "Booked by guest" on the dashboard. Kept separate from `addons` so total_price is never touched.
if (!existingBookingCols.includes('no_gst')) db.exec("ALTER TABLE bookings ADD COLUMN no_gst INTEGER DEFAULT 0");
// Payments a guest made directly to a property (not to Moon). JSON list, display only.
if (!existingBookingCols.includes('direct_payments')) db.exec("ALTER TABLE bookings ADD COLUMN direct_payments TEXT");
// Meta ad attribution: pixel cookies + browser details captured when the booking is made, and when the Purchase was reported.
for (const col of ['meta_fbp', 'meta_fbc', 'meta_ip', 'meta_ua', 'meta_capi_sent_at']) {
  if (!existingBookingCols.includes(col)) db.exec(`ALTER TABLE bookings ADD COLUMN ${col} TEXT`);
}
if (!existingBookingCols.includes('addon_link_items')) db.exec("ALTER TABLE bookings ADD COLUMN addon_link_items TEXT");
if (!existingBookingCols.includes('addons_paid_items')) db.exec("ALTER TABLE bookings ADD COLUMN addons_paid_items TEXT");
if (!existingBookingCols.includes('deleted_at')) db.exec("ALTER TABLE bookings ADD COLUMN deleted_at TEXT");
if (!existingBookingCols.includes('transfer_email_pending')) db.exec("ALTER TABLE bookings ADD COLUMN transfer_email_pending INTEGER DEFAULT 0");
if (!existingBookingCols.includes('discount')) db.exec("ALTER TABLE bookings ADD COLUMN discount INTEGER DEFAULT 0");
if (!existingBookingCols.includes('discount_reason')) db.exec("ALTER TABLE bookings ADD COLUMN discount_reason TEXT");
if (!existingBookingCols.includes('phase')) db.exec("ALTER TABLE bookings ADD COLUMN phase TEXT");
if (!existingBookingCols.includes('source')) db.exec("ALTER TABLE bookings ADD COLUMN source TEXT DEFAULT 'public'");
if (!existingBookingCols.includes('razorpay_fee_pct')) db.exec("ALTER TABLE bookings ADD COLUMN razorpay_fee_pct REAL DEFAULT 0.0242");
if (!existingBookingCols.includes('promo_code')) db.exec("ALTER TABLE bookings ADD COLUMN promo_code TEXT");

// Backfill phase for any existing bookings that don't have it set yet.
// All bookings created before the phase-tracking fix are Early Bird (Aug 2026 window).
db.exec("UPDATE bookings SET phase = 'earlyBird' WHERE phase IS NULL AND deleted_at IS NULL");

db.exec(`CREATE TABLE IF NOT EXISTS addon_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_ref TEXT NOT NULL,
  note TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
)`);

db.exec(`CREATE TABLE IF NOT EXISTS booking_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_ref TEXT NOT NULL,
  type TEXT NOT NULL,
  note TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
)`);


// Migration for existing DBs that have old guests schema
const existingGuestCols = db.prepare("PRAGMA table_info(guests)").all().map(r => r.name);
if (!existingGuestCols.includes('address'))     db.exec("ALTER TABLE guests ADD COLUMN address TEXT");
if (!existingGuestCols.includes('state'))       db.exec("ALTER TABLE guests ADD COLUMN state TEXT");
if (!existingGuestCols.includes('pin'))         db.exec("ALTER TABLE guests ADD COLUMN pin TEXT");
if (!existingGuestCols.includes('gender'))      db.exec("ALTER TABLE guests ADD COLUMN gender TEXT");
if (!existingGuestCols.includes('room_number')) db.exec("ALTER TABLE guests ADD COLUMN room_number TEXT");
if (!existingGuestCols.includes('notes'))       db.exec("ALTER TABLE guests ADD COLUMN notes TEXT");

db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    form_type    TEXT NOT NULL,
    form_label   TEXT NOT NULL,
    applicant    TEXT,
    email        TEXT,
    whatsapp     TEXT,
    fields_json  TEXT NOT NULL,
    status       TEXT NOT NULL DEFAULT 'new',
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS room_label_overrides (
    venue     TEXT NOT NULL,
    old_label TEXT NOT NULL,
    new_label TEXT NOT NULL,
    PRIMARY KEY (venue, old_label)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS room_hotel_numbers (
    venue        TEXT NOT NULL,
    label        TEXT NOT NULL,
    hotel_number TEXT NOT NULL,
    PRIMARY KEY (venue, label)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS newsletter (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    email      TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`CREATE TABLE IF NOT EXISTS promo_codes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  code        TEXT UNIQUE NOT NULL COLLATE NOCASE,
  discount    INTEGER NOT NULL,
  max_uses    INTEGER DEFAULT NULL,
  used_count  INTEGER NOT NULL DEFAULT 0,
  active      INTEGER NOT NULL DEFAULT 1,
  description TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// Migrations
try { db.exec(`ALTER TABLE bookings ADD COLUMN admin_verified INTEGER DEFAULT 0`); } catch(_) {}
try { db.exec(`ALTER TABLE bookings ADD COLUMN admin_verified_at DATETIME`); } catch(_) {}
try { db.exec(`ALTER TABLE bookings ADD COLUMN promo_code TEXT`); } catch(_) {}
try { db.exec(`ALTER TABLE promo_codes ADD COLUMN discount_type TEXT NOT NULL DEFAULT 'flat'`); } catch(_) {}
// Acceptance-email delivery tracking on applications (surface silent send failures)
try { db.exec(`ALTER TABLE applications ADD COLUMN accept_email_status TEXT`); } catch(_) {}
try { db.exec(`ALTER TABLE applications ADD COLUMN accept_email_error TEXT`); } catch(_) {}
try { db.exec(`ALTER TABLE applications ADD COLUMN accept_email_at DATETIME`); } catch(_) {}

// Moon 2026 used MF-0001 to MF-0236. 2027 bookings continue after that so no number repeats.
const LAST_2026_REF = 236;

function nextRef() {
  const row = db.prepare("SELECT MAX(CAST(SUBSTR(booking_ref,4) AS INTEGER)) as m FROM bookings WHERE booking_ref LIKE 'MF-%'").get();
  return 'MF-' + String(Math.max(row.m || 0, LAST_2026_REF) + 1).padStart(4, '0');
}

// Guests whose 2026 payment carries forward to the next festival (filled by "Start Moon 2027")
db.exec(`CREATE TABLE IF NOT EXISTS carry_forwards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_ref TEXT NOT NULL,
  guest_name TEXT,
  whatsapp TEXT,
  email TEXT,
  city TEXT,
  credit_incl_gst INTEGER NOT NULL DEFAULT 0,
  note TEXT,
  used_on_ref TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// Fold the WAL sidecar into the main .db file. TRUNCATE resets the WAL after.
function checkpoint() {
  try { db.exec('PRAGMA wal_checkpoint(TRUNCATE)'); } catch (_) {}
}

// Checkpoint + close cleanly. Called from the process shutdown handlers so a
// deploy/restart can never leave recent writes stranded in the WAL again.
function closeDb() {
  try { checkpoint(); } catch (_) {}
  try { db.close(); } catch (_) {}
}

// Safety net independent of clean shutdown: fold the WAL into the main DB every
// 30s, so even an un-graceful kill (OOM, power loss) loses at most ~30s of writes.
// unref() so this timer never keeps the process alive on its own.
try { setInterval(checkpoint, 30000).unref(); } catch (_) {}

module.exports = { db, nextRef, checkpoint, closeDb };
