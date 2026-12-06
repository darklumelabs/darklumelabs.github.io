import { useEffect, useRef, useState } from 'react'
import { lumetrack as lt } from '../content/lumetrack'
import { Link } from '../router'
import BgVideo from '../components/BgVideo'
import { Arrow, Check, Close, Whatsapp, Mail, Plus } from '../components/Icons'
import { useTitle, waLink, Ribbons, Carousel, ProjectCard } from '../components/ui'
import { projects } from '../content/projects'
import { services, groups } from '../data'
import '../lumetrack.css'

/* ---------------------------------------------------------------------------
   Product mock-ups. Original LumeTrack UI with made-up sample data only.
   (Not a copy of any real system's screens.)
--------------------------------------------------------------------------- */
/* Simple line icons used across the LumeTrack page. */
const ICONS = {
  face: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  gps: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  wfh: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5',
  patrol: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  paper: 'M7 3h7l5 5v13H7zM14 3v5h5M10 12h6M10 16h6',
  live: 'M3 12h4l3-8 4 16 3-8h4',
  roster: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  leave: 'M3 13l18-8-6 16-3-7z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  app: 'M7 2h10v20H7zM11 18h2',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  offline: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8zM3 3l18 18',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  sites: 'M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2',
  visitor: 'M15 20v-1a5 5 0 0 0-10 0v1M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M16 11h6',
  pay: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 10v4M18 10v4',
  whatsapp: 'M4 20l1.3-3.8A8 8 0 1 1 8 19zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.5-1-2-2l1-1-1-2z',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2M18 18h2v2M6.5 6.5h1M16.5 6.5h1M6.5 16.5h1',
  finger: 'M12 4a7 7 0 0 0-7 7v2M19 13v-2a7 7 0 0 0-4-6.3M9 20c1-2 1.5-4.5 1.5-7a1.5 1.5 0 0 1 3 0c0 3-.5 6-2 8.5M15.5 19c.5-1.8.8-3.8.8-6a4.3 4.3 0 0 0-8.6 0v1.5',
  kiosk: 'M5 3h14v13H5zM9 21h6M12 16v5M9 8h6M9 11h4',
  muster: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20v-1a6 6 0 0 1 12 0v1M16 7h6M16 11h6M18 15h4',
  sms: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
  beacon: 'M12 12h.01M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  cctv: 'M3 7l13-3 2 6-13 3zM6 12l1 4h4M16 10l3 3M11 16v4M8 20h6',
  vehicle: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
}
export function Ico({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

/* Live check-ins from every method. Invented demo staff and sites: never real people. */
const FEED = [
  { ch: 'face', who: 'Sanduni P.', where: 'Head Office · Gate A', how: 'Face', at: '07:58', st: 'in' },
  { ch: 'card', who: 'Ranjith J.', where: 'Factory · Door 2', how: 'Card tap', at: '08:01', st: 'in' },
  { ch: 'gps', who: 'Nuwan M.', where: 'Harbour View · in geofence', how: 'GPS', at: '08:04', st: 'in' },
  { ch: 'wfh', who: 'Dilani R.', where: 'Working from home', how: 'Selfie + location', at: '08:12', st: 'in' },
  { ch: 'face', who: 'Kasun D.', where: 'Lakeside Mall · Gate B', how: 'Face', at: '08:46', st: 'late', note: 'Late 46 min' },
  { ch: 'patrol', who: 'Thilini F.', where: 'Night shift · LO 214', how: 'No check-in', at: '—', st: 'miss', note: 'Supervisor alerted' },
]
const CH = { wa: Whatsapp, em: Mail, up: Plus }

/* Becomes true `ms` after mount. */
function useAfter(ms) {
  const [on, setOn] = useState(false)
  useEffect(() => { const id = setTimeout(() => setOn(true), ms); return () => clearTimeout(id) }, [ms])
  return on
}

/* Counts up once. */
function Count({ to, ms = 2200 }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    let raf, t0
    const tick = t => { t0 ??= t; const k = Math.min(1, (t - t0) / ms); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return n.toLocaleString('en-US')
}

/* Dark app frame. */
function Win({ title, children, className = '' }) {
  return (
    <div className={'lt-win ' + className}>
      <div className="lt-bar"><span className="lt-logo" /><b>LumeTrack</b><span className="lt-crumb">{title}</span><span className="lt-live"><i /> Live</span></div>
      <div className="lt-body">{children}</div>
    </div>
  )
}

/* One live check-in in the feed: verifying, then the outcome. */
const ST = { in: 'In', late: 'Late', miss: 'No-show' }
function FeedItem({ f, i }) {
  const ready = useAfter(1200 + i * 420)
  return (
    <div className="fd-item" style={{ '--i': i }}>
      <span className={'fd-ch m-' + f.ch}><Ico name={f.ch} size={16} /></span>
      <span className="fd-tx"><b>{f.who}</b><small>{f.where} · {f.how}</small></span>
      <span className="fd-at">{f.at}</span>
      <span className={'fd-st s-' + (ready ? f.st : 'wait')}>
        {ready
          ? <>{f.st === 'in' ? <Check width="12" height="12" /> : <b className="fd-warn">!</b>}{f.note || ST[f.st]}</>
          : <><i className="fd-spin" /> Verifying</>}
      </span>
    </div>
  )
}

/* Hero / banner mock: today's numbers, a live feed that shows problems being caught, payroll. */
export function ProductMock({ compact }) {
  return (
    <Win title="Today" className={compact ? 'compact' : ''}>
      <div className="lt-dash">
        <ul className="lt-tiles">
          <li><strong><Count to={312} /></strong><span>On site now</span></li>
          <li className="warn"><strong><Count to={7} /></strong><span>Late today</span></li>
          <li className="bad"><strong><Count to={2} /></strong><span>No-show</span></li>
        </ul>
        <div className="lt-feed">
          <div className="lt-feed-h"><span className="lt-label">Live check-ins</span><span className="lt-clock">09:14</span></div>
          {(compact ? [FEED[0], FEED[1], FEED[4], FEED[5]] : FEED).map((f, i) => <FeedItem key={f.who} f={f} i={i} />)}
        </div>
        <div className="lt-pay">
          <span className="fd-ch m-wfh"><Check width="15" height="15" /></span>
          <span className="lt-pay-tx"><b><Count to={8412} /> verified hours</b><small>Pay period 01–26 Nov · every hour audited</small></span>
          <span className="lt-pay-go">Send to payroll</span>
        </div>
      </div>
    </Win>
  )
}

/* Step screens for "How it works". */
function IntakeScreen() {
  return (
    <div className="s-hub">
      {[['wa', 'WhatsApp'], ['em', 'Email'], ['up', 'Upload']].map(([c, t], i) => {
        const Ico = CH[c]
        return (
          <div className="s-src" key={c}>
            <span className={'fd-ch big c-' + c}><Ico /></span><small>{t}</small>
            <span className="s-wire"><i style={{ '--i': i }} /></span>
          </div>
        )
      })}
      <div className="s-core"><span className="lt-logo big" /><b>LumeTrack inbox</b><strong>+<Count to={1248} /></strong></div>
    </div>
  )
}

function ReadScreen() {
  const fields = [['Staff', '#1042'], ['Shift', 'Day'], ['Start', '07:00'], ['Finish', '19:00']]
  return (
    <div className="s-read">
      <div className="s-paper">{[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} style={{ '--w': `${55 + ((i * 19) % 38)}%` }} />)}<span className="s-scan" /></div>
      <div className="s-fields">
        <div className="lt-label">Line 1 of 12</div>
        {fields.map(([k, v], i) => (
          <div className="s-field" key={k} style={{ '--i': i }}><small>{k}</small><b>{v}</b><span className="s-conf"><i style={{ '--c': `${[98, 99, 97, 96][i]}%` }} /></span></div>
        ))}
        <div className="s-dup"><Check width="12" height="12" /> No duplicates found</div>
      </div>
    </div>
  )
}

function ReviewScreen() {
  const done = useAfter(1800)
  return (
    <div className="s-review">
      <div className="s-deck"><i /><i /></div>
      <div className={'s-card' + (done ? ' done' : '')}>
        <div className="s-card-h"><span className="s-thumb" /><div><b>Harbour View · Day shift</b><small>Received 07:42 via WhatsApp</small></div></div>
        <div className="s-meter"><span><b>12</b> lines read</span><span><b>11</b> matched</span><span className="warn"><b>1</b> needs a look</span></div>
        <div className="s-acts">
          <span className="s-btn ok"><Check width="14" height="14" /> Approve</span>
          <span className="s-btn flag">Flag</span>
          <span className="s-auto"><i /> Auto-approve clean sheets</span>
        </div>
        <div className="s-stamp"><Check width="18" height="18" /> Approved</div>
      </div>
    </div>
  )
}

function AuditScreen() {
  const ev = [['07:42', 'Sheet received', 'WhatsApp'], ['07:42', 'AI read 12 lines', '98% confidence'], ['07:43', 'Matched to staff & site', '11 of 12'], ['08:05', 'Approved by reviewer', 'One line corrected'], ['08:05', 'Archived', 'Searchable forever']]
  return (
    <div className="s-audit">
      {ev.map(([t, a, b], i) => (
        <div className="s-ev" key={a} style={{ '--i': i }}>
          <time>{t}</time><span className="s-dot" /><div><b>{a}</b><small>{b}</small></div>
        </div>
      ))}
    </div>
  )
}

function CoverageScreen() {
  const sites = ['Harbour View', 'Lakeside Mall', 'City Hospital', 'Tech Park B', 'Grand Hotel', 'Riverside Apts']
  return (
    <div className="s-heat">
      <div className="s-heat-h"><span className="lt-label">Sheets received · this week</span><span className="s-alert"><i /> 2 missing</span></div>
      {sites.map((s, r) => (
        <div className="s-heat-r" key={s}>
          <small>{s}</small>
          {Array.from({ length: 7 }).map((_, c) => {
            const miss = (r === 2 && c === 4) || (r === 5 && c === 6)
            return <i key={c} className={miss ? 'miss' : ''} style={{ '--i': r * 7 + c, '--o': miss ? 1 : 0.45 + ((r + c) % 3) * 0.2 }} />
          })}
        </div>
      ))}
    </div>
  )
}

function PayrollScreen() {
  const synced = useAfter(2400)
  return (
    <div className="s-pay">
      <div className="lt-label">Pay period · 1–30 November</div>
      <div className="s-tiles">
        <div><small>Verified shifts</small><strong><Count to={8412} ms={1600} /></strong></div>
        <div><small>Total hours</small><strong><Count to={100944} ms={1600} /></strong></div>
        <div><small>Staff paid</small><strong><Count to={706} ms={1600} /></strong></div>
      </div>
      <div className="s-sync"><span className="lt-logo" /><span className="s-track"><i /></span><span className="s-dest">Payroll</span></div>
      <div className={'s-synced' + (synced ? ' on' : '')}>{synced ? <><Check width="14" height="14" /> Synced to payroll · audit trail attached</> : 'Syncing verified hours…'}</div>
    </div>
  )
}

/* ---------- Check-in method mock-ups (original designs, sample data) ---------- */
function Log({ rows }) {
  return (
    <div className="mx-log">
      {rows.map(([a, b, c, ok], i) => (
        <div className="mx-li" key={a + i} style={{ '--i': i }}>
          <span className={'mx-dot' + (ok === false ? ' bad' : '')} /><span><b>{a}</b><small>{b}</small></span><time>{c}</time>
        </div>
      ))}
    </div>
  )
}

function FaceMock() {
  const done = useAfter(1700)
  return (
    <div className="mx">
      <div className="dv-kiosk">
        <span className="dv-cam" />
        <div className={'dv-screen face' + (done ? ' done' : '')}>
          <svg className="fc-person" viewBox="0 0 120 140"><circle cx="60" cy="52" r="26" /><path d="M14 140c4-30 22-44 46-44s42 14 46 44" />{[[50, 46], [70, 46], [60, 55], [53, 63], [67, 63]].map(([x, y], i) => <circle className="fc-pt" key={i} cx={x} cy={y} r="1.8" style={{ '--i': i }} />)}</svg>
          <span className="fc-ring" /><span className="fc-line" />
          <div className="fc-res"><Check width="14" height="14" /><span><b>EMP 1042 · checked in</b><small>06:58 · liveness 99.6%</small></span></div>
        </div>
        <span className="dv-label">Gate A · face terminal</span>
      </div>
      <Log rows={[['EMP 1042', 'Gate A · face', '06:58'], ['EMP 0911', 'Gate A · face', '06:57'], ['Photo rejected', 'Liveness check failed', '06:55', false], ['EMP 2310', 'Gate B · face', '06:54']]} />
    </div>
  )
}

function CardMock() {
  const done = useAfter(1500)
  return (
    <div className="mx">
      <div className="dv-reader-wrap">
        <div className={'dv-reader' + (done ? ' done' : '')}>
          <span className="rd-led" />
          <svg className="rd-nfc" viewBox="0 0 24 24"><path d="M8 8a6 6 0 0 1 0 8M11 5.5a10 10 0 0 1 0 13M5 10.5a2.5 2.5 0 0 1 0 3" /></svg>
          <span className="rd-ripple" /><span className="rd-ripple r2" />
          <small>{done ? 'Welcome' : 'Tap card'}</small>
        </div>
        <div className="dv-card"><span className="lt-logo" /><b>LumeTrack ID</b><small>EMP 2217</small><i /></div>
      </div>
      <Log rows={[['EMP 2217', 'Door 2 · card ••A3F9', '07:01'], ['EMP 1876', 'Door 2 · phone NFC', '07:00'], ['Card blocked', 'Reported lost · ••77C2', '06:59', false], ['EMP 0412', 'Door 1 · card', '06:58']]} />
    </div>
  )
}

function GpsMock() {
  const done = useAfter(2000)
  return (
    <div className="mx">
      <div className="dv-phone">
        <div className="ph-map">
          <span className="ph-fence" /><span className="ph-site"><Ico name="sites" size={14} /></span>
          <span className={'ph-pin' + (done ? ' in' : '')}><Ico name="gps" size={22} /></span>
        </div>
        <div className="ph-sheet">
          <small>{done ? 'Inside geofence · 32 m from post' : 'Locating you…'}</small>
          <b>Harbour View · Post 2</b>
          <span className={'ph-btn' + (done ? ' ok' : '')}>{done ? <><Check width="14" height="14" /> Checked in 06:55</> : 'Check in'}</span>
        </div>
      </div>
      <div className="mx-checks">
        <div className="lt-label">Verified on every check-in</div>
        {[['Inside site geofence', true], ['Real GPS · no mock location', true], ['Selfie matches staff photo', true], ['Phone registered to this guard', true]].map(([t], i) => (
          <div className="mx-chk" key={t} style={{ '--i': i }}><Check width="13" height="13" />{t}</div>
        ))}
      </div>
    </div>
  )
}

function WfhMock() {
  const team = [['EMP 3301', 'Working', 'ok', 'Home · Kandy'], ['EMP 3307', 'On break', 'brk', 'Home · Galle'], ['EMP 3312', 'Working', 'ok', 'Home · Colombo 05'], ['EMP 3320', 'Not checked in', 'off', '—']]
  return (
    <div className="mx">
      <div className="dv-phone wfh">
        <div className="wf-selfie"><svg viewBox="0 0 120 140"><circle cx="60" cy="52" r="26" /><path d="M14 140c4-30 22-44 46-44s42 14 46 44" /></svg><span className="fc-ring" /></div>
        <div className="ph-sheet">
          <small><Ico name="wfh" size={12} /> Approved home location</small>
          <b>Good morning · 08:58</b>
          <span className="ph-btn ok"><Check width="14" height="14" /> Working from home</span>
        </div>
      </div>
      <div className="mx-team">
        <div className="lt-label">Remote team · now</div>
        {team.map(([id, st, c, loc], i) => (
          <div className="mx-tm" key={id} style={{ '--i': i }}><span className={'st ' + c} /><span><b>{id}</b><small>{loc}</small></span><em className={c}>{st}</em></div>
        ))}
        <div className="mx-day"><i style={{ '--w': '38%' }} /><i className="brk" style={{ '--w': '6%' }} /><i style={{ '--w': '30%' }} /></div>
        <small className="mx-day-l">Today: 6 h 12 m worked · 25 m break</small>
      </div>
    </div>
  )
}

function PatrolMock() {
  const pts = [[30, 150], [110, 60], [210, 90], [280, 30], [330, 140]]
  return (
    <div className="mx patrol">
      <div className="pt-map">
        <svg viewBox="0 0 360 180">
          <polyline className="pt-route" points={pts.map(p => p.join(',')).join(' ')} />
          <polyline className="pt-walk" points={pts.slice(0, 4).map(p => p.join(',')).join(' ')} />
          {pts.map(([x, y], i) => (
            <g key={i} className={'pt-cp' + (i === 4 ? ' miss' : '')} style={{ '--i': i }}>
              <circle cx={x} cy={y} r="13" /><text x={x} y={y + 4}>{i + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="pt-side">
        <Log rows={[['Checkpoint 1', 'Main gate · NFC', '22:00'], ['Checkpoint 2', 'Car park · QR', '22:09'], ['Checkpoint 3', 'Loading bay · NFC', '22:17'], ['Checkpoint 4', 'Roof access · NFC', '22:26'], ['Checkpoint 5 missed', 'Alert sent to supervisor', '22:40', false]]} />
        <span className="pt-sos">SOS</span>
      </div>
    </div>
  )
}

const METHOD_SCREENS = { face: FaceMock, card: CardMock, gps: GpsMock, wfh: WfhMock, patrol: PatrolMock, paper: () => <div className="mx-paper"><ReadScreen /></div> }

/* A still for a method that has no clip yet. Same frame as the video so the tabs match. */
function MethodImage({ src, alt }) {
  return (
    <div className="mt-vid mt-img">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}

/* Real footage for a check-in method: loops muted, with a tap-to-hear button.
   Falls back to the animated mock for reduced-motion visitors. */
function MethodVideo({ src, poster, children }) {
  const ref = useRef(null)
  const [loud, setLoud] = useState(false)
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still) return children
  return (
    <div className="mt-vid">
      <video ref={ref} src={src} poster={poster} muted={!loud} loop autoPlay playsInline preload="metadata" />
      <button type="button" className="mt-vid-snd" aria-pressed={loud}
        onClick={() => { const v = ref.current; if (!v) return; v.muted = loud; setLoud(!loud); v.play().catch(() => {}) }}>
        {loud ? 'Sound on' : 'Sound off'}
      </button>
      <span className="mt-vid-tag">Real footage</span>
    </div>
  )
}

/* "One system, every way to check in": tabbed switcher with a live mock per method. */
export function Methods() {
  const [on, setOn] = useState(() => Math.min(lt.methods.length - 1, Math.max(0, +new URLSearchParams(window.location.search).get('method') || 0)))
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setOn(i => (i + 1) % lt.methods.length), lt.methods[on].video ? 11000 : 7000)
    return () => clearTimeout(id)
  }, [on, paused])
  const m = lt.methods[on]
  const Screen = METHOD_SCREENS[m.key]
  return (
    <div className="mt reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mt-tabs" role="tablist" aria-label="Check-in methods">
        {lt.methods.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === on} className={i === on ? 'on' : ''} onClick={() => setOn(i)}>
            <Ico name={x.key} size={18} />{x.tab}
            {i === on && !paused && <span className="mt-prog" key={on} />}
          </button>
        ))}
      </div>
      <div className="mt-body" role="tabpanel" key={m.key}>
        <div className="mt-text">
          <span className="mt-tag">{m.tag}</span>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
          <ul>{m.points.map(p => <li key={p}><Check width="15" height="15" />{p}</li>)}</ul>
        </div>
        <Win title={m.tab}><div className="mt-stage">
          {m.video ? <MethodVideo {...m.video}><Screen /></MethodVideo>
            : m.image ? <MethodImage {...m.image} />
              : <Screen />}
        </div></Win>
      </div>
    </div>
  )
}

