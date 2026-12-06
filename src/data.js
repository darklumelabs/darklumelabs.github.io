// Site-wide settings + home page + services. Other pages: see src/content/.
import { services, groups } from './content/services'
import { projects } from './content/projects'
import { posts, research } from './content/insights'
export const company = {
  name: 'Darklume Labs',
  legal: 'Darklume Labs',
  email: 'darklumelabs@gmail.com',
  phone: '+94 70 740 8764',
  whatsapp: '94707408764', // wa.me number: country code + number, no + or spaces
  location: 'Sri Lanka',
  address: 'Sri Lanka',
  hours: 'Monday to Friday, 9am to 5pm',
  facebook: 'https://www.facebook.com/profile.php?id=61580219617137',
  linkedin: '',
  formEndpoint: '', // paste your Formspree URL, e.g. https://formspree.io/f/xxxxxxx
}

// Header navigation. Items with `sub` become dropdowns.
export const nav = [
  {
    label: 'Services',
    wide: true,
    sub: services.map(s => ({ label: s.title, text: s.short, href: `/services/${s.slug}/`, isNew: s.isNew })),
    all: { label: 'All services', href: '/services/' },
  },
  { label: 'LumeTrack', href: '/lumetrack/', badge: 'PRODUCT' },
  { label: 'Projects', href: '/projects/' },
  {
    label: 'Insights',
    sub: [
      { label: 'Blog', text: 'Ideas, guides and lessons learned', href: '/blog/' },
      { label: 'Research', text: 'Technical write-ups from the lab', href: '/research/' },
      { label: 'Events', text: 'Where you can meet us', href: '/events/' },
    ],
  },
  {
    label: 'Company',
    sub: [
      { label: 'About', text: 'Who we are and what we believe', href: '/about/' },
      { label: 'Team', text: 'The people behind the work', href: '/team/' },
      { label: 'Careers', text: 'Join the lab', href: '/team/#careers' },
    ],
  },
]

// "Academic tech" wrongly framed every academic service as an IT one. HR, business and
// handwriting assignments are not tech, so the heading now names the three streams plainly.
export const hero = {
  eyebrow: 'Darklume Labs · Attendance systems, assignments & campus projects',
  title: 'Attendance Systems, Assignments & Campus Projects',
  lead: 'LumeTrack tracks attendance by face, card, GPS or paper. We also write HR, business and handwriting assignments, and build campus IT projects, research and FYPs for students.',
}

// Scrolling strip under the hero. Swap for client names when you have them.
export const clients = ['React', 'Node.js', 'TypeScript', 'Python', 'Flutter', 'PostgreSQL', 'MongoDB', 'AWS', 'Firebase', 'Docker']

export const about = {
  title: 'About Darklume Labs',
  text: 'Darklume Labs helps university students and businesses turn hard problems into finished work. We handle HR and handwritten assignments, campus IT projects, research and theses, and complete final year projects, and we build AI, machine learning, IoT, mobile and web solutions. Professional, well-structured and delivered to the date we agree.',
}

// Promises shown in "What you can count on" on the home page.
// This used to be two sections - an "Our promise" strip (Free / Fixed / 100% / Mon-Fri) and a
// "Why work with us" grid - which repeated each other almost line for line. Merged into one.
export const impact = {
  whyUs: [
    { title: 'Free call, fixed quote', text: 'The first call costs nothing. After it you get a fixed price and a delivery date in writing, so nothing moves later.' },
    { title: 'You own everything', text: 'Code, data and assets are yours the moment the invoice is paid, written clearly enough that anyone can read and run them.' },
    { title: 'Built around your deadline', text: 'Submission date or launch day, we plan backwards from it and tell you early if anything puts it at risk.' },
    { title: 'A real person replies', text: 'WhatsApp, email or phone, Monday to Friday, 9am to 5pm. You talk to the people doing the work, not a sales desk.' },
  ],
}

// Services live in content/services.js (re-exported here so existing imports keep working).
export { services, groups }

// "Talk to us now" contact cards. Hrefs are filled in from `company`.
export const tryLines = [
  { kind: 'phone', name: 'Call us', note: 'Talk to the team directly' },
  { kind: 'whatsapp', name: 'WhatsApp', note: 'Message us any time' },
  { kind: 'email', name: 'Email', note: 'We reply within a day' },
  { kind: 'web', name: 'Request a quote', note: 'Tell us about your project' },
]

