import { useEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { company, services, groups } from '../data'
import { Arrow, Left, Right, Mark, Check, ServiceIcon } from './Icons'
import { demos } from './Demos'
import BgVideo from './BgVideo'

export const tel = company.phone.replace(/\s/g, '')

/* Sets the tab title and, when given, the page description used by Google and link previews. */
const DEFAULT_DESC = typeof document !== 'undefined' ? document.querySelector('meta[name="description"]')?.content : ''
const setMeta = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el && val) el.setAttribute(attr, val) }
export function useTitle(title, description) {
  useEffect(() => {
    // Company name first. Browser tabs are narrow and truncate from the right, so
    // with the old `Page | Darklume Labs` order the company name was the first thing
    // cut off on every inner page.
    const full = title ? `${company.name} – ${title}` : `${company.name} – Academic & Tech Solutions`
    document.title = full
    const desc = (typeof description === 'string' && description.trim()) ? description.trim().slice(0, 300) : DEFAULT_DESC
    setMeta('meta[name="description"]', 'content', desc)
    setMeta('meta[property="og:title"]', 'content', full)
    setMeta('meta[property="og:description"]', 'content', desc)
  }, [title, description])
}

export const fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

/* Inner-page hero: breadcrumb, eyebrow, title, lead, optional actions and right-side art. */
export function PageHero({ eyebrow, title, lead, crumbs = [], children, demo, hue = 230, tall, video, image }) {
  useTitle(title, typeof lead === 'string' ? lead : undefined)
  const Demo = demo && demos[demo]
  return (
    <section className={'page-hero' + (tall ? ' tall' : '') + (video || image ? ' has-video' : '')} style={{ '--h': hue }}>
      {video && <BgVideo src={video.src} poster={video.poster} className={'ph-video' + (video.fit ? ' bgv-' + video.fit : '')} eager />}
      {/* A still header for pages with no clip. Reuses the video's own classes, so the
          shading, placement and `fit: 'right'` behave exactly as they do for a video. */}
      {!video && image && (
        <div className={'bgv ph-video' + (image.fit ? ' bgv-' + image.fit : '')} aria-hidden="true">
          <img className="bgv-poster" src={image.src} alt="" />
        </div>
      )}
      <div className="ph-ambient" aria-hidden="true"><i /><i /></div>
      <div className="wrap ph-inner">
        <div className="ph-text">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map(c => <span key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>)}
          </nav>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        <div className="ph-art" aria-hidden="true">
          {Demo ? <Demo /> : video ? null : (
            <div className="ph-orb">
              <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
              <span className="floor" />
              <Mark size={96} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function CtaBox({ title = 'Have an assignment or project in mind?', text = 'Send us your brief on WhatsApp or through the form. You get a free quote and an agreed delivery date before any work starts.', secondary = { label: 'Explore services', to: '/services/' } }) {
  return (
    <section className="section-sm">
      <div className="wrap">
        <div className="cta-box reveal">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="btn-row center">
            <Link className="btn btn-primary" to="/contact/">Book a free call <Arrow /></Link>
            {secondary && <Link className="btn btn-ghost" to={secondary.to}>{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* Renders [{ h, p: [], list: [] }] as an article. */
export function Prose({ sections, className = '', children }) {
  return (
    <article className={'prose ' + className}>
      {sections.map(s => (
        <div key={s.h}>
          <h2 id={slugify(s.h)}>{s.h}</h2>
          {s.p?.map((t, i) => <p key={i}>{t}</p>)}
          {s.list && <ul>{s.list.map(t => <li key={t}>{t}</li>)}</ul>}
        </div>
      ))}
      {children}
    </article>
  )
}
export const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/* Cover image. Shows `img` when that file exists; otherwise falls back to generated colour art. */
function CoverImg({ src, pos }) {
  const [ok, setOk] = useState(true)
  if (!src || !ok) return null
  return <img className="cover-img" src={src} alt="" loading="lazy" style={pos ? { objectPosition: pos } : undefined} onError={() => setOk(false)} />
}
export function Cover({ hue = 240, label, className = '', img }) {
  return <div className={'cover-art ' + className} style={{ '--h': hue }} aria-hidden="true"><CoverImg src={img} /><span>{label}</span></div>
}

export function ProjectCard({ p }) {
  return (
    <Link className="card pcard" to={`/projects/${p.slug}/`} style={{ '--h': p.hue }}>
      <div className="pc-img"><CoverImg src={p.image || `/media/projects/${p.slug}.jpg`} pos={p.imagePos} /><span className="pc-glyph">{p.tag}</span></div>
      <div className="pc-top"><span className="pc-chip">{p.tag}</span><span className="pc-date">{p.date}</span></div>
      <div className="pc-body">
        <h3 className="pc-title">{p.title}</h3>
        <p className="pc-by">{p.client}</p>
        <div className="pc-more"><div className="pc-more-in">
          <p className="pc-sum">{p.summary}</p>
          <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        </div></div>
        <span className="pc-link">Read case study <Arrow width="16" height="16" /></span>
      </div>
    </Link>
  )
}

/* Big alternating service block with live demo (home + /services/). */
export function ServiceBlock({ s, i, heading = 'h3' }) {
  const Demo = demos[s.demo] || demos.web // services without a `demo` value fall back to the web mock-up
  const H = heading
  return (
    <article className={'plat-block reveal' + (i % 2 ? ' rev' : '')}>
      <div className="demo-side">
        <Demo />
        <p className="demo-cap"><span className="live-dot" />{s.caption || s.tags.slice(0, 3).join(" · ")}</p>
      </div>
      <div className="plat-text">
        <span className="ptag">{s.tag}</span>
        <H className="plat-h">{s.title}</H>
        <p className="phead">{s.head}</p>
        <p className="muted">{s.text}</p>
        <div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
        <ol className="steps">
          {s.steps.map((x, j) => <li key={x}><span className="n">{j + 1}</span>{x}</li>)}
        </ol>
        <ul className="feat-list">
          {s.detail.features.map((f, j) => <li key={f.title} style={{ '--i': j }}><Check />{f.title}</li>)}
        </ul>
        <Link className="more btn btn-primary" to={`/services/${s.slug}/`}>View service <Arrow /></Link>
      </div>
    </article>
  )
}

/* Every feature from every service, switchable by tabs. Used on all service pages. */
export function AllFeatures({ start = services[0].slug, title = 'Every feature, across every service' }) {
  const [tab, setTab] = useState(start)
  const s = services.find(x => x.slug === tab) || services[0]
  return (
    <section className="section all-feat">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">All capabilities</span>
          <h2>{title}</h2>
          <p className="muted">Mix and match. Most projects combine features from more than one service.</p>
        </div>
        <div className="filters af-tabs reveal" role="tablist" aria-label="Choose a service">
          {services.map(x => (
            <button key={x.slug} role="tab" aria-selected={tab === x.slug} className={tab === x.slug ? 'on' : ''} onClick={() => setTab(x.slug)}>{x.tag}</button>
          ))}
        </div>
        <div className="reveal af-wrap">
        <div className="af-grid" role="tabpanel" key={s.slug}>
          {s.detail.features.map((f, i) => (
            <div className="pin-card af-card" key={f.title} style={{ '--d': `${i * 90}ms` }}>
              <span className="pin-n">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{f.title}</h3><p>{f.text}</p></div>
            </div>
          ))}
        </div>
        </div>
        <div className="btn-row af-cta">
          <Link className="btn btn-primary" to={`/services/${s.slug}/`}>Explore {s.tag} <Arrow /></Link>
          <Link className="btn btn-ghost" to="/contact/">Ask about a feature</Link>
        </div>
      </div>
    </section>
  )
}

/* Number that counts up when it scrolls into view. */
/* Counts up to `value` once, when it scrolls into view.

   The number is written straight to the DOM node rather than through state. The
   old version called setState on every animation frame: 1400ms at 60fps is ~84
   React renders per counter, and the metrics row has four of them counting at
   the same moment, which is what made that section stutter as it came in.

   The final value is also what renders initially, so the correct number is in
   the markup for search engines and for anyone whose JS has not run yet. It is
   only reset to 0 at the instant the animation starts, which happens while the
   card is still faded out, so no one sees the swap. */
export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now(), dur = 1400
      const tick = now => {
        const p = Math.min(1, (now - start) / dur)
        el.textContent = Math.round(value * (1 - Math.pow(1 - p, 3))) + suffix
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })   // wait until the card is properly on screen, not 1px in

    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value, suffix])

  return <span ref={ref}>{value}{suffix}</span>
}

/* Horizontal snap carousel with arrows + dots. */
export function Carousel({ className = '', children, label, auto = true, interval = 4500 }) {
  const track = useRef(null)
  const [idx, setIdx] = useState(0)
  const hold = useRef(false)      // pointer is over it, or focus is inside
  const resumeAt = useRef(0)      // set after a manual move, so we back off for a while
  const count = Array.isArray(children) ? children.length : 1
  const step = () => {
    const card = track.current?.firstElementChild
    return card ? card.getBoundingClientRect().width + 24 : 300
  }

  // Any deliberate move stops the auto-advance for a bit. Without this the timer
  // would yank the track away a second after someone clicked an arrow.
  const touched = () => { resumeAt.current = Date.now() + 9000 }

  const go = dir => { touched(); track.current.scrollBy({ left: dir * step(), behavior: 'smooth' }) }
  const onScroll = () => setIdx(Math.round(track.current.scrollLeft / step()))

  useEffect(() => {
    if (!auto) return
    const el = track.current
    if (!el) return
    // Same guards as the background videos: no motion if the visitor asked for
    // none, and nothing extra over a metered connection.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (navigator.connection && navigator.connection.saveData) return

    let onScreen = false
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting }, { threshold: 0.35 })
    io.observe(el)

    const id = setInterval(() => {
      // Don't advance a carousel nobody is looking at, one being used, or one on
      // a hidden tab: otherwise it silently runs to the end in the background.
      if (!onScreen || hold.current || document.hidden || Date.now() < resumeAt.current) return
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step(), behavior: 'smooth' })
    }, interval)

    return () => { clearInterval(id); io.disconnect() }
  }, [auto, interval])

  const pause = () => { hold.current = true }
  const play = () => { hold.current = false }

  return (
    <div className={'carousel ' + className}
      onMouseEnter={pause} onMouseLeave={play}
      onFocusCapture={pause} onBlurCapture={play}
      onPointerDown={touched} onTouchStart={touched}>
      <div className="car-track" ref={track} onScroll={onScroll} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="car-ctrl">
        <button className="car-btn" aria-label="Previous" onClick={() => go(-1)}><Left /></button>
        <div className="car-dots">
          {Array.from({ length: count }).map((_, i) => (
            <button key={i} aria-label={`Go to slide ${i + 1}`} className={i === idx ? 'on' : ''}
              onClick={() => { touched(); track.current.scrollTo({ left: i * step(), behavior: 'smooth' }) }} />
          ))}
        </div>
        <button className="car-btn" aria-label="Next" onClick={() => go(1)}><Right /></button>
      </div>
    </div>
  )
}