/* ---------- Step screens for the per-method walkthroughs ---------- */
function Checks({ label, items, delay = 0 }) {
  return (
    <div className="mx-checks">
      <div className="lt-label">{label}</div>
      {items.map((t, i) => <div className="mx-chk" key={t} style={{ '--i': i + delay }}><Check width="13" height="13" />{t}</div>)}
    </div>
  )
}

/* A device or app being set up and coming online. */
function SetupScreen({ icon, name, label, items }) {
  const on = useAfter(1100)
  return (
    <div className="mx">
      <div className={'su-dev' + (on ? ' on' : '')}>
        <span className="su-ic"><Ico name={icon} size={46} /></span>
        <b>{name}</b>
        <span className="su-st"><i /> {on ? 'Online' : 'Connecting…'}</span>
      </div>
      <Checks label={label} items={items} />
    </div>
  )
}

/* Face enrolment: ring fills while the face is saved. */
function EnrolScreen() {
  const done = useAfter(2200)
  return (
    <div className="mx">
      <div className="en-face">
        <svg className="en-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" /><circle className="p" cx="60" cy="60" r="54" /></svg>
        <svg className="en-person" viewBox="0 0 120 140"><circle cx="60" cy="52" r="26" /><path d="M14 140c4-30 22-44 46-44s42 14 46 44" /></svg>
        <span className={'en-tag' + (done ? ' on' : '')}>{done ? <><Check width="12" height="12" /> Face saved</> : 'Hold still…'}</span>
      </div>
      <div className="mx-checks">
        <div className="lt-label">Enrolment</div>
        <div className="en-count"><strong><Count to={412} ms={1800} /></strong><small>of 420 staff enrolled</small></div>
        <Log rows={[['EMP 4410', 'Enrolled at terminal · 9 s', 'Now'], ['EMP 4402', 'Enrolled from selfie', '2 m'], ['EMP 4398', 'Enrolled at terminal · 11 s', '5 m']]} />
      </div>
    </div>
  )
}

