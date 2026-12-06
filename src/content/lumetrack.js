// LumeTrack: DarkLume Labs' own product. Powers the /lumetrack/ page and the home page banner.
// `video` (optional): when the promo is ready, put it in public/ and set
//   video: { src: '/lumetrack.mp4', poster: '/media/lumetrack.jpg' }
export const lumetrack = {
  name: 'LumeTrack',
  tagline: 'Know exactly who worked. Pay exactly what they earned.',
  lead: 'Guards at the gate, teams in the field, staff working from home. LumeTrack verifies every check-in by face, card, GPS or the paper register you already use. No buddy punching, no sheets typed into spreadsheets, no guesswork at month-end, just clean hours ready for payroll.',
  video: { src: '/lumetrack.mp4' },
  demoMsg: 'Hi DarkLume Labs, I would like a free demo of LumeTrack.',

  proof: ['Face · Card · GPS · Paper', 'Office, site or work from home', 'Payroll-ready, fully audited'],

  stats: [
    { value: '6', label: 'ways to mark attendance' },
    { value: '1', label: 'dashboard for every site' },
    { value: '< 1 sec', label: 'face or card check-in' },
    { value: '100%', label: 'audited, payroll-ready' },
  ],

  // Check-in methods: the "One system, every way to check in" switcher. `key` picks the mock screen.
  methods: [
    { key: 'face', tab: 'Face recognition', title: 'Face recognition terminal', tag: 'IoT device',
      video: { src: '/media/face-terminal.mp4', poster: '/media/projects/lumetrack-face-terminal.jpg' },
      text: 'A wall-mounted face terminal or tablet at the gate recognises each person in under a second. No cards to lose, no buddy punching.',
      points: ['Liveness check stops photos and videos', 'Works in low light, with masks and helmets', 'Stores check-ins offline and syncs later'] },
    { key: 'card', tab: 'Card tap', title: 'RFID / NFC card tap', tag: 'IoT device',
      video: { src: '/media/card-tap.mp4', poster: '/media/projects/lumetrack-card-tap.jpg' },
      text: 'Staff tap an ID card or phone on a smart reader at the door. Fast for large shifts and busy entrances.',
      points: ['Works with RFID and NFC cards or phones', 'Lost card blocked in one click', 'Pair with face for two-step check-in'] },
    { key: 'gps', tab: 'GPS & field', title: 'GPS geofence check-in', tag: 'Mobile app',
      video: { src: '/media/gps-geofence.mp4', poster: '/media/projects/lumetrack-gps-geofence.jpg' },
      text: 'Staff check in from the LumeTrack app, but only when they are inside the site’s geofence. Ideal for guards, field teams and sales staff.',
      points: ['Geofence for every site, any size', 'Fake-GPS and mock-location detection', 'Optional selfie for photo proof'] },
    { key: 'wfh', tab: 'Work from home', title: 'Work-from-home attendance', tag: 'Mobile & web',
      video: { src: '/media/work-from-home.mp4', poster: '/media/projects/lumetrack-work-from-home.jpg' },
      text: 'Remote staff check in from their approved home location with a quick selfie. Managers see who is working, on break or offline, live.',
      points: ['Approved home location per person', 'Breaks and working hours tracked', 'Location only checked at check-in and out'] },
    { key: 'patrol', tab: 'Guard patrol', title: 'Guard patrol checkpoints', tag: 'NFC / QR tags',
      // Second half (10-20s) of the 20s patrol promo: approach, QR scan, verified,
      // progress dashboard, SOS. Audio kept, like the other methods: the tab has a sound toggle.
      video: { src: '/media/guard-patrol.mp4', poster: '/media/projects/lumetrack-guard-patrol-method.jpg' },
      text: 'Tags on each patrol point prove that guards walked the full route on time. Missed points raise an alert immediately.',
      points: ['NFC or QR tags on every checkpoint', 'Missed or late rounds alert supervisors', 'SOS button for guards on duty'] },
    { key: 'paper', tab: 'Paper register', title: 'Handwritten register + AI', tag: 'WhatsApp · Email',
      video: { src: '/media/paper-register-ai.mp4', poster: '/media/projects/lumetrack-paper-register-ai.jpg' },
      text: 'Sites with no devices keep their paper register. A photo on WhatsApp or email is read by AI and approved by your team.',
      points: ['Sinhala, Tamil and English handwriting', 'Every line matched to a real staff member', 'Duplicates blocked automatically'] },
  ],

  // UPCOMING check-in methods (shown with a "Coming soon" badge). Move one into `methods` when it launches.
  upcoming: [
    { icon: 'whatsapp', title: 'WhatsApp check-in', text: 'Staff send IN or OUT on WhatsApp with their live location and a selfie. LumeTrack checks the face and place and replies with a confirmation.', best: 'Guards, field staff, small teams', why: 'No app to install' },
    { icon: 'qr', title: 'QR code check-in', text: 'Scan a QR code at the site with the LumeTrack app. Codes on screens can change every 30 seconds so they cannot be shared.', best: 'Offices, shops, schools, events', why: 'Almost free to set up' },
    { icon: 'finger', title: 'Fingerprint scanner', text: 'A fingerprint device at the entrance records check-ins in a second and keeps working offline.', best: 'Factories, garments, warehouses', why: 'Familiar to every worker' },
    { icon: 'kiosk', title: 'Shared tablet kiosk', text: 'One tablet at the gate or reception. Staff tap their name or enter a PIN and the tablet takes a selfie as proof.', best: 'Small sites, shops, clinics', why: 'One device for the whole team' },
    { icon: 'muster', title: 'Supervisor muster roll', text: 'Each morning the supervisor marks the whole gang present, absent or late on a phone, with a group photo as proof.', best: 'Plantations, construction gangs', why: 'Fast for large groups' },
    { icon: 'sms', title: 'Missed call / SMS', text: 'Give a missed call or send an SMS to the LumeTrack number. The phone number, time and area are recorded.', best: 'Workers with basic phones', why: 'Works without internet' },
    { icon: 'wifi', title: 'Office Wi-Fi check-in', text: 'Staff are checked in automatically when their phone connects to the office Wi-Fi.', best: 'IT companies, offices', why: 'Fully automatic' },
    { icon: 'beacon', title: 'Bluetooth beacon', text: 'A small beacon on the wall checks staff in hands-free as they walk in with the app, even where GPS is weak.', best: 'Offices, hospitals, large buildings', why: 'Accurate indoors' },
    { icon: 'cctv', title: 'CCTV face recognition', text: 'Cameras at the entrance recognise faces as people walk past, so nobody has to stop at a terminal.', best: 'Large factories and busy gates', why: 'Zero queues at shift change' },
    { icon: 'vehicle', title: 'Vehicle & driver tracking', text: 'A GPS tracker or the driver app records trip start, stops and end, and turns them into worked hours.', best: 'Delivery, transport, drivers', why: 'Trips straight to payroll' },
  ],

  // Step-by-step walkthrough for each method (the "How each method works" section).
  // `key` picks the screen in LumeTrack.jsx (FLOW_SCREENS). Paper uses `steps` below.
  flows: {
    face: [
      { key: 'install', title: 'We install the face terminal', text: 'A face terminal goes up at the gate or entrance. It runs on Wi-Fi, LAN or 4G, and keeps working if the internet drops.' },
      { key: 'enrol', title: 'Register each face once', text: 'Each person looks at the terminal for about 10 seconds, or sends one selfie. Their face is linked to their staff record.' },
      { key: 'scan', title: 'Look and go', text: 'Staff just look at the terminal. LumeTrack matches the face in under a second and checks it is a real person, not a photo.' },
      { key: 'live', title: 'Live on the dashboard', text: 'The check-in shows on the dashboard instantly, with the time and gate. Late arrivals and no-shows raise alerts.' },
      { key: 'payroll', title: 'Hours go to payroll', text: 'Check-in and check-out times become worked hours and overtime, sent to payroll with a full audit trail.' },
    ],
    card: [
      { key: 'install', title: 'We fit the card readers', text: 'Smart RFID / NFC readers go on the doors you choose. They connect to LumeTrack and store taps offline.' },
      { key: 'issue', title: 'Give each person a card', text: 'Each card or phone is linked to one staff member in seconds. Use LumeTrack ID cards or the cards you already have.' },
      { key: 'tap', title: 'Tap in, tap out', text: 'Staff tap the card or phone on the reader. The light turns green and the check-in is recorded in under a second.' },
      { key: 'block', title: 'Lost card? Block it', text: 'A lost or shared card is blocked in one click. Any tap with it is refused and reported to the supervisor.' },
      { key: 'payroll', title: 'Hours go to payroll', text: 'Every tap becomes clean worked hours and overtime, sent to payroll with a full audit trail.' },
    ],
    gps: [
      { key: 'fence', title: 'Draw a geofence for each site', text: 'Mark each site on the map and set a radius, from a small post to a large estate. Check-in only works inside it.' },
      { key: 'app', title: 'Staff install the app', text: 'Each guard or field worker installs the LumeTrack app. The phone is registered to them, so nobody can check in for a friend.' },
      { key: 'checkin', title: 'Check in inside the fence', text: 'At the site, staff tap Check in. LumeTrack confirms the location and can ask for a quick selfie as photo proof.' },
      { key: 'fake', title: 'Cheating is blocked', text: 'Fake-GPS apps, check-ins from outside the fence and the wrong phone are refused and reported to the supervisor.' },
      { key: 'payroll', title: 'Hours go to payroll', text: 'Field hours and overtime go to payroll with the location of every check-in.' },
    ],
    wfh: [
      { key: 'home', title: 'Approve a home location', text: 'Each remote worker’s home location is approved once by their manager. Location is only checked at check-in and check-out.' },
      { key: 'selfie', title: 'Selfie check-in', text: 'Staff start the day with a quick selfie from the app or browser. LumeTrack checks the face and the location.' },
      { key: 'breaks', title: 'Breaks and hours tracked', text: 'Staff mark breaks and check out at the end of the day. Working hours are counted automatically.' },
      { key: 'team', title: 'Managers see the team', text: 'Managers see who is working, on break or not checked in, live, without calling anyone.' },
      { key: 'payroll', title: 'Hours go to payroll', text: 'Remote working hours go to payroll the same way as office hours.' },
    ],
    patrol: [
      { key: 'tags', title: 'Place tags on checkpoints', text: 'NFC or QR tags go on every patrol point. Set the route and how often it must be walked.' },
      { key: 'walk', title: 'Guard scans each point', text: 'On each round, the guard scans every tag with the LumeTrack app. Time and place are recorded.' },
      { key: 'alert', title: 'Missed point? Instant alert', text: 'If a checkpoint is missed or late, the supervisor gets an alert straight away.' },
      { key: 'sos', title: 'SOS in an emergency', text: 'Guards press SOS in the app. The supervisor sees who and where at once.' },
      { key: 'report', title: 'Patrol report for your client', text: 'A clear report of every round, ready to share with your client as proof of service.' },
    ],
  },

  steps: [
    { key: 'intake', title: 'Sheets come in', text: 'Guards and supervisors send register photos on WhatsApp from a phone or laptop, by email, or staff upload scans. Everything lands in one LumeTrack inbox.' },
    { key: 'read', title: 'AI reads every row', text: 'Vision AI finds each table and reads every line: who worked, which shift, and when they started and finished, each with a confidence score. Duplicates are flagged instantly.' },
    { key: 'approve', title: 'Your team approves', text: 'Each sheet becomes one review card showing what the AI read and anything that needs a look. Approve or flag it in one tap, or let clean sheets approve themselves.' },
    { key: 'archive', title: 'Audit & archive', text: 'Every step is recorded on a timeline, from the moment a sheet arrives to the moment it is approved, then the sheet is archived and searchable forever.' },
    { key: 'coverage', title: 'Coverage & roster', text: 'A live heatmap shows every site and day, so a missing sheet stands out at once. Approved shifts are checked against the roster.' },
    { key: 'payroll', title: 'Send to payroll', text: 'At the end of the period, verified shifts and hours sync to your payroll system in one step, with an audit trail behind every number.' },
  ],

  before: [
    'Paper registers typed into spreadsheets by hand',
    'Buddy punching and friends signing for each other',
    'No idea who is actually on site right now',
    'No-shows and missing sheets found at month-end',
    'Remote staff hours based on trust alone',
    'Payroll built from scattered spreadsheets',
  ],
  after: [
    'Face, card, GPS and paper check-ins in one system',
    'Face liveness and fake-GPS detection stop cheating',
    'A live dashboard of every site, every shift',
    'Instant alerts when a post is left uncovered',
    'Verified work-from-home check-ins with location',
    'Clean, audited hours straight to payroll',
  ],

  // "Everything in one platform" grid. `icon` picks an icon in LumeTrack.jsx.
  features: [
    { icon: 'live', title: 'Live dashboard', text: 'Who is in, late, absent or on break across every site, updated the second they check in.' },
    { icon: 'roster', title: 'Shifts & rosters', text: 'Plan day and night shifts, swap guards between sites and spot uncovered posts early.' },
    { icon: 'bell', title: 'No-show & late alerts', text: 'Supervisors get a WhatsApp or SMS alert the moment a post is left uncovered.' },
    { icon: 'leave', title: 'Leave & holidays', text: 'Staff request leave from the app, managers approve it, balances update by themselves.' },
    { icon: 'clock', title: 'Overtime & hours', text: 'Overtime, night shifts and holiday hours calculated automatically from real check-ins.' },
    { icon: 'app', title: 'Staff self-service app', text: 'Staff see their own hours, shifts, leave and pay details on their phone.' },
    { icon: 'shield', title: 'Anti-cheat built in', text: 'Face liveness, fake-GPS detection and duplicate blocking stop buddy punching.' },
    { icon: 'offline', title: 'Works offline', text: 'Devices and the app keep recording without internet and sync when it returns.' },
    { icon: 'chart', title: 'AI insights', text: 'Spot absence patterns, predict staffing gaps and see which sites need attention.' },
    { icon: 'sites', title: 'Multi-site & branches', text: 'Hundreds of sites, clients and branches, each with its own rules and managers.' },
    { icon: 'visitor', title: 'Visitor log', text: 'Register visitors and contractors at the gate on the same face terminal or tablet.' },
    { icon: 'pay', title: 'Payroll ready', text: 'Verified hours sync to your payroll system in one step, with a full audit trail.' },
  ],

  industries: [
    { title: 'Security companies', text: 'Guards across hundreds of client sites, day and night shifts, with patrol checks.' },
    { title: 'Offices & remote teams', text: 'Face or card at the office, GPS and selfie check-in for work from home.' },
    { title: 'Factories & plantations', text: 'Large shifts through one gate, plus field workers checking in by GPS.' },
    { title: 'Facility & cleaning', text: 'Teams rotating across many client sites every day.' },
    { title: 'Construction sites', text: 'Daily attendance from many contractors and changing locations.' },
    { title: 'Schools & universities', text: 'Staff and student attendance by face, card or app.' },
  ],

  // Savings calculator defaults. Adjust to what you see with real customers.
  calc: {
    sheets: 300,        // sheets per day
    typeMin: 8,         // minutes to type one sheet by hand
    reviewMin: 1,       // minutes to review one sheet in LumeTrack
    hourCost: 600,      // data-entry staff cost per hour (LKR)
  },

  start: [
    { title: 'Tell us how you work', text: 'Sites, shifts, office or remote teams, and how you track attendance today. Paper photos are welcome.' },
    { title: 'See your free demo', text: 'We show LumeTrack with your own sheets and the check-in methods that fit you: face, card, GPS or paper.' },
    { title: 'Go live', text: 'We set up your staff, sites and devices, train your team and stay with you as you start.' },
  ],

  trust: [
    { title: 'Your data stays private', text: 'Sheets and attendance data are stored encrypted and only your team can see them.' },
    { title: 'Role-based access', text: 'Uploaders, reviewers and managers each see only what they need.' },
    { title: 'Every change recorded', text: 'Who approved what, and when, is kept forever, linked to the original photo.' },
    { title: 'Use what you have', text: 'Start with phones and paper. Add face terminals or card readers only where you need them.' },
  ],

  faqs: [
    { q: 'How much does LumeTrack cost?', a: 'It depends on how many sites and sheets you have each month. Tell us your numbers and we will send a clear quote, with no hidden costs.' },
    { q: 'Can we mix face, card, GPS and paper?', a: 'Yes. Each site can use the method that suits it: a face terminal at head office, card readers at the factory, GPS for field staff and paper registers at small posts. Everything lands in the same dashboard and payroll.' },
    { q: 'Do we need to buy devices?', a: 'Not to start. GPS, work from home and paper work with phones you already have. For face recognition or card tap we can supply and install the devices, or connect ones you already own.' },
    { q: 'Can staff fake their location or check in for a friend?', a: 'LumeTrack detects fake-GPS apps, checks the geofence, and can ask for a selfie with a liveness check. Face terminals reject photos and videos.' },
    { q: 'What happens if the internet goes down?', a: 'Devices and the app keep recording check-ins offline and sync automatically when the connection returns.' },
    { q: 'Do our guards need to change how they work?', a: 'No. Sites without devices keep using the paper register. A supervisor just sends a photo on WhatsApp or email.' },
    { q: 'Can it read Sinhala and Tamil handwriting?', a: 'Yes. LumeTrack is built for local registers in Sinhala, Tamil and English, including pages with several tables.' },
    { q: 'What if the AI reads something wrong?', a: 'Nothing counts until a person approves it. Low-confidence fields are highlighted, and reviewers see the original sheet beside the extracted data.' },
    { q: 'Can it connect to our payroll?', a: 'Yes. Approved attendance can be exported or sent to your payroll system. We set up the connection with you.' },
  ],
}
