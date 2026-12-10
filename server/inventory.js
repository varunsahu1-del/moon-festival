// Inventory configuration
// unit: 'beds'  → count guests booked (each person = 1 bed)
// unit: 'rooms' → count bookings (each booking = 1 room)
// gender_rule:
//   'any'         → no gender restriction (mixed dorm, private rooms)
//   'female_only' → only females allowed
//   'same_gender' → males with males, females with females (split across rooms)

const INVENTORY = [
  // Bhakti Kutir
  // same_gender (reopened for men 2026-11-23; was briefly female_only that day). Existing bookings are untouched.
  { venue: 'Bhakti Kutir', room_type: 'Double Sharing', unit: 'beds',  capacity: 26, rooms: 13, room_size: 2, gender_rule: 'same_gender', label: '13 rooms × 2' },
  { venue: 'Bhakti Kutir', room_type: 'Triple Sharing', unit: 'beds',  capacity: 18, rooms: 6,  room_size: 3, gender_rule: 'same_gender', label: '6 rooms × 3' },
  // Was 3 rooms; the third was converted into the 'Room for 4' below (2026-11-15).
  { venue: 'Bhakti Kutir', room_type: 'Private Room',   unit: 'rooms', capacity: 2,  rooms: 2,  room_size: 1, gender_rule: 'any',         label: '2 rooms' },
  { venue: 'Bhakti Kutir', room_type: '4 Bed Female Dorm', unit: 'beds',  capacity: 4,  rooms: 1,  room_size: 4, gender_rule: 'female_only', label: '4 beds' },
  { venue: 'Bhakti Kutir', room_type: '6 Bed Mixed Dorm', unit: 'beds',  capacity: 6,  rooms: 1,  room_size: 6, gender_rule: 'any',         label: '6 beds' },
  // 4 sharing room (one room, 4 single beds, mixed). Shown on its own card in tickets.html.
  { venue: 'Bhakti Kutir', room_type: 'Room for 4',     unit: 'beds',  capacity: 4,  rooms: 1,  room_size: 4, gender_rule: 'any',         label: '4 beds' },
  // Destiny (combined pool of 5 rooms)
  // 4 double rooms (DT-D01..D04). DT-D04 is the flexible last room: it can be booked private or double.
  { venue: 'Destiny', room_type: 'Double Sharing', unit: 'beds',  capacity: 8,  rooms: 4, room_size: 2, gender_rule: 'same_gender', label: '4 rooms × 2 beds (DT-D04 also private)' },
  { venue: 'Destiny', room_type: 'Private Room',   unit: 'rooms', capacity: 1,  rooms: 1, room_size: 1, gender_rule: 'any',         label: '1 room' },
  // Ourem Palace (Moon 2027: 10 rooms, fixed split: 5 double + 5 private; the two types do not share rooms).
  { venue: 'Ourem Palace', room_type: 'Double Sharing', unit: 'beds',  capacity: 10, rooms: 5,  room_size: 2, gender_rule: 'same_gender', label: '5 rooms × 2 beds' },
  { venue: 'Ourem Palace', room_type: 'Private Room',   unit: 'rooms', capacity: 5,  rooms: 5,  room_size: 1, gender_rule: 'any',         label: '5 rooms' },
  // Teraria (combined pool of 5 rooms)
  { venue: 'Teraria', room_type: 'Double Sharing', unit: 'beds',  capacity: 4,  rooms: 2, room_size: 2, gender_rule: 'same_gender', label: '2 rooms × 2 beds' },
  { venue: 'Teraria', room_type: 'Triple Sharing', unit: 'beds',  capacity: 3,  rooms: 1, room_size: 3, gender_rule: 'same_gender', label: '1 room × 3 beds' },
  { venue: 'Teraria', room_type: 'Private Room',   unit: 'rooms', capacity: 2,  rooms: 2, room_size: 1, gender_rule: 'any',         label: '2 rooms' },
  // La La Land Chalets (7 double + 5 private)
  { venue: 'La La Land Chalets', room_type: 'Double Sharing', unit: 'beds',  capacity: 14, rooms: 7, room_size: 2, gender_rule: 'same_gender', label: '7 rooms × 2 beds' },
  { venue: 'La La Land Chalets', room_type: 'Private Room',   unit: 'rooms', capacity: 5,  rooms: 5, room_size: 1, gender_rule: 'any',         label: '5 rooms' },
  // La La Land Cottages (2 double + 3 private)
  { venue: 'La La Land Cottages', room_type: 'Double Sharing', unit: 'beds',  capacity: 4, rooms: 2, room_size: 2, gender_rule: 'same_gender', label: '2 rooms × 2 beds' },
  { venue: 'La La Land Cottages', room_type: 'Private Room',   unit: 'rooms', capacity: 3, rooms: 3, room_size: 1, gender_rule: 'any',         label: '3 rooms' },
  // La Rocha (3 categories, 3 rooms each: 2 double sharing + 1 private)
  { venue: 'La Rocha · Sea View',       room_type: 'Double Sharing', unit: 'beds',  capacity: 2, rooms: 1, room_size: 2, gender_rule: 'same_gender', label: '1 room × 2 beds' },
  { venue: 'La Rocha · Sea View',       room_type: 'Private Room',   unit: 'rooms', capacity: 2, rooms: 2, room_size: 1, gender_rule: 'any',         label: '2 rooms' },
  { venue: 'La Rocha · Upper Sea View', room_type: 'Double Sharing', unit: 'beds',  capacity: 2, rooms: 1, room_size: 2, gender_rule: 'same_gender', label: '1 room × 2 beds' },
  { venue: 'La Rocha · Upper Sea View', room_type: 'Private Room',   unit: 'rooms', capacity: 2, rooms: 2, room_size: 1, gender_rule: 'any',         label: '2 rooms' },
  { venue: 'La Rocha · Deluxe',         room_type: 'Double Sharing', unit: 'beds',  capacity: 2, rooms: 1, room_size: 2, gender_rule: 'same_gender', label: '1 room × 2 beds' },
  { venue: 'La Rocha · Deluxe',         room_type: 'Private Room',   unit: 'rooms', capacity: 2, rooms: 2, room_size: 1, gender_rule: 'any',         label: '2 rooms' },
  { venue: 'Festival Access', room_type: 'Full Festival Pass',          unit: 'beds', capacity: 999, room_size: 1, gender_rule: 'any', label: 'unlimited' },
  { venue: 'Festival Access', room_type: 'Weekend Pass',                unit: 'beds', capacity: 200, room_size: 1, gender_rule: 'any', label: '200 passes' },
  { venue: 'Festival Access', room_type: 'Single Day Pass',             unit: 'beds', capacity: 300, room_size: 1, gender_rule: 'any', label: '300 passes' },
  { venue: 'Festival Access', room_type: 'Luna Viajera – Latin Fusion Band',    unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Martin – Ecstatic Ceremony',          unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Chris Fitchew – The Elevate Show',    unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Bageecha – Hindi Film Retro Band',    unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Annida – Ecstatic Ceremony',          unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Kaprila – Moon Choir',                unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Aditya – Afro Drum Circle',           unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Chris Fitchew – Moon Olympics',       unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'tickets' },
  { venue: 'Festival Access', room_type: 'Moon Fam 1 Day Pass',         unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
  { venue: 'Festival Access', room_type: 'Moon Fam 2 Day Pass',         unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
  { venue: 'Festival Access', room_type: 'Moon Fam 3 Day Pass',         unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
  { venue: 'Festival Access', room_type: 'Moon Fam Workshops',          unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
  { venue: 'Festival Access', room_type: 'Moon Fam Gigs',              unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
  { venue: 'Festival Access', room_type: 'Moon Fam Cart',              unit: 'beds', capacity: 500, room_size: 1, gender_rule: 'any', label: 'guest list' },
];

// Predefined room labels for each venue/type
// Used to render a fixed grid — every slot always visible (occupied or Available)
const ROOM_LABELS = {
  'Destiny': [
    'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5',
  ],
  'Teraria': [
    'T-1', 'T-2', 'T-3', 'T-4', 'T-5',
  ],
  'Ourem Palace': {
    'Double Sharing': ['OW-D01','OW-D02','OW-D03','OW-D04','OW-D05'],
    'Private Room':   ['OW-P01','OW-P02','OW-P03','OW-P04','OW-P05'],
  },
  'La La Land Chalets': {
    'Double Sharing': ['LLC-D01','LLC-D02','LLC-D03','LLC-D04','LLC-D05','LLC-D06','LLC-D07'],
    'Private Room':   ['LLC-P01','LLC-P02','LLC-P03','LLC-P04','LLC-P05'],
  },
  'La La Land Cottages': {
    'Double Sharing': ['LLE-D01','LLE-D02'],
    'Private Room':   ['LLE-P01','LLE-P02','LLE-P03'],
  },
  'Bhakti Kutir': {
    'Double Sharing': ['BK-D01','BK-D02','BK-D03','BK-D04','BK-D05','BK-D06','BK-D07','BK-D08','BK-D09','BK-D10','BK-D11','BK-D13','BK-D14'],
    'Triple Sharing': ['BK-T01','BK-T02','BK-T03','BK-T04','BK-T05','BK-T06'],
    'Private Room':    ['BK-S01','BK-S03'],
    '4 Bed Female Dorm': ['DORM-F4'],
    '6 Bed Mixed Dorm': ['DORM-M6'],
    'Room for 4':     ['BK-Q01'],
  },
  'La Rocha · Sea View': {
    'Double Sharing': ['LRS-D01'],
    'Private Room':   ['LRS-P01','LRS-P02'],
  },
  'La Rocha · Upper Sea View': {
    'Double Sharing': ['LRU-D01'],
    'Private Room':   ['LRU-P01','LRU-P02'],
  },
  'La Rocha · Deluxe': {
    'Double Sharing': ['LRD-D01'],
    'Private Room':   ['LRD-P01','LRD-P02'],
  },
};

// Per-person base prices (excl. GST) — 3 phases + extra day add-on
// earlyBird → phase1 → phase2
// extraDay = optional 25 Nov early check-in add-on (per person)
// food add-on is flat ₹3000/day (brunch + dinner), handled client-side
const PRICING = {
  'Bhakti Kutir': {
    'Double Sharing': { earlyBird: 37500, phase2: 39000, phase3: 40500, phase4: 42000, extraDay: 2500 },
    'Triple Sharing': { earlyBird: 32500, phase2: 34000, phase3: 34500, phase4: 35000, extraDay: 1500 },
    'Private Room':    { earlyBird: 49500, phase2: 50500, phase3: 51500, phase4: 52500, extraDay: 3000 },
    '4 Bed Dorm':     { earlyBird: 28500, phase2: 29500, phase3: 29900, phase4: 30500, extraDay: 800  },
    // Same dorm under its current name (women only). Inventory and tickets.html use "4 Bed Female Dorm";
    // without this entry the server skipped its price check for the room.
    '4 Bed Female Dorm': { earlyBird: 28500, phase2: 29500, phase3: 29900, phase4: 30500, extraDay: 800  },
    '6 Bed Mixed Dorm': { earlyBird: 26500, phase2: 27500, phase3: 28500, phase4: 29500, extraDay: 700  },
    // 4 sharing room: same prices as the 4 Bed Dorm.
    'Room for 4':     { earlyBird: 28500, phase2: 29500, phase3: 30500, phase4: 31500, extraDay: 900  },
  },
  'Marron · Sea View': {
    'Double Sharing': { earlyBird: 54900, phase2: 56500, phase3: 56500, phase4: 59800, extraDay: 4500 },
    'Triple Sharing': { earlyBird: 43900, phase2: 45500, phase3: 45500, phase4: 48800, extraDay: 3000 },
    'Private Room':   { earlyBird: 79100, phase2: 80700, phase3: 80700, phase4: 84000, extraDay: 8500 },
  },
  'Marron · Garden': {
    'Double Sharing': { earlyBird: 43500, phase2: 45100, phase3: 45100, phase4: 48400, extraDay: 3500 },
    'Triple Sharing': { earlyBird: 35800, phase2: 37400, phase3: 37400, phase4: 40700, extraDay: 2500 },
    'Private Room':   { earlyBird: 60400, phase2: 62000, phase3: 62000, phase4: 65300, extraDay: 6500 },
  },
  'Destiny': {
    'Double Sharing': { earlyBird: 60500, phase2: 62200, phase3: 62200, phase4: 65500, extraDay: 7000  },
    'Private Room':   { earlyBird: 90100, phase2: 91700, phase3: 91700, phase4: 95000, extraDay: 12000 },
  },
  'Ourem Palace': {
    'Double Sharing': { earlyBird: 46000, phase2: 47500, phase3: 49000, phase4: 51500, extraDay: 3500 },
    'Triple Sharing': { earlyBird: 39600, phase2: 41300, phase3: 42900, phase4: 44600, extraDay: 2100 },
    'Private Room':   { earlyBird: 58500, phase2: 60500, phase3: 62200, phase4: 65500, extraDay: 6000 },
  },
  'Teraria': {
    'Double Sharing': { earlyBird: 35200, phase2: 36900, phase3: 37400, phase4: 39400, extraDay: 3300 },
    'Triple Sharing': { earlyBird: 32500, phase2: 34100, phase3: 35800, phase4: 35800, extraDay: 1700 },
    'Private Room':   { earlyBird: 49600, phase2: 51300, phase3: 51700, phase4: 54300, extraDay: 5000 },
  },
  'La La Land Chalets': {
    'Double Sharing': { earlyBird: 47900, phase2: 49500, phase3: 43700, phase4: 52800, extraDay: 3000 },
    'Private Room':   { earlyBird: 62600, phase2: 64200, phase3: 54900, phase4: 67500, extraDay: 5000 },
  },
  'La La Land Cottages': {
    'Double Sharing': { earlyBird: 50300, phase2: 52000, phase3: 46200, phase4: 55300, extraDay: 3300 },
    'Private Room':   { earlyBird: 67500, phase2: 69200, phase3: 59800, phase4: 72500, extraDay: 6500 },
  },
  'La Rocha · Sea View': {
    'Double Sharing': { earlyBird: 49500, phase2: 57800, phase3: 57800, phase4: 57800, extraDay: 4000 },
    'Private Room':   { earlyBird: 68900, phase2: 76900, phase3: 76900, phase4: 76900, extraDay: 8000 },
  },
  'La Rocha · Upper Sea View': {
    'Double Sharing': { earlyBird: 48000, phase2: 56700, phase3: 56700, phase4: 56700, extraDay: 4000 },
    'Private Room':   { earlyBird: 66900, phase2: 74700, phase3: 74700, phase4: 74700, extraDay: 8000 },
  },
  'La Rocha · Deluxe': {
    'Double Sharing': { earlyBird: 47000, phase2: 56100, phase3: 56100, phase4: 56100, extraDay: 3500 },
    'Private Room':   { earlyBird: 64500, phase2: 89100, phase3: 89100, phase4: 89100, extraDay: 6500 },
  },
  'Festival Access': {
    'Full Festival Pass':         { flat: 23100, extraDay: 0 },
    'Weekend Pass':               { flat: 16000, extraDay: 0 },
    'Single Day Pass':            { flat: 8300,  extraDay: 0 },
    'Luna Viajera – Latin Fusion Band':  { flat: 1100, extraDay: 0 },
    'Martin – Ecstatic Ceremony':        { flat: 1100, extraDay: 0 },
    'Chris Fitchew – The Elevate Show':  { flat: 1100, extraDay: 0 },
    'Bageecha – Hindi Film Retro Band':  { flat: 1100, extraDay: 0 },
    'Annida – Ecstatic Ceremony':        { flat: 1100, extraDay: 0 },
    'Kaprila – Moon Choir':              { flat: 1100, extraDay: 0 },
    'Aditya – Afro Drum Circle':         { flat: 1100, extraDay: 0 },
    'Chris Fitchew – Moon Olympics':     { flat: 1100, extraDay: 0 },
  },
};

// GST rate applied to all accommodation bookings
const GST_RATE = 0.05;

// Food add-on: brunch + dinner, 3 days × ₹1000/day per person
const FOOD_PRICE_TOTAL = 4500; // Moon 2027 meals add-on (6 meals, 26–28 Nov), per person

// Helper: get per-person price for a given phase
function getPrice(venue, roomType, phase) {
  const tiers = PRICING[venue]?.[roomType];
  if (!tiers) return 0;
  return tiers[phase] ?? tiers.phase2;
}

// Venue → room types (computed from INVENTORY so new entries auto-appear)
const VENUE_ROOMS = {};
for (const item of INVENTORY) {
  if (!VENUE_ROOMS[item.venue]) VENUE_ROOMS[item.venue] = [];
  if (!VENUE_ROOMS[item.venue].includes(item.room_type)) VENUE_ROOMS[item.venue].push(item.room_type);
}

// Venues where all room types share a combined room pool
const COMBINED_CAPACITY = {
  'Marron · Sea View': 11,
  'Marron · Garden':   11,
  'Destiny':           5,
  'Teraria':           5,
};


// ── Count used beds/rooms by status and gender ────────────────────────────────
// Separates full-room bookings (guest_count >= room_size → may be mixed gender, own room)
// from partial bookings (share with strangers → must be same gender).
function getUsed(db, venue, room_type, unit, room_size) {
  if (unit === 'beds') {
    const paid    = db.prepare(`SELECT COALESCE(SUM(b.guest_count),0) as n FROM bookings b WHERE b.venue=? AND b.room_type=? AND b.status='paid' AND (b.deleted_at IS NULL OR b.deleted_at='')`).get(venue, room_type).n;
    const pending = db.prepare(`SELECT COALESCE(SUM(b.guest_count),0) as n FROM bookings b WHERE b.venue=? AND b.room_type=? AND b.status IN ('pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='')`).get(venue, room_type).n;

    const fullRooms = room_size
      ? db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('paid','pending','upi_pending') AND guest_count >= ? AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type, room_size).n
      : 0;

    // All beds for display
    const maleBeds   = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Male'`).get(venue, room_type).n;
    const femaleBeds = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Female'`).get(venue, room_type).n;

    // Partial-only beds (share with strangers — these are the ones that consume gender-segregated space)
    const partialMaleBeds = room_size
      ? db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND b.guest_count < ? AND g.gender='Male'`).get(venue, room_type, room_size).n
      : maleBeds;
    const partialFemaleBeds = room_size
      ? db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND b.guest_count < ? AND g.gender='Female'`).get(venue, room_type, room_size).n
      : femaleBeds;

    return { paid, pending, total: paid + pending, fullRooms, maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds };
  } else {
    if (COMBINED_CAPACITY[venue] !== undefined) {
      const paid    = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND status='paid'`).get(venue).n;
      const pending = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND status IN ('pending','upi_pending')`).get(venue).n;
      const venueItems = INVENTORY.filter(i => i.venue === venue);
      let fullPaid = 0, partialPaid = 0;
      for (const vi of venueItems) {
        if (!vi.room_size || vi.room_size === 1) {
          fullPaid += db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid'`).get(venue, vi.room_type).n;
        } else {
          fullPaid    += db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND guest_count >= ?`).get(venue, vi.room_type, vi.room_size).n;
          partialPaid += db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND guest_count < ?`).get(venue, vi.room_type, vi.room_size).n;
        }
      }
      const maleBeds   = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Male'`).get(venue).n;
      const femaleBeds = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Female'`).get(venue).n;
      return { paid, pending, total: paid + pending, fullRooms: fullPaid, partialRooms: partialPaid, maleBeds, femaleBeds, partialMaleBeds: maleBeds, partialFemaleBeds: femaleBeds };
    }
    const paid    = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type).n;
    const pending = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('pending','upi_pending') AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type).n;
    const fullPaid    = room_size && room_size > 1 ? db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND guest_count >= ? AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type, room_size).n : paid;
    const partialPaid = room_size && room_size > 1 ? db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND guest_count < ? AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type, room_size).n : 0;
    const maleBeds   = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Male'`).get(venue, room_type).n;
    const femaleBeds = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Female'`).get(venue, room_type).n;
    return { paid, pending, total: paid + pending, fullRooms: fullPaid, partialRooms: partialPaid, maleBeds, femaleBeds, partialMaleBeds: maleBeds, partialFemaleBeds: femaleBeds };
  }
}