/* Supervisor alert on a phone, with the related log. */
function AlertScreen({ icon, title, sub, label, rows, sos }) {
  return (
    <div className="mx">
      <div className={'al-card' + (sos ? ' sos' : '')}>
        <span className="al-ic">{sos ? 'SOS' : <Ico name={icon} size={24} />}</span>
        <b>{title}</b><small>{sub}</small>
        <span className="al-acts"><i>View</i><i className="p">{sos ? 'Call guard' : 'Notify supervisor'}</i></span>
      </div>
      <div className="mx-checks"><div className="lt-label">{label}</div><Log rows={rows} /></div>
    </div>
  )
}

/* Geofence being drawn on a phone map. */
function FenceScreen({ icon, place, radius, label, items }) {
  return (
    <div className="mx">
      <div className="dv-phone">
        <div className="ph-map">
          <span className="ph-fence fz" /><span className="ph-site"><Ico name={icon} size={14} /></span>
          <span className="fz-r">{radius}</span>
        </div>
        <div className="ph-sheet"><small>Geofence saved</small><b>{place}</b></div>
      </div>
      <Checks label={label} items={items} />
    </div>
  )
}

/* Live tiles + feed. */
function LiveScreen({ tiles, label, rows }) {
  return (
    <div className="s-pay">
      <div className="s-tiles">{tiles.map(([k, v]) => <div key={k}><small>{k}</small><strong><Count to={v} ms={1600} /></strong></div>)}</div>
      <div className="lt-label">{label}</div>
      <Log rows={rows} />
    </div>
  )
}

