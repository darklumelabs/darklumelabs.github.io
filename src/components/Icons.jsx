// Small inline icon set (stroke icons, inherit currentColor).
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Arrow = p => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const Chevron = p => <svg {...base} width="14" height="14" {...p}><path d="M6 9l6 6 6-6" /></svg>
export const Left = p => <svg {...base} {...p}><path d="M15 6l-6 6 6 6" /></svg>
export const Right = p => <svg {...base} {...p}><path d="M9 6l6 6-6 6" /></svg>
export const Phone = p => <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
export const Mail = p => <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
export const Clock = p => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
export const Pin = p => <svg {...base} {...p}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
export const Globe = p => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
export const Chat = p => <svg {...base} {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
export const Send = p => <svg {...base} {...p}><path d="M4 12l16-8-6 16-3-7-7-1z" /></svg>
export const Check = p => <svg {...base} {...p}><path d="M5 12l4 4 10-10" /></svg>
export const Close = p => <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
export const Plus = p => <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
// Marks a row that leaves the site. Small by default: it sits inline beside text.
export const Ext = p => <svg {...base} width="13" height="13" {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>

const icons = {
  rocket: <path d="M5 15c-1 1-1.5 4-1.5 4.5s3.5-.5 4.5-1.5M14 4c4 0 6 2 6 6l-6 6-6-6 6-6zM9 10l-4 1-2 3 4 1M14 15l-1 4-3 2-1-4M15 9h.01" />,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l3 12h11l2-8H6" /></>,
  book: <path d="M12 6.5C10.5 5.2 8.6 4.5 6 4.5H4v13h2c2.6 0 4.5.7 6 2M12 6.5c1.5-1.3 3.4-2 6-2h2v13h-2c-2.6 0-4.5.7-6 2M12 6.5v13" />,
  heart: <path d="M12 20s-8-4.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 10-8 10zM8 11h2l1-2 2 4 1-2h2" />,
  plane: <path d="M10 13l-7-3 2-2 8 1 4-4a2 2 0 0 1 3 3l-4 4 1 8-2 2-3-7-3 3v3l-2 1-1-4-4-1 1-2h3l3-3z" />,
  leaf: <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7" />,
  bank: <path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
}
const order = ['rocket', 'cart', 'book', 'heart', 'plane', 'leaf', 'bank', 'gear']
export const IndustryIcon = ({ i }) => <svg {...base} width="26" height="26">{icons[order[i % order.length]]}</svg>

// One icon per service (key = `icon` in content/services.js).
const svcIcons = {
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 6" /></>,
  // Nib lifted and the rule shortened so the glyph balances on 12,12 instead of
  // hanging off the bottom-left corner.
  pen: <path d="M4.5 18.5l4-1 11-11a2.1 2.1 0 0 0-3-3l-11 11-1 4zM14.5 5.5l3 3M4.5 20.5h15" />,
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  // Open book, drawn symmetrically about x=12. The old single-cover version sat
  // half a unit left and only 15 units wide, so beside `chip` it looked shrunken.
  book: <path d="M12 6.5C10.5 5.2 8.6 4.5 6 4.5H4v13h2c2.6 0 4.5.7 6 2M12 6.5c1.5-1.3 3.4-2 6-2h2v13h-2c-2.6 0-4.5.7-6 2M12 6.5v13" />,
  cap: <path d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6" />,
  // Two sparkles on the diagonal. Both were pushed right before, putting the
  // combined centre at x=13.5; now the pair spans 3.5-20.5 on both axes.
  spark: <path d="M10.5 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L3.5 10.5l5.1-1.9zM18 15.5l.9 1.6 1.6.9-1.6.9-.9 1.6-.9-1.6-1.6-.9 1.6-.9z" />,
  devices: <><rect x="2" y="4" width="14" height="11" rx="1.5" /><path d="M5 19h8M9 15v4" /><rect x="17" y="8" width="5" height="11" rx="1" /></>,
  // Legs pulled in from the viewBox edge. At 2-22 this filled 20 of 24 units and
  // read a third larger than every icon beside it.
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><rect x="10" y="10" width="4" height="4" /><path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5" /></>,
  network: <><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M6.7 7l3.6 3.9M6.7 17l3.6-3.9M13.7 11l3.6-3.9M13.7 13l3.6 3.9" /></>,
}
svcIcons.router = <><rect x="3" y="13" width="18" height="7" rx="1.5" /><path d="M7 16.5h.01M11 16.5h.01M12 13V8M8.5 6.5a5 5 0 0 1 7 0M6 4a8.5 8.5 0 0 1 12 0" /></>
svcIcons.loop = <path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4z" />
export const ServiceIcon =({ name, size = 26 }) => <svg {...base} width={size} height={size}>{svcIcons[name] || svcIcons.spark}</svg>

export const Facebook = p => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" /></svg>
export const Linkedin = p => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M5 3.5A2 2 0 1 1 5 7.5a2 2 0 0 1 0-4zM3.2 9h3.6v12H3.2zM9.2 9h3.4v1.7c.5-.9 1.7-2 3.6-2 3.8 0 4.5 2.4 4.5 5.6V21h-3.6v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6H9.2z" /></svg>
export const Whatsapp = p => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>

// The Darklume logo, from public/logo.png.
// There is deliberately no SVG fallback: public/logo.svg was a different,
// simplified mark (two plain crescents), so falling back to it would have shown
// the wrong logo rather than none. It now sits in unused-assets/wrong-mark/.
export const Mark = ({ size = 34, className = '' }) => (
  <img
    className={'logo-mark ' + className}
    src="/logo.png"
    width={size}
    height={size}
    alt=""
    aria-hidden="true"
  />
)