// ── Helper: rooms consumed by private bookings at a combined venue ────────────
function privateRoomsUsed(db, venue) {
  const venueItems = INVENTORY.filter(i => i.venue === venue && i.room_size === 1);
  let count = 0;
  for (const vi of venueItems) {
    count += db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('paid','pending','upi_pending') AND (deleted_at IS NULL OR deleted_at='')`).get(venue, vi.room_type).n;
  }
  return count;
}

// ── Helper: physical rooms consumed by DS bookings at a combined venue ────────
// Full-room bookings (guest_count >= room_size) occupy exactly 1 room each regardless of gender mix.
// Partial bookings share with same-gender strangers — counted separately per gender.
function dsRoomsUsed(db, venue, room_type, room_size) {
  // All beds for display purposes
  const maleBeds   = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Male'`).get(venue, room_type).n;
  const femaleBeds = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND g.gender='Female'`).get(venue, room_type).n;

  // Full-room bookings — 1 physical room each (may be mixed gender, own room)
  const fullRoomBookings = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('paid','pending','upi_pending') AND guest_count >= ? AND (deleted_at IS NULL OR deleted_at='')`).get(venue, room_type, room_size).n;

  // Partial booking beds only — these consume gender-segregated space
  const partialMaleBeds   = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND b.guest_count < ? AND g.gender='Male'`).get(venue, room_type, room_size).n;
  const partialFemaleBeds = db.prepare(`SELECT COUNT(*) as n FROM guests g JOIN bookings b ON b.id=g.booking_id WHERE COALESCE(g.notes,'') NOT LIKE 'CANCELLED%' AND b.venue=? AND b.room_type=? AND b.status IN ('paid','pending','upi_pending') AND (b.deleted_at IS NULL OR b.deleted_at='') AND b.guest_count < ? AND g.gender='Female'`).get(venue, room_type, room_size).n;

  const partialMaleRooms   = Math.ceil(partialMaleBeds / room_size);
  const partialFemaleRooms = Math.ceil(partialFemaleBeds / room_size);
  const totalRooms = fullRoomBookings + partialMaleRooms + partialFemaleRooms;

  return { maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds, fullRoomBookings, partialMaleRooms, partialFemaleRooms, totalRooms };
}

// ── Main availability check ───────────────────────────────────────────────────
// guests = [{ gender: 'Male'|'Female'|'' }, ...]
// Free beds for one gender, counted room by room (same-gender rooms).
// Live guests are placed by their effective room (guest room, else booking room).
// If any guest has no room yet, returns null and the caller uses the old count.
function genderFreeBeds(db, venue, room_type, labels, room_size, gender) {
  const rows = db.prepare(`
    SELECT COALESCE(g.room_number, b.room_number) AS rn, g.gender AS gender, COUNT(*) AS n
    FROM guests g JOIN bookings b ON b.id = g.booking_id
    WHERE b.venue = ? AND b.room_type = ? AND b.status IN ('paid','pending','upi_pending')
      AND (b.deleted_at IS NULL OR b.deleted_at = '')
      AND COALESCE(g.notes,'') NOT LIKE 'CANCELLED%'
    GROUP BY rn, g.gender`).all(venue, room_type);
  const byRoom = {};
  let unplaced = 0;
  for (const r of rows) {
    if (!r.rn || labels.indexOf(r.rn) < 0) { unplaced += r.n; continue; }
    if (!byRoom[r.rn]) byRoom[r.rn] = { total: 0, other: 0 };
    byRoom[r.rn].total += r.n;
    if (r.gender !== gender) byRoom[r.rn].other += r.n;
  }
  let free = 0;
  for (const label of labels) {
    const occ = byRoom[label] || { total: 0, other: 0 };
    if (occ.other > 0) continue;
    free += Math.max(0, room_size - occ.total);
  }
  if (unplaced > 0) return null;
  return free;
}

// Room types closed to new bookings even though the count shows a free bed.
// Ourem Palace double sharing: the last bed (OW-D02) is taken by facilitator Kunwar, who has no booking.
// Teraria: the last room (property room 1) is taken by facilitator Aditya +2, who has no booking.
// Room types closed to new bookings ("Venue::Room type").
// Moon 2027: Teraria, La La Land and Marron are not taken this year (cards removed from the tickets page).
const CLOSED_ROOM_TYPES = new Set([
  'Teraria::Double Sharing', 'Teraria::Triple Sharing', 'Teraria::Private Room',
  'La La Land Chalets::Double Sharing', 'La La Land Chalets::Private Room',
  'La La Land Cottages::Double Sharing', 'La La Land Cottages::Private Room',
  'Marron · Sea View::Double Sharing', 'Marron · Sea View::Triple Sharing', 'Marron · Sea View::Private Room',
  'Marron · Garden::Double Sharing', 'Marron · Garden::Triple Sharing', 'Marron · Garden::Private Room',
]);

function checkAvailability(db, venue, room_type, guestCount, guests = []) {
  const config = INVENTORY.find(i => i.venue === venue && i.room_type === room_type);
  if (!config) return { available: false, reason: `Unknown venue or room type: ${venue} · ${room_type}` };
  if (CLOSED_ROOM_TYPES.has(`${venue}::${room_type}`)) return { available: false, reason: `${venue} ${room_type} is fully booked.` };

  const newMales   = guests.filter(g => g.gender === 'Male').length;
  const newFemales = guests.filter(g => g.gender === 'Female').length;
  const newUnknown = guestCount - newMales - newFemales;
  const isFullRoom = config.room_size && guestCount >= config.room_size;

  // Any guest with an unrecognised gender blocks gender-restricted rooms
  if (newUnknown > 0 && config.gender_rule !== 'any') {
    return { available: false, reason: `All guests must have a valid gender (Male or Female) for ${venue} ${room_type}.` };
  }

  // Female-only check (universal)
  if (config.gender_rule === 'female_only' && newMales > 0) {
    return { available: false, reason: `${venue} ${room_type} is for females only.` };
  }

  // ── Combined-capacity venues (Destiny, Teraria) ────────────────
  if (COMBINED_CAPACITY[venue] !== undefined) {
    const totalRooms = COMBINED_CAPACITY[venue];
    const privRooms  = privateRoomsUsed(db, venue);

    if (config.room_size === 1) {
      // Booking a private room: need 1 free physical room
      // Count all DS room types at this venue for room consumption
      const dsItems = INVENTORY.filter(i => i.venue === venue && i.room_size > 1);
      let dsTotal = 0;
      for (const di of dsItems) {
        dsTotal += dsRoomsUsed(db, venue, di.room_type, di.room_size).totalRooms;
      }
      if (privRooms + dsTotal + 1 > totalRooms) {
        return { available: false, reason: `${venue} ${room_type} is fully booked.` };
      }
      return { available: true, remaining: totalRooms - privRooms - dsTotal - 1 };
    }

    // Booking a Double Sharing bed
    const roomsAvailForDS = totalRooms - privRooms;
    const { maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds, fullRoomBookings, totalRooms: usedRooms } = dsRoomsUsed(db, venue, room_type, config.room_size);

    // Same-gender rule for partial (stranger-sharing) bookings
    if (config.gender_rule === 'same_gender' && !isFullRoom) {
      if (newMales > 0 && newFemales > 0) {
        return { available: false, reason: `${venue} ${room_type} requires all guests in a booking to be the same gender when sharing with others. Please make separate bookings for male and female guests, or book the entire room.` };
      }
      const newPartialMale   = partialMaleBeds + newMales;
      const newPartialFemale = partialFemaleBeds + newFemales;
      const roomsNeeded = fullRoomBookings + Math.ceil(newPartialMale / config.room_size) + Math.ceil(newPartialFemale / config.room_size);
      if (roomsNeeded > roomsAvailForDS) {
        const genderLabel = newMales > 0 ? 'male' : 'female';
        const otherGender = newMales > 0 ? 'female' : 'male';
        return { available: false, reason: `Not enough ${genderLabel} beds available in ${venue} ${room_type}. The remaining beds are reserved for ${otherGender} guests.` };
      }
      return { available: true };
    }

    // Full-room booking (couple/group fills the whole room) — needs exactly 1 free room
    if (usedRooms + 1 > roomsAvailForDS) {
      return { available: false, reason: `${venue} ${room_type} is fully booked.` };
    }
    return { available: true };
  }

  // ── Standalone venues (Bhakti Kutir, etc.) ───────────────────────────────────
  const { total, fullRooms, maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds } = getUsed(db, venue, room_type, config.unit, config.room_size);
  const need = config.unit === 'beds' ? guestCount : 1;
  const remaining = config.capacity - total;

  // Hard capacity cap — never oversell regardless of gender
  if (remaining < need) {
    return {
      available: false,
      reason: config.unit === 'beds'
        ? `Only ${remaining} bed${remaining !== 1 ? 's' : ''} left in ${venue} ${room_type}.`
        : `${venue} ${room_type} is fully booked.`,
    };
  }

  if (config.gender_rule === 'same_gender' && !isFullRoom) {
    if (newMales > 0 && newFemales > 0) {
      return { available: false, reason: `${venue} ${room_type} requires all guests in a booking to be the same gender when sharing with others. Please make separate bookings for male and female guests, or book the entire room.` };
    }
    if (config.unit === 'beds' && config.room_size && config.rooms) {
      const labels = (ROOM_LABELS[venue] || {})[room_type];
      const roomFree = (Array.isArray(labels) && labels.length)
        ? genderFreeBeds(db, venue, room_type, labels, config.room_size, newMales > 0 ? 'Male' : 'Female')
        : null;
      if (roomFree !== null) {
        // Room by room: a room can take the new guests only if it holds no guest of the other gender.
        const need = newMales + newFemales;
        if (roomFree < need) {
          const genderLabel = newMales > 0 ? 'male' : 'female';
          const otherGender = newMales > 0 ? 'female' : 'male';
          return { available: false, reason: `Not enough ${genderLabel} beds available in ${venue} ${room_type}. The remaining beds are reserved for ${otherGender} guests.` };
        }
      } else {
        // Only count partial-booking beds in gender-room math.
        // Full-room bookings already have their own room; adding them again would double-count.
        const newPartialMale   = partialMaleBeds + newMales;
        const newPartialFemale = partialFemaleBeds + newFemales;
        const roomsNeeded = fullRooms + Math.ceil(newPartialMale / config.room_size) + Math.ceil(newPartialFemale / config.room_size);
        if (roomsNeeded > config.rooms) {
          const genderLabel = newMales > 0 ? 'male' : 'female';
          const otherGender = newMales > 0 ? 'female' : 'male';
          return { available: false, reason: `Not enough ${genderLabel} beds available in ${venue} ${room_type}. The remaining beds are reserved for ${otherGender} guests.` };
        }
      }
    }
  }

  return { available: true, remaining: remaining - need };
}

// ── Inventory stats for dashboard ─────────────────────────────────────────────
function getInventoryStats(db) {
  const seen = new Set();
  const stats = [];

  for (const item of INVENTORY) {
    const key = `${item.venue}::${item.room_type}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (item.venue in COMBINED_CAPACITY) {
      const totalRooms = COMBINED_CAPACITY[item.venue];
      const privRooms  = privateRoomsUsed(db, item.venue);

      if (item.room_size === 1) {
        // Private room stats
        const dsItems = INVENTORY.filter(i => i.venue === item.venue && i.room_size > 1);
        let dsTotalRooms = 0;
        for (const di of dsItems) {
          dsTotalRooms += dsRoomsUsed(db, item.venue, di.room_type, di.room_size).totalRooms;
        }
        const available = Math.max(0, totalRooms - privRooms - dsTotalRooms);
        const pct = Math.round(((totalRooms - available) / totalRooms) * 100);
        const paid    = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND (deleted_at IS NULL OR deleted_at='')`).get(item.venue, item.room_type).n;
        const pending = db.prepare(`SELECT COUNT(*) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('pending','upi_pending') AND (deleted_at IS NULL OR deleted_at='')`).get(item.venue, item.room_type).n;
        stats.push({ venue: item.venue, room_type: item.room_type, label: item.label, gender_rule: item.gender_rule, room_size: item.room_size, unit: 'rooms', capacity: totalRooms, occupied: privRooms, pending, available, maleBeds: 0, femaleBeds: 0, percent: pct, sold_out: available === 0 });
      } else {
        // Double sharing stats (beds-based within combined pool)
        const roomsAvailForDS = Math.max(0, totalRooms - privRooms);
        const { maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds, fullRoomBookings, totalRooms: dsRoomsCount } = dsRoomsUsed(db, item.venue, item.room_type, item.room_size);
        const bedsUsed = maleBeds + femaleBeds;
        const bedsAvail = Math.max(0, roomsAvailForDS * item.room_size - bedsUsed);
        const pct = Math.round((bedsUsed / (roomsAvailForDS * item.room_size || 1)) * 100);
        const paid    = db.prepare(`SELECT COALESCE(SUM(guest_count),0) as n FROM bookings WHERE venue=? AND room_type=? AND status='paid' AND (deleted_at IS NULL OR deleted_at='')`).get(item.venue, item.room_type).n;
        const pending = db.prepare(`SELECT COALESCE(SUM(guest_count),0) as n FROM bookings WHERE venue=? AND room_type=? AND status IN ('pending','upi_pending') AND (deleted_at IS NULL OR deleted_at='')`).get(item.venue, item.room_type).n;
        stats.push({ venue: item.venue, room_type: item.room_type, label: item.label, gender_rule: item.gender_rule, room_size: item.room_size, unit: 'beds', capacity: roomsAvailForDS * item.room_size, occupied: paid, pending, available: bedsAvail, maleBeds, femaleBeds, partialMaleBeds: partialMaleBeds || 0, partialFemaleBeds: partialFemaleBeds || 0, fullRooms: fullRoomBookings || 0, percent: Math.min(100, pct), sold_out: bedsAvail === 0 });
      }
      continue;
    }

    // Standalone venues (Bhakti Kutir, Festival Access, etc.)
    const { paid, pending, total, fullRooms, partialRooms, maleBeds, femaleBeds, partialMaleBeds, partialFemaleBeds } = getUsed(db, item.venue, item.room_type, item.unit, item.room_size);
    const available = Math.max(0, item.capacity - total);
    const pct = Math.round((total / item.capacity) * 100);
    stats.push({
      venue: item.venue,
      room_type: item.room_type,
      label: item.label,
      gender_rule: item.gender_rule,
      room_size: item.room_size,
      unit: item.unit,
      capacity: item.capacity,
      occupied: paid,
      fullRooms: fullRooms || 0,
      partialRooms: partialRooms || 0,
      partialMaleBeds: partialMaleBeds || 0,
      partialFemaleBeds: partialFemaleBeds || 0,
      pending,
      available,
      maleBeds,
      femaleBeds,
      percent: Math.min(100, pct),
      sold_out: available === 0,
    });
  }

  for (const st of stats) {
    if (CLOSED_ROOM_TYPES.has(`${st.venue}::${st.room_type}`)) { st.available = 0; st.sold_out = true; }
  }
  return stats;
}

// ── Auto-assign a room number to a booking ────────────────────────────────────
// Works for venues with predefined ROOM_LABELS.
// For same_gender venues (Double Sharing): tries to pair people of the same gender
// in the same room before opening a new one. Private rooms always get their own slot.
function autoAssignRoom(db, bookingId) {
  const booking = db.prepare(`
    SELECT b.venue, b.room_type, b.guest_count,
      GROUP_CONCAT(g.gender) as genders
    FROM bookings b
    LEFT JOIN guests g ON g.booking_id = b.id
    WHERE b.id = ?
    GROUP BY b.id
  `).get(bookingId);
  if (!booking) return;

  const { venue, room_type } = booking;
  const newGuestCount = booking.guest_count || 1;
  const labels = ROOM_LABELS[venue];
  if (!labels) return; // no predefined rooms for this venue

  // Flat label list (combined-capacity venues) or per-type (beds venues)
  const roomList = Array.isArray(labels) ? labels : (labels[room_type] || []);
  if (!roomList.length) return;

  const config = INVENTORY.find(i => i.venue === venue && i.room_type === room_type);
  if (!config) return;

  const isPrivate = config.room_size === 1;
  const roomSize  = config.room_size || 1;
  const sameGender = config.gender_rule === 'same_gender';

  // Build current occupancy using effective room (COALESCE of guest override and booking room)
  const occupied = db.prepare(`
    SELECT COALESCE(g.room_number, b.room_number) as effective_room, b.room_type,
      g.gender
    FROM guests g
    JOIN bookings b ON b.id = g.booking_id
    WHERE b.venue = ? AND b.status IN ('paid','pending','upi_pending')
      AND (b.deleted_at IS NULL OR b.deleted_at='')
      AND COALESCE(g.room_number, b.room_number) IS NOT NULL AND b.id != ? AND COALESCE(g.notes,'') NOT LIKE 'CANCELLED%'
  `).all(venue, bookingId);

  // Map: label → { count, genders, room_type }
  const roomGuests = {};
  occupied.forEach(row => {
    const lbl = row.effective_room;
    if (!roomList.includes(lbl)) return;
    if (!roomGuests[lbl]) roomGuests[lbl] = { count: 0, genders: [], room_type: row.room_type };
    roomGuests[lbl].count += 1;
    if (row.gender) roomGuests[lbl].genders.push(row.gender);
  });

  const allGenders = booking.genders ? [...new Set(booking.genders.split(',').filter(Boolean))] : [];
  const isMixedGenderBooking = allGenders.length > 1;
  const bookingGender = allGenders.length === 1 ? allGenders[0] : null;

  let assigned = null;

  if (isPrivate) {
    // Need a completely empty room (no other booking of any type)
    assigned = roomList.find(r => !roomGuests[r]);
  } else {
    // Shared room: slot must be empty OR already used by the same room_type
    const compatibleSlot = r => {
      const rm = roomGuests[r];
      if (rm && rm.room_type !== room_type) return false; // slot claimed by different room type
      return true;
    };
    // Double/Triple sharing: prefer a partially-filled room of the right gender
    // Mixed-gender bookings (couples etc.) go to an empty room only — can't share with strangers
    const genderRestricted = config.gender_rule === 'same_gender' || config.gender_rule === 'female_only';
    if (genderRestricted && bookingGender && !isMixedGenderBooking) {
      assigned = roomList.find(r => {
        const rm = roomGuests[r];
        if (!rm) return false;
        if (!compatibleSlot(r)) return false;
        if (rm.count + newGuestCount > roomSize) return false;
        return rm.genders.every(g => g === bookingGender);
      });
    }
    // Fallback: empty compatible room that can fit all guests
    // For same_gender rooms, skip rooms that already contain a different gender
    if (!assigned) assigned = roomList.find(r => {
      if (!compatibleSlot(r)) return false;
      const rm = roomGuests[r];
      if (sameGender && rm && rm.genders.length > 0 && bookingGender && !isMixedGenderBooking) {
        if (!rm.genders.every(g => g === bookingGender)) return false;
      }
      const occupancy = rm ? rm.count : 0;
      return occupancy + newGuestCount <= roomSize;
    });
  }

  if (assigned) {
    db.prepare('UPDATE bookings SET room_number = ? WHERE id = ?').run(assigned, bookingId);
    return assigned;
  }
  return null;
}

// Apply any persisted label overrides from the DB on startup
function applyStoredLabelOverrides() {
  try {
    const { db } = require('./db');
    const rows = db.prepare('SELECT venue, old_label, new_label FROM room_label_overrides').all();
    for (const { venue, old_label, new_label } of rows) {
      const section = ROOM_LABELS[venue];
      if (!section) continue;
      if (Array.isArray(section)) {
        const i = section.indexOf(old_label);
        if (i !== -1) section[i] = new_label;
      } else {
        for (const rt of Object.keys(section)) {
          const arr = section[rt];
          const i = arr.indexOf(old_label);
          if (i !== -1) { arr[i] = new_label; break; }
        }
      }
    }
  } catch (e) { /* db may not be ready yet */ }
}
applyStoredLabelOverrides();

function renameRoomLabel(venue, oldLabel, newLabel) {
  const { db } = require('./db');

  // Update in-memory ROOM_LABELS
  const section = ROOM_LABELS[venue];
  if (section) {
    if (Array.isArray(section)) {
      const i = section.indexOf(oldLabel);
      if (i !== -1) section[i] = newLabel;
    } else {
      for (const rt of Object.keys(section)) {
        const arr = section[rt];
        const i = arr.indexOf(oldLabel);
        if (i !== -1) { arr[i] = newLabel; break; }
      }
    }
  }

  // Persist override (upsert)
  db.prepare(`
    INSERT INTO room_label_overrides (venue, old_label, new_label) VALUES (?, ?, ?)
    ON CONFLICT(venue, old_label) DO UPDATE SET new_label = excluded.new_label
  `).run(venue, oldLabel, newLabel);

  // Update all bookings and guests that have the old label
  db.prepare(`UPDATE bookings SET room_number = ? WHERE room_number = ? AND venue = ?`).run(newLabel, oldLabel, venue);
  db.prepare(`UPDATE guests SET room_number = ? WHERE room_number = ?`).run(newLabel, oldLabel);
}

// ── Server-side price validation ──────────────────────────────────────────────
// Recomputes expected total_price from config and compares against submitted value.
// Returns { valid: true } or { valid: false, expected, submitted, reason }.
// Allow ±1 rupee tolerance for rounding edge cases.
function validateBookingPrice({ venue, room_type, guest_count, addons, discount, total_price }, phase) {
  // Normalise room_type (admin UI may send display label)
  const rt = room_type === 'Triple Sharing (Special)' ? 'Triple Sharing' : room_type;

  const pricing = PRICING[venue]?.[rt];
  if (!pricing) {
    // Festival Access passes or unknown venue — skip validation
    return { valid: true, skipped: true };
  }

  const perPerson = pricing.flat ?? pricing[phase] ?? pricing.phase2;
  const accomBase = perPerson * (guest_count || 1);

  const addonTotal = (addons || '').split('|').filter(Boolean).reduce((s, a) => {
    const ci = a.indexOf(':');
    return s + (ci >= 0 ? parseInt(a.slice(0, ci), 10) || 0 : 0);
  }, 0);

  const disc = Math.round(parseFloat(String(discount || '0').replace(/[^\d.]/g,'')) || 0);
  const net = accomBase - disc + addonTotal;
  const submitted = Math.round(parseFloat(String(total_price || '0').replace(/[^\d.]/g,'')) || 0);

  if (Math.abs(submitted - net) > 1) {
    return { valid: false, expected: net, submitted,
      reason: `Price mismatch: expected ₹${net.toLocaleString('en-IN')} (${phase}), got ₹${submitted.toLocaleString('en-IN')}` };
  }
  return { valid: true };
}

// ── Bhakti Kutir: Private Room / Double Sharing pair (public site only) ──────
// Going-forward rule decided by Varun (2026-11-22): once a PAID booking is made in
// one of the two types after this cutoff, the other type is sold out on the public
// site. Cancelled or trashed bookings don't count, so the other type reopens.
// Pending bookings don't trigger it. Existing bookings are not changed.
// Cutoff is UTC, same format as paid_at (CURRENT_TIMESTAMP).
const BHAKTI_PAIR_CUTOFF = '2026-11-22 07:00:00';

// Returns a sold-out reason string if this public booking/availability request must be
// blocked by the pair rule, otherwise null. Admin code paths do not call this.
function bhaktiPairBlockReason(db, venue, room_type) {
  if (venue !== 'Bhakti Kutir') return null;
  const other = room_type === 'Double Sharing' ? 'Private Room'
              : room_type === 'Private Room'   ? 'Double Sharing'
              : null;
  if (!other) return null;
  const row = db.prepare(`SELECT COUNT(*) as n FROM bookings
    WHERE venue=? AND room_type=? AND status='paid' AND paid_at >= ?
      AND (deleted_at IS NULL OR deleted_at='')`).get(venue, other, BHAKTI_PAIR_CUTOFF);
  return row.n > 0 ? `${venue} ${room_type} is sold out.` : null;
}

module.exports = { checkAvailability, getInventoryStats, autoAssignRoom, INVENTORY, ROOM_LABELS, PRICING, VENUE_ROOMS, getPrice, FOOD_PRICE_TOTAL, GST_RATE, renameRoomLabel, validateBookingPrice, bhaktiPairBlockReason, genderFreeBeds };