/* Work-from-home day: bars of work and breaks per person. */
function DayScreen() {
  const ppl = [['EMP 3301', [[0, 36], [42, 46]], [[36, 6]], '7 h 10 m'], ['EMP 3307', [[4, 30], [40, 30]], [[34, 6]], '6 h 05 m'], ['EMP 3312', [[0, 44], [50, 42]], [[44, 6]], '7 h 50 m']]
  return (
    <div className="tl">
      <div className="tl-h"><span /><div><span>09:00</span><span>13:00</span><span>18:00</span></div><span /></div>
      {ppl.map(([id, w, b, t], r) => (
        <div className="tl-r" key={id}>
          <small>{id}</small>
          <div className="tl-bar">
            {w.map(([l, x], i) => <i key={'w' + i} style={{ left: l + '%', width: x + '%', '--i': r * 3 + i }} />)}
            {b.map(([l, x], i) => <i key={'b' + i} className="brk" style={{ left: l + '%', width: x + '%', '--i': r * 3 + 2 }} />)}
          </div>
          <b>{t}</b>
        </div>
      ))}
      <div className="tl-leg"><span><i /> Working</span><span><i className="brk" /> Break</span></div>
      <div className="s-dup"><Check width="12" height="12" /> Hours counted automatically · no timesheets</div>
    </div>
  )
}

/* Patrol report. */
function ReportScreen() {
  return (
    <div className="s-pay">
      <div className="lt-label">Patrol report · Harbour View · last night</div>
      <div className="s-tiles"><div><small>Rounds done</small><strong><Count to={6} ms={1200} /></strong></div><div><small>Checkpoints</small><strong><Count to={29} ms={1400} />/30</strong></div><div><small>On time</small><strong><Count to={97} ms={1400} />%</strong></div></div>
      <Log rows={[['Round 6', 'All 5 checkpoints · 22 min', '04:00'], ['Round 5', 'All 5 checkpoints · 24 min', '02:00'], ['Round 4', '4 of 5 · checkpoint 5 missed', '00:00', false]]} />
      <div className="s-dup"><Check width="12" height="12" /> PDF report sent to client</div>
    </div>
  )
}