export const industries = [
  { aud: 'For University Students', title: 'Assignments & Reports', text: 'HR and handwriting assignments for every module, written clearly and delivered on time.' },
  { aud: 'For University Students', title: 'Campus IT Projects', text: 'MAD, WMT, ITP, ITPM and more, built properly with working code and documentation.' },
  { aud: 'For Research & Thesis', title: 'Research & Thesis Writing', text: 'Research papers, theses and proposals in the format your university expects.' },
  { aud: 'For Final Year Students', title: 'Final Year Projects', text: 'Help from choosing a topic through to building, testing and the viva.' },
  { aud: 'For Businesses', title: 'AI & Automation', text: 'Chatbots, predictions and image recognition that take manual work off your team.' },
  { aud: 'For Businesses', title: 'Web & Mobile Apps', text: 'Websites and Android and iOS apps, designed and built to run your business.' },
  { aud: 'For Factories & Smart Sites', title: 'IoT Systems', text: 'Hardware and software that bring sensors and devices into one dashboard.' },
  { aud: 'For Security & Workforce Teams', title: 'LumeTrack Attendance', text: 'Face, card, GPS or paper check-ins in one system, straight to payroll.' },
]

// "In Numbers": one icon card per fact.
// These must NOT repeat the LumeTrack stats shown higher up the home page (6 ways, 1
// dashboard, <1 sec, 100% audited) - those already appear in the "at a glance" section.
// Counts are read from the content files, so they stay true as work is added.
// Keep this list at FOUR: the grid is 4 / 2 / 1 across the breakpoints, so a fifth card
// strands an orphan on its own row. A bare "1" also reads as weak at display size.
// `icon` is a key from svcIcons in components/Icons.jsx; `hue` is an "r g b" triplet
// that tints the card's icon, glow and hover shadow. `text` skips the count-up.
export const metrics = [
  { value: services.length, label: 'Services under one roof', note: 'Assignments, projects and software',
    icon: 'spark', hue: '167 139 250' },
  // Real, shipped work only. Illustrative entries carry `example: true` and must never
  // be counted here: the label promises case studies, not samples.
  { value: projects.filter(p => !p.example).length, label: 'Case studies you can read', note: 'Start to finish',
    icon: 'book', hue: '34 211 238' },
  { value: posts.length + research.length, label: 'Guides and write-ups', note: 'Published, free to read',
    icon: 'pen', hue: '52 211 153' },
  { value: 3, label: 'Languages our AI reads', note: 'Sinhala, Tamil and English',
    icon: 'chip', hue: '245 158 11' },
]

export const vision = {
  eyebrow: 'Where we are going',
  title: 'The same standards for a campus project and a payroll system',
  text: 'We work either side of graduation: assignments, campus IT projects and final year projects for students, and the AI, IoT, web and attendance systems that businesses run on. Same people, same review, same deadlines, whichever one you are.',
  points: [
    { b: 'Vision:', t: 'software built properly should not be something only big companies can afford.' },
    { b: 'Mission:', t: 'ship work we are happy to put our own name on. With LumeTrack, we already do.' },
  ],
}

export const testimonials = [
  { quote: 'Add a real client quote here once you have one.', name: 'Client Name', role: 'Company' },
  { quote: 'Add a second client quote here. Short and specific works best.', name: 'Client Name', role: 'Company' },
  { quote: 'Add a third client quote here.', name: 'Client Name', role: 'Company' },
  { quote: 'Add a fourth client quote here.', name: 'Client Name', role: 'Company' },
]

export const faqs = [
  { q: 'How can I get started?', a: 'Contact us through the form, email or phone. The first discovery call is free and there is no obligation.' },
  { q: 'How much does a project cost?', a: 'It depends on scope. After the discovery call we send a fixed quote so there are no surprises.' },
  { q: 'How long does it take?', a: 'A simple website takes 1–3 weeks. Web or mobile apps usually take 6–12 weeks.' },
  { q: 'Is it suitable for small businesses?', a: 'Yes. We scope every project to your budget and can start with a small first version.' },
  { q: 'Who owns the code?', a: 'You do. Once the project is paid for, all code, data and assets are yours.' },
  { q: 'Do you offer support after launch?', a: 'Yes. Monthly maintenance plans cover fixes, updates, monitoring and hosting.' },
  { q: 'Can you improve an existing app?', a: 'Yes. We can review, fix and extend apps built by someone else.' },
  { q: 'Will it work on mobile?', a: 'Every site and app we build is mobile-first and tested on real phones.' },
]