/* Testimonials: two rows scrolling in opposite directions. */
/* Two crossed, angled ribbons scrolling in opposite directions. `a` = bright front tape, `b` = dark back tape. */
function RibbonTape({ items, cls }) {
  const row = [...items, ...items]
  return (
    <div className={'rb-tape ' + cls}>
      <div className="rb-track">
        {[0, 1].map(k => (
          <div className="rb-row" key={k} aria-hidden={k === 1}>
            {row.map((t, i) => <span key={i}>{t}<i /></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
export function Ribbons({ a, b, label }) {
  return (
    <div className="rb" role="region" aria-label={label}>
      <RibbonTape items={b} cls="b" />
      <RibbonTape items={a} cls="a" />
    </div>
  )
}

export function QuoteMarquee({ items }) {
  return (
    <div className="q-marquee">
      {[0, 1].map(row => (
        <div className={'q-track' + (row ? ' rev' : '')} key={row}>
          {[...items, ...items].map((t, i) => (
            <figure className="quote" key={i} aria-hidden={i >= items.length}>
              <div className="stars">★★★★★</div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption><span className="q-av">{t.name[0]}</span><span><b>{t.name}</b><small>{t.role}</small></span></figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  )
}

/* "More X" related cards row. */
export function Related({ title, items, base }) {
  if (!items.length) return null
  return (
    <section className="section-sm alt">
      <div className="wrap">
        <h2 className="others-h">{title}</h2>
        <div className="grid grid-3">
          {items.map(x => (
            <Link className="card mini reveal" key={x.slug} to={`${base}${x.slug}/`}>
              <Cover hue={x.hue} label={x.tag || x.type || ''} className="sm" img={`/media${base}${x.slug}.jpg`} />
              <h3>{x.title}</h3>
              <p>{x.summary}</p>
              <span className="more">Read more <Arrow width="16" height="16" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Card for one service (icon, NEW badge, summary, tags). */
export function ServiceCard({ s }) {
  return (
    <Link className="card svc-card" to={`/services/${s.slug}/`}>
      <div className="svc-top">
        <span className="icon-badge"><ServiceIcon name={s.icon} /></span>
        {s.isNew && <span className="new-badge">NEW</span>}
      </div>
      <h3>{s.title}</h3>
      <p>{s.head}</p>
      <div className="tags">{s.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
      <span className="more">View details <Arrow width="16" height="16" /></span>
    </Link>
  )
}

/* All services, split into Academic and Tech groups. */
export function ServiceGroups() {
  return groups.map(g => (
    <div className="svc-group" key={g.key}>
      <div className="svc-group-head reveal">
        <h3>{g.label}</h3>
        <p className="muted">{g.text}</p>
      </div>
      <div className="grid grid-3 svc-grid">
        {services.filter(s => s.group === g.key).map(s => <ServiceCard s={s} key={s.slug} />)}
      </div>
    </div>
  ))
}

/* WhatsApp link with a pre-filled message (falls back to email). */
export const waLink = (msg = `Hi ${company.name}, I would like to know more about your services.`) =>
  company.whatsapp
    ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`
    : `mailto:${company.email}?body=${encodeURIComponent(msg)}`

/* Workflow steps strip (used by the flagship spotlight and project pages). */
export function Pipeline({ steps }) {
  return (
    <ol className="pipeline">
      {steps.map((s, i) => <li key={s} style={{ '--i': i }}><span className="pl-n">{i + 1}</span>{s}</li>)}
    </ol>
  )
}

/* Home page spotlight for the project marked `flagship: true` in content/projects.js. */
export function Flagship({ p }) {
  const rows = [['K. Perera', '07:00', '19:00', 98], ['S. Fernando', '07:05', '19:00', 94], ['M. Rajan', '19:00', '07:00', 71], ['A. Silva', '07:00', '19:10', 96]]
  return (
    <section className="section flagship" id="flagship">
      <div className="wrap fs-panel reveal">
        <div className="fs-text">
          <span className="eyebrow pill">{p.product ? 'Our product' : 'Flagship project'}</span>
          <h2>{p.title}</h2>
          {p.tagline && <p className="fs-tagline">{p.tagline}</p>}
          <p className="muted">{p.summary}</p>
          <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="btn-row">
            <Link className="btn btn-primary" to={`/projects/${p.slug}/`}>{p.product ? `See how ${p.title} works` : 'Read the case study'} <Arrow /></Link>
            {p.product
              ? <a className="btn btn-ghost" href={waLink(`Hi ${company.name}, I would like a demo of ${p.title}.`)} target="_blank" rel="noopener noreferrer">Book a free demo</a>
              : <Link className="btn btn-ghost" to="/contact/">Build something similar</Link>}
          </div>
        </div>
        <div className="fs-visual" aria-hidden="true">
          <div className="fs-sheet">
            {p.product && <div className="fs-src"><span>WhatsApp</span><span>Email</span><span>Upload</span></div>}
            <div className="fs-sheet-h">Attendance Register · LO 05</div>
            {[0, 1, 2, 3, 4, 5].map(i => <i key={i} style={{ '--w': `${60 + ((i * 23) % 35)}%` }} />)}
            <span className="fs-scan" />
          </div>
          <div className="fs-arrow"><span>AI</span></div>
          <div className="fs-table">
            <div className="fs-th"><span>Guard</span><span>In</span><span>Out</span><span>Conf.</span></div>
            {rows.map(([n, a, b, c], i) => (
              <div className={'fs-tr' + (c < 80 ? ' low' : '')} key={n} style={{ '--i': i }}>
                <span>{n}</span><span>{a}</span><span>{b}</span><span className="fs-c">{c}%</span>
              </div>
            ))}
            <div className="fs-ok"><Check width="14" height="14" /> {p.product ? 'Approved · sent to payroll' : 'Reviewed & approved'}</div>
          </div>
        </div>
        {p.pipeline && <div className="fs-pipe"><Pipeline steps={p.pipeline} /></div>}
      </div>
    </section>
  )
}