const FACE_LIVE = { tiles: [['Checked in', 418], ['Late', 9], ['Absent', 3]], label: 'Head Office · today', rows: [['EMP 1042', 'Gate A · face · on time', '06:58'], ['EMP 0911', 'Gate A · face · on time', '06:57'], ['EMP 0733', 'Gate B · face · 12 min late', '07:12', false]] }
const FLOW_SCREENS = {
  face: {
    install: () => <SetupScreen icon="face" name="Face terminal · Gate A" label="Installed and tested" items={['Mounted at the main gate', 'Connected by Wi-Fi, LAN or 4G', 'Offline storage switched on', 'Gate or turnstile linked (optional)']} />,
    enrol: EnrolScreen,
    scan: FaceMock,
    live: () => <LiveScreen {...FACE_LIVE} />,
    payroll: PayrollScreen,
  },
  card: {
    install: () => <SetupScreen icon="card" name="Card reader · Door 2" label="Installed and tested" items={['Reader fitted at the door', 'RFID and NFC phones supported', 'Offline storage switched on', 'Door lock linked (optional)']} />,
    issue: () => <LiveScreen tiles={[['Cards issued', 1240], ['Phones linked', 318], ['Blocked', 4]]} label="Cards linked today" rows={[['Card ••A3F9', 'Linked to EMP 2217', '09:12'], ['Phone NFC', 'Linked to EMP 1876', '09:10'], ['Card ••5B21', 'Linked to EMP 0412', '09:07']]} />,
    tap: CardMock,
    block: () => <AlertScreen icon="card" title="Blocked card used" sub="Card ••77C2 at Door 2 · 07:14" label="Card history" rows={[['Card ••77C2 blocked', 'Reported lost by EMP 1520', '06:40', false], ['New card issued', 'Card ••9D10 → EMP 1520', '06:42'], ['Tap refused', 'Door 2 · blocked card', '07:14', false]]} />,
    payroll: PayrollScreen,
  },
  gps: {
    fence: () => <FenceScreen icon="sites" place="Harbour View · Post 2" radius="150 m" label="Site settings" items={['Radius: 150 m around the post', 'Check-in allowed 30 min before shift', 'Selfie required at check-in', 'Supervisor: alerts on WhatsApp']} />,
    app: () => <SetupScreen icon="app" name="LumeTrack app" label="Phone registered" items={['Installed on Android or iPhone', 'Phone locked to EMP 0938', 'Sites and shifts loaded', 'Works offline, syncs later']} />,
    checkin: GpsMock,
    fake: () => <AlertScreen icon="gps" title="Check-in refused" sub="Fake-GPS app detected · EMP 0611" label="Refused today" rows={[['Fake location', 'Mock-GPS app · EMP 0611', '06:52', false], ['Outside geofence', '1.4 km from post · EMP 0702', '06:47', false], ['Wrong phone', 'Not registered · EMP 0938', '06:31', false]]} />,
    payroll: PayrollScreen,
  },
  wfh: {
    home: () => <FenceScreen icon="wfh" place="EMP 3301 · Home, Kandy" radius="100 m" label="Approved by manager" items={['Home location approved once', 'Checked only at check-in and out', 'No tracking during the day', 'Office days still use face or card']} />,
    selfie: WfhMock,
    breaks: DayScreen,
    team: () => <LiveScreen tiles={[['Working', 46], ['On break', 5], ['Not in yet', 2]]} label="Remote team · now" rows={[['EMP 3301', 'Working · Home, Kandy', '08:58'], ['EMP 3307', 'On break · 12 min', '10:31'], ['EMP 3320', 'Not checked in · shift 09:00', '09:15', false]]} />,
    payroll: PayrollScreen,
  },
  patrol: {
    tags: () => <SetupScreen icon="patrol" name="Patrol route · Harbour View" label="Route ready" items={['5 NFC / QR tags placed', 'Round every 2 hours, 22:00–06:00', '30 minutes allowed per round', 'Supervisor alerts switched on']} />,
    walk: PatrolMock,
    alert: () => <AlertScreen icon="bell" title="Checkpoint 5 missed" sub="Harbour View · round 4 · 00:40" label="Round 4" rows={[['Checkpoint 3', 'Loading bay · NFC', '00:17'], ['Checkpoint 4', 'Roof access · NFC', '00:26'], ['Checkpoint 5 missed', 'Alert sent to supervisor', '00:40', false]]} />,
    sos: () => <AlertScreen sos title="SOS from EMP 0938" sub="Harbour View · car park · 02:14" label="Response" rows={[['SOS pressed', 'Location sent with alert', '02:14', false], ['Supervisor notified', 'WhatsApp and SMS', '02:14'], ['Response team called', 'On the way', '02:16']]} />,
    report: ReportScreen,
  },
  paper: { intake: IntakeScreen, read: ReadScreen, approve: ReviewScreen, archive: AuditScreen, coverage: CoverageScreen, payroll: PayrollScreen },
}

/* Interactive walkthrough: steps on the left, matching screen on the right. Auto-advances. */
function HowItWorks({ steps, screens, startAt = 0 }) {
  const [on, setOn] = useState(() => Math.min(steps.length - 1, Math.max(0, startAt)))
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setOn(i => (i + 1) % steps.length), 6000)
    return () => clearTimeout(id)
  }, [on, paused, steps.length])
  const step = steps[on]
  const Screen = screens[step.key]
  return (
    <div className="lt-how" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className="lt-steps" role="tablist" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={s.key}>
            <button role="tab" aria-selected={i === on} className={i === on ? 'on' : i < on ? 'done' : ''} onClick={() => setOn(i)}>
              <span className="n">{i < on ? <Check width="14" height="14" /> : i + 1}</span>
              <span className="tx"><b>{s.title}</b><small>{s.text}</small></span>
              {i === on && !paused && <span className="lt-prog" key={on} />}
            </button>
          </li>
        ))}
      </ol>
      <div className="lt-screen" role="tabpanel">
        <Win title={step.title}><div className="lt-stage" key={step.key}><Screen /></div></Win>
      </div>
    </div>
  )
}

/* "How each method works": pick a method, then walk through its steps. ?flow=face&step=2 deep-links. */
function Flows() {
  const q = new URLSearchParams(window.location.search)
  const [m, setM] = useState(() => Math.max(0, lt.methods.findIndex(x => x.key === q.get('flow'))))
  const [first] = useState(() => (+q.get('step') || 1) - 1)
  const key = lt.methods[m].key
  return (
    <div className="fl reveal">
      <div className="mt-tabs" role="tablist" aria-label="Choose a check-in method">
        {lt.methods.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === m} className={i === m ? 'on' : ''} onClick={() => setM(i)}>
            <Ico name={x.key} size={18} />{x.tab}
          </button>
        ))}
      </div>
      <p className="fl-sub"><span className="mt-tag">{lt.methods[m].tag}</span> {lt.methods[m].title}: {(lt.flows[key] || lt.steps).length} steps</p>
      <HowItWorks key={key} steps={lt.flows[key] || lt.steps} screens={FLOW_SCREENS[key]} startAt={key === lt.methods[0].key || q.get('flow') === key ? first : 0} />
    </div>
  )
}

const fmt = n => Math.round(n).toLocaleString('en-US')

function Slider({ label, value, set, min, max, step, unit }) {
  return (
    <label className="sv-in">
      <span className="sv-l">{label}<b>{fmt(value)}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => set(+e.target.value)}
        style={{ '--p': `${((value - min) / (max - min)) * 100}%` }} />
    </label>
  )
}

/* Savings calculator: visitors enter their numbers and see time and money saved. */
function Savings() {
  const d = lt.calc
  const [sheets, setSheets] = useState(d.sheets)
  const [mins, setMins] = useState(d.typeMin)
  const [cost, setCost] = useState(d.hourCost)
  const hours = Math.max(0, (mins - d.reviewMin) * sheets * 30 / 60)
  const money = hours * cost
  const days = hours / 8
  const msg = `Hi DarkLume Labs, I would like a LumeTrack quote. We handle about ${sheets} attendance sheets a day (around ${mins} minutes to type each one).`
  return (
    <div className="sv reveal">
      <div className="sv-form">
        <Slider label="Attendance sheets per day" value={sheets} set={setSheets} min={20} max={3000} step={10} unit="" />
        <Slider label="Minutes to type one sheet today" value={mins} set={setMins} min={2} max={20} step={1} unit=" min" />
        <Slider label="Data-entry cost per hour" value={cost} set={setCost} min={200} max={2000} step={50} unit=" LKR" />
        <p className="sv-note">Estimate based on 30 days a month and about {d.reviewMin} minute to review each sheet in LumeTrack.</p>
      </div>
      <div className="sv-out">
        <small>Every month you could save</small>
        <strong className="sv-big">{fmt(hours)} <span>hours</span></strong>
        <div className="sv-row">
          <div><b>{fmt(days)}</b><small>staff working days</small></div>
          <div><b>LKR {fmt(money)}</b><small>in data-entry cost</small></div>
        </div>
        <a className="btn btn-primary" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><Whatsapp width="20" height="20" /> Get my exact quote</a>
      </div>
    </div>
  )
}

/* Demo request: builds a ready-to-send WhatsApp message from the visitor's details. */
function DemoForm() {
  const [f, setF] = useState({ name: '', company: '', phone: '', sites: '', via: ['Face recognition'] })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const toggle = v => setF({ ...f, via: f.via.includes(v) ? f.via.filter(x => x !== v) : [...f.via, v] })
  const submit = e => {
    e.preventDefault()
    const msg = [
      'Hi DarkLume Labs, I would like a free LumeTrack demo.',
      f.name && `Name: ${f.name}`,
      f.company && `Company: ${f.company}`,
      f.phone && `Phone: ${f.phone}`,
      f.sites && `Number of sites: ${f.sites}`,
      f.via.length && `Interested in: ${f.via.join(', ')}`,
    ].filter(Boolean).join('\n')
    window.open(waLink(msg), '_blank', 'noopener')
  }
  return (
    <form className="df" onSubmit={submit}>
      <div className="df-grid">
        <label><span>Your name</span><input required value={f.name} onChange={set('name')} placeholder="Full name" /></label>
        <label><span>Company</span><input required value={f.company} onChange={set('company')} placeholder="Company name" /></label>
        <label><span>Phone</span><input type="tel" value={f.phone} onChange={set('phone')} placeholder="07X XXX XXXX" /></label>
        <label><span>Number of sites</span>
          <select value={f.sites} onChange={set('sites')}>
            <option value="">Select</option><option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option>
          </select>
        </label>
      </div>
      <fieldset className="df-via"><legend>Which check-in methods interest you?</legend>
        {['Face recognition', 'Card tap', 'GPS / field', 'Work from home', 'Guard patrol', 'Paper registers'].map(v => (
          <button type="button" key={v} className={f.via.includes(v) ? 'on' : ''} aria-pressed={f.via.includes(v)} onClick={() => toggle(v)}>{f.via.includes(v) && <Check width="13" height="13" />}{v}</button>
        ))}
      </fieldset>
      <button className="btn btn-primary df-go" type="submit"><Whatsapp width="20" height="20" /> Request my free demo</button>
      <p className="df-note">Opens WhatsApp with your details filled in. We reply within one business day.</p>
    </form>
  )
}

/* ---------- Command centre: every site on one live map (sample data) ---------- */
/* Sri Lanka outline and site pins, projected from real coastline and city coordinates. */
const LK_PATH = 'M65.3 18.1 L90.9 37 L113.8 55.9 L133.4 80.8 L148.7 103.1 L163.2 128.1 L176.8 147 L188.7 160.5 L197.2 185.4 L201.5 212.4 L193 236 L176 249.5 L157.2 262.3 L139.4 268.4 L116.4 277.9 L94.3 281.9 L73.8 277.9 L61.9 274.5 L48.3 259.6 L43.2 248.2 L35.5 229.3 L31.3 213.8 L29.6 194.9 L26.2 169.9 L27 148.3 L22.8 126 L33.8 104.5 L38.1 80.8 L48.3 67.3 L56.8 50.5 L39.8 33.6 L33.8 25.5 L48.3 21.5Z'
const MAP_SITES = [
  [47, 32], [144, 104], [78, 121], [87, 91], [75, 176], [38, 195], [40, 214], [98, 190],
  [110, 212], [182, 160], [134, 210], [78, 231], [70, 264], [91, 272], [132, 258],
]
const ALERT_SITE = 13
function CommandCenter() {
  const alerts = [
    ['bad', 'Post uncovered', 'Site 44 · Matara · night shift', '22:10'],
    ['warn', 'Late check-in', 'EMP 0911 · Kandy · 14 min late', '22:04'],
    ['ok', 'Patrol round complete', 'Site 12 · Galle · 5 of 5 points', '21:58'],
    ['ok', 'Shift swap approved', 'Site 31 · Colombo 03', '21:51'],
  ]
  return (
    <div className="cc reveal">
      <Win title="Command centre">
        <div className="cc-grid">
          <div className="cc-map">
            <svg viewBox="0 0 220 300" aria-hidden="true">
              <defs>
                <radialGradient id="ccLand" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#c7d2fe" /><stop offset="1" stopColor="#a5b4fc" /></radialGradient>
              </defs>
              <path className="cc-land" d={LK_PATH} />
              {MAP_SITES.map(([x, y], i) => (
                <g key={i} className={'cc-site' + (i === ALERT_SITE ? ' bad' : '')} style={{ '--i': i }}>
                  <circle className="cc-pulse" cx={x} cy={y} r="6" /><circle cx={x} cy={y} r="3.2" />
                </g>
              ))}
            </svg>
            <div className="cc-legend"><span><i className="ok" /> Covered</span><span><i className="bad" /> Needs action</span></div>
          </div>
          <div className="cc-side">
            <div className="cc-kpis">
              <div><small>Sites covered</small><strong><Count to={248} />/250</strong></div>
              <div><small>On duty now</small><strong><Count to={3482} /></strong></div>
              <div className="bad"><small>Open alerts</small><strong>2</strong></div>
            </div>
            <div className="lt-label">Live alerts</div>
            <div className="cc-alerts">
              {alerts.map(([c, t, s, tm], i) => (
                <div className={'cc-al ' + c} key={t} style={{ '--i': i }}><span className="cc-ic" /><span><b>{t}</b><small>{s}</small></span><time>{tm}</time></div>
              ))}
            </div>
          </div>
        </div>
      </Win>
    </div>
  )
}

/* ---------- Staff mobile app: three phone screens ---------- */
function StaffApp() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1)
  return (
    <div className="sa reveal">
      <figure className="sa-ph">
        <div className="sa-scr">
          <div className="sa-top"><small>Tuesday · 06:55</small><b>Good morning</b></div>
          <div className="sa-big"><span className="sa-ring" /><span className="sa-btn"><Ico name="face" size={26} />Check in</span></div>
          <div className="sa-loc"><Ico name="gps" size={14} /> Harbour View · inside site</div>
          <div className="sa-shift"><span>Today’s shift</span><b>07:00 – 19:00 · Post 2</b></div>
        </div>
        <figcaption>One-tap check-in with face and location</figcaption>
      </figure>
      <figure className="sa-ph mid">
        <div className="sa-scr">
          <div className="sa-top"><small>Leave</small><b>Request time off</b></div>
          <div className="sa-cal">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <em key={i}>{d}</em>)}{days.map(d => <i key={d} className={d >= 12 && d <= 14 ? 'sel' : d === 25 ? 'hol' : ''}>{d}</i>)}</div>
          <div className="sa-row"><span>Annual leave</span><b>3 days</b></div>
          <div className="sa-row"><span>Balance after</span><b>9 days</b></div>
          <span className="sa-ok"><Check width="14" height="14" /> Sent to your supervisor</span>
        </div>
        <figcaption>Leave requests and approvals in the app</figcaption>
      </figure>
      <figure className="sa-ph">
        <div className="sa-scr">
          <div className="sa-top"><small>November</small><b>My month</b></div>
          <div className="sa-hours"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" /><circle className="f" cx="60" cy="60" r="48" /></svg><div><strong>212 h</strong><small>worked</small></div></div>
          <div className="sa-row"><span>Shifts</span><b>18</b></div>
          <div className="sa-row"><span>Overtime</span><b>14 h</b></div>
          <div className="sa-row"><span>Late arrivals</span><b>0</b></div>
          <span className="sa-ok"><Ico name="pay" size={14} /> Hours sent to payroll</span>
        </div>
        <figcaption>Hours, overtime and pay details for every staff member</figcaption>
      </figure>
    </div>
  )
}

/* home = true: the site home page (LumeTrack-first). It shows a focused set of sections,
   adds "Our work" and "Also from Darklume Labs", and links to the full /lumetrack/ tour. */
export default function LumeTrackPage({ home = false }) {
  useTitle(home ? 'LumeTrack Attendance Tracking System' : `${lt.name} – AI attendance from handwritten sheets`, home ? lt.lead : undefined)
  const demo = waLink(lt.demoMsg)
  return (
    <>
      {/* HERO */}
      <section className="lt-hero">
        {lt.video && <div className="lt-hero-bg"><BgVideo src={lt.video.src} poster={lt.video.poster} eager /></div>}
        <div className="lt-glow" aria-hidden="true" />
        <div className="wrap lt-hero-grid">
          <div className="lt-hero-text">
            <span className="lt-badge"><span className="live-dot" /> {home ? 'Darklume Labs · Attendance tracking system' : 'A DarkLume Labs product'}</span>
            <h1><span className="lt-word">{lt.name}</span></h1>
            <p className="lt-tag">{lt.tagline}</p>
            <p className="lead">{lt.lead}</p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#demo"><Whatsapp width="20" height="20" /> Book a free demo</a>
              <a className="btn btn-ghost" href="#savings">Calculate your savings <Arrow /></a>
            </div>
            <ul className="lt-proof">{lt.proof.map(p => <li key={p}><Check width="14" height="14" />{p}</li>)}</ul>
          </div>
          <div className="lt-hero-vis" aria-hidden="true">
            <ProductMock />
            <div className="lt-float f1"><span className="fd-ch m-face"><Ico name="face" size={15} /></span><span><b>Face match · 0.4 s</b><small>Gate A · liveness passed</small></span></div>
            <div className="lt-float f2"><span className="lt-float-big">248/250</span><small>sites covered now</small></div>
            <div className="lt-float f3"><Check width="14" height="14" /> Hours sent to payroll</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="lt-stats">
        <div className="wrap lt-stats-grid">
          {lt.stats.map(s => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
        </div>
      </section>

      {/* RIBBONS */}
      <Ribbons label="LumeTrack check-in methods and industries"
        a={['Face recognition', 'Card tap', 'GPS geofence', 'Work from home', 'Guard patrol', 'Paper + AI']}
        b={['Security companies', 'Offices', 'Factories', 'Plantations', 'Schools', 'One dashboard', 'Straight to payroll']} />

      {/* CHECK-IN METHODS */}
      <section className="section" id="methods">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">One system · every way to check in</span>
            <h2>Face, card, GPS, home or paper</h2>
            <p className="muted">Pick the right method for each site and team. Every check-in lands in the same live dashboard and the same payroll.</p>
          </div>
          <Methods />
        </div>
      </section>

      {!home && (<>
      {/* UPCOMING METHODS */}
      <section className="section-sm lt-up-sec" id="upcoming">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">Coming soon</span>
            <h2>More ways to check in</h2>
            <p className="muted">New check-in methods on the LumeTrack roadmap. Need one of these now? Tell us and we will prioritise it for your sites.</p>
          </div>
          <div className="lt-up-grid">
            {lt.upcoming.map((m, i) => (
              <article className="lt-up reveal" key={m.title} style={{ '--d': `${(i % 5) * 60}ms` }}>
                <div className="lt-up-top"><span className="lt-up-ic"><Ico name={m.icon} size={22} /></span><span className="lt-soon">Coming soon</span></div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <dl><div><dt>Best for</dt><dd>{m.best}</dd></div><div><dt>Why</dt><dd>{m.why}</dd></div></dl>
              </article>
            ))}
          </div>
          <div className="btn-row lt-up-cta">
            <a className="btn btn-ghost" href={waLink('Hi Darklume Labs, I am interested in an upcoming LumeTrack check-in method.')} target="_blank" rel="noopener noreferrer"><Whatsapp width="18" height="18" /> Ask about an upcoming method</a>
          </div>
        </div>
      </section>

      </>)}

      {/* COMMAND CENTRE */}
      <section className="section cc-sec">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">Live command centre</span>
            <h2>Every site, every shift, on one screen</h2>
            <p className="muted">See who is on duty across the country right now. Uncovered posts, late check-ins and missed patrols light up the moment they happen.</p>
          </div>
          <CommandCenter />
        </div>
      </section>

      {!home && (<>
      {/* HOW EACH METHOD WORKS (step by step) */}
      <section className="section alt" id="how">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">How it works · step by step</span>
            <h2>See each method from setup to payroll</h2>
            <p className="muted">Choose face, card, GPS, work from home, patrol or paper, then click any step to see the screen.</p>
          </div>
          <Flows />
        </div>
      </section>

      </>)}

      {/* BEFORE / AFTER */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal center"><span className="eyebrow">Why LumeTrack</span><h2>Know who is working, wherever they are</h2></div>
          <div className="lt-vs reveal">
            <div className="lt-col before"><h3>Without LumeTrack</h3><ul>{lt.before.map(t => <li key={t}><Close width="16" height="16" />{t}</li>)}</ul></div>
            <div className="lt-col after"><h3>With LumeTrack</h3><ul>{lt.after.map(t => <li key={t}><Check width="16" height="16" />{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* SAVINGS CALCULATOR */}
      <section className="section" id="savings">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">Still on paper? Savings calculator</span>
            <h2>How much time is typing costing you?</h2>
            <p className="muted">Move the sliders to match your company and see what LumeTrack gives back every month.</p>
          </div>
          <Savings />
        </div>
      </section>

      {home && (
        <section className="section alt" id="work">
          <div className="wrap">
            <div className="section-head split reveal">
              <div><span className="eyebrow">Our work</span><h2>LumeTrack, module by module</h2>
                <p className="muted">Every check-in method is a real module we designed, built and run. Open any one to see how it works.</p></div>
              <Link className="btn btn-ghost" to="/projects/">All case studies <Arrow /></Link>
            </div>
            <Carousel className="proj-car" label="LumeTrack modules">
              {projects.map(p => <ProjectCard p={p} key={p.slug} />)}
            </Carousel>
          </div>
        </section>
      )}

      {/* FEATURES */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal center"><span className="eyebrow">Everything in one platform</span><h2>More than attendance</h2><p className="muted">Shifts, leave, overtime, alerts and payroll, all built on the same check-ins.</p></div>
          <div className="grid grid-3 lt-feats">
            {lt.features.map((f, i) => (
              <div className="lt-feat" key={f.title}><span className="lt-fi"><Ico name={f.icon} size={22} /></span><h3>{f.title}</h3><p>{f.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {!home && (<>
      {/* STAFF APP */}
      <section className="section sa-sec">
        <div className="wrap">
          <div className="section-head reveal center">
            <span className="eyebrow">LumeTrack staff app</span>
            <h2>Your team’s attendance, in their pocket</h2>
            <p className="muted">Check in, request leave and see hours worked from any phone. Fewer calls to the office, fewer payroll questions.</p>
          </div>
          <StaffApp />
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section alt">
        <div className="wrap">
          <div className="section-head reveal center"><span className="eyebrow">Built for</span><h2>Built for every kind of workforce</h2></div>
          <div className="grid grid-3 lt-inds">
            {lt.industries.map(x => <div className="lt-ind" key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}
          </div>
        </div>
      </section>

      </>)}

      {/* TRUST */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal center"><span className="eyebrow">Safe & secure</span><h2>Built for companies that handle people’s data</h2></div>
          <div className="grid grid-4 lt-trust">
            {lt.trust.map(x => <div className="lt-tr-card" key={x.title}><span className="lt-shield"><Check width="18" height="18" /></span><h3>{x.title}</h3><p>{x.text}</p></div>)}
          </div>
        </div>
      </section>

      {!home && (<>
      {/* GET STARTED */}
      <section className="section alt">
        <div className="wrap">
          <div className="section-head reveal center"><span className="eyebrow">Getting started</span><h2>Start in three simple steps</h2></div>
          <ol className="lt-start reveal">
            {lt.start.map((s, i) => <li key={s.title}><span className="n">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      </>)}

{home && (
        <section className="section-sm lt-tour">
          <div className="wrap">
            <div className="lt-tour-box reveal">
              <div><h2>Want the full tour?</h2><p className="muted">Step-by-step walkthroughs, the staff app, upcoming check-in methods and more.</p></div>
              <Link className="btn btn-primary" to="/lumetrack/">Explore LumeTrack <Arrow /></Link>
            </div>
          </div>
        </section>
      )}

      {home && (
        <section className="section also-sec" id="services">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">Also from Darklume Labs</span>
              <h2>Academic & tech services</h2>
              <p className="muted">The same team that builds LumeTrack also helps students and businesses with projects, research and custom software.</p>
            </div>
            <div className="also-grid">
              {groups.map(g => (
                <div className="also-col reveal" key={g.key}>
                  <h3>{g.label}</h3>
                  <ul>{services.filter(x => x.group === g.key).map(x => <li key={x.slug}><Link to={`/services/${x.slug}/`}>{x.title}<Arrow width="15" height="15" /></Link></li>)}</ul>
                </div>
              ))}
            </div>
            <div className="btn-row"><Link className="btn btn-ghost" to="/services/">All services <Arrow /></Link></div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section">
        <div className="wrap faq-grid">
          <div className="section-head reveal">
            <span className="eyebrow">FAQ</span>
            <h2>Questions about LumeTrack</h2>
            <p className="muted">Anything else? Ask us on WhatsApp.</p>
          </div>
          <div className="faqs reveal">
            {lt.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO REQUEST */}
      <section className="section-sm" id="demo">
        <div className="wrap">
          <div className="lt-cta lt-cta-form reveal">
            <div className="lt-cta-text">
              <span className="lt-badge"><span className="live-dot" /> Free demo</span>
              <h2>See LumeTrack on your own sheets</h2>
              <p>Tell us a little about your company. We will run a few of your real attendance sheets through LumeTrack and show you the result, free and with no commitment.</p>
              <ul className="lt-proof">
                <li><Check width="14" height="14" />No cost, no commitment</li>
                <li><Check width="14" height="14" />Reply within one business day</li>
                <li><Check width="14" height="14" />Sinhala, Tamil or English</li>
              </ul>
              <p className="lt-alt">Prefer to talk? <a href={demo} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a> or <Link to="/contact/">contact us</Link>.</p>
            </div>
            <DemoForm />
          </div>
        </div>
      </section>

      {/* Sticky demo bar on phones */}
      <a className="lt-sticky" href="#demo"><Whatsapp width="18" height="18" /> Book a free LumeTrack demo</a>
    </>
  )
}

/* Home page banner for the product. */
export function LumeTrackBanner() {
  return (
    <section className="section lt-banner-sec" id="lumetrack">
      <div className="wrap">
        <div className="lt-banner reveal">
          <div className="lt-banner-text">
            <span className="lt-badge"><span className="live-dot" /> Our product</span>
            <h2><span className="lt-word">{lt.name}</span></h2>
            <p className="lt-tag">{lt.tagline}</p>
            <p className="muted">{lt.lead}</p>
            <ul className="lt-types">{lt.methods.map((m, i) => (
              <li key={m.key} style={{ '--i': i }}>
                <Link to={`/lumetrack/?method=${i}#methods`}><Ico name={m.key} size={16} />{m.tab}</Link>
              </li>
            ))}</ul>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/lumetrack/">Explore LumeTrack <Arrow /></Link>
              <a className="btn btn-ghost" href={waLink(lt.demoMsg)} target="_blank" rel="noopener noreferrer">Book a free demo</a>
            </div>
          </div>
          <div className="lt-banner-vis" aria-hidden="true"><ProductMock compact /></div>
        </div>
      </div>
    </section>
  )
}
