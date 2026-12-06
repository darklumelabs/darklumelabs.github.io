import { posts, research, events } from '../content/insights'
import { companyUpdates, industryUpdates, sorted as allUpdates } from '../content/updates'
import { Link } from '../router'
import { Arrow, Ext } from '../components/Icons'
import { PageHero, CtaBox, Prose, Related, Cover, fmtDate } from '../components/ui'
import NotFound from './NotFound'

/* ---------------- Updates band ---------------- */

const DAY = 86400000

// Whole days between an ISO date and today. Negative dates (typos) read as 0.
const ageInDays = iso => Math.max(0, Math.floor((Date.now() - new Date(iso + 'T00:00:00').getTime()) / DAY))

// Short, human age. Anything past ~6 weeks shows the real date instead, because
// "97 days ago" just advertises that nobody has touched the page.
function age(iso) {
  const d = ageInDays(iso)
  if (d === 0) return 'Today'
  if (d === 1) return 'Yesterday'
  if (d < 7) return `${d} days ago`
  if (d < 45) return `${Math.floor(d / 7)} week${d < 14 ? '' : 's'} ago`
  return fmtDate(iso)
}

// The feed is only worth flagging as current if something in it is recent.
const isFresh = list => list.length > 0 && ageInDays(list[0].date) <= 45

function UpdateRow({ u }) {
  const body = (
    <>
      <span className="up-when">{age(u.date)}</span>
      <span className="up-main">
        <span className="up-title">
          {u.title}
          {u.url && <Ext className="up-ext" />}
        </span>
        <span className="up-text">{u.text}</span>
        {u.source && <span className="up-src">{u.source}</span>}
      </span>
    </>
  )
  if (u.url) {
    return <a className="up-row" href={u.url} target="_blank" rel="noopener noreferrer">{body}</a>
  }
  if (u.to) return <Link className="up-row" to={u.to}>{body}</Link>
  return <div className="up-row">{body}</div>
}

function UpdateStream({ title, note, list }) {
  if (!list.length) return null
  return (
    <div className="up-col">
      <div className="up-head">
        <h3>{title}</h3>
        {isFresh(list) && <span className="up-dot" aria-label="Updated recently" />}
      </div>
      <p className="up-note">{note}</p>
      <div className="up-list">{list.slice(0, 6).map(u => <UpdateRow key={u.date + u.title} u={u} />)}</div>
    </div>
  )
}

function Updates() {
  if (!allUpdates.length) return null
  return (
    <section className="section updates-sec">
      <div className="wrap">
        <div className="up-grid">
          <UpdateStream title="From Darklume Labs" note="What we have shipped and what is new in our services." list={companyUpdates} />
          <UpdateStream title="From the industry" note="Things worth knowing from the wider tech world. Every item links to the original announcement." list={industryUpdates} />
        </div>
      </div>
    </section>
  )
}

/* ---------------- Blog ---------------- */
export function BlogPage() {
  const [lead, ...rest] = posts
  return (
    <>
      <PageHero eyebrow="Insights" title="Blog" lead="Ideas, guides and lessons learned from building software for real businesses."
        crumbs={[{ label: 'Blog' }]} hue={240} video={{ src: '/media/bg-ink-2.mp4', poster: '/media/bg-ink-2.jpg' }} />
      <Updates />
      <section className="section">
        <div className="wrap">
          {lead && (
            <Link className="lead-post card reveal" to={`/blog/${lead.slug}/`}>
              <Cover hue={lead.hue} label="Featured" className="lp-img" img={`/media/blog/${lead.slug}.jpg`} />
              <div className="lp-body">
                <span className="meta">{fmtDate(lead.date)} · {lead.read}</span>
                <h2 className="lp-title">{lead.title}</h2>
                <p className="sum">{lead.summary}</p>
                <span className="by">By {lead.author}</span>
                <span className="more">Read article <Arrow width="16" height="16" /></span>
              </div>
            </Link>
          )}
          {rest.length > 0 && (
            <div className="grid grid-3 post-grid">
              {rest.map(p => (
                <Link className="card mini reveal" key={p.slug} to={`/blog/${p.slug}/`}>
                  <Cover hue={p.hue} label="" className="sm" img={`/media/blog/${p.slug}.jpg`} />
                  <span className="meta">{fmtDate(p.date)} · {p.read}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="more">Read article <Arrow width="16" height="16" /></span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBox title="Have a project in mind?" />
    </>
  )
}

export function BlogPost({ slug }) {
  const p = posts.find(x => x.slug === slug)
  if (!p) return <NotFound />
  return (
    <>
      <PageHero eyebrow={`${fmtDate(p.date)} · ${p.read}`} title={p.title} lead={p.summary} hue={p.hue}
        crumbs={[{ label: 'Blog', to: '/blog/' }, { label: p.title }]} />
      <section className="section">
        <div className="wrap narrow">
          <Cover hue={p.hue} label="" className="article-cover" img={`/media/blog/${p.slug}.jpg`} />
          <p className="byline">By <b>{p.author}</b></p>
          <Prose sections={p.sections} />
        </div>
      </section>
      <Related title="More articles" items={posts.filter(x => x.slug !== slug).slice(0, 3)} base="/blog/" />
      <CtaBox title="Have a project in mind?" />
    </>
  )
}

/* ---------------- Research ---------------- */
export function ResearchPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Research" lead="Technical write-ups from the lab: how we test, design and build reliable software and AI."
        crumbs={[{ label: 'Research' }]} hue={270} video={{ src: '/media/bg-ink-2.mp4', poster: '/media/bg-ink-2.jpg' }} />
      <section className="section">
        <div className="wrap">
          <div className="rows">
            {research.map((r, i) => (
              <Link className="row-item reveal" key={r.slug} to={`/research/${r.slug}/`}>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <div className="body">
                  <span className="meta">{fmtDate(r.date)}</span>
                  <h2 className="h3">{r.title}</h2>
                  <p className="sum">{r.summary}</p>
                  <div className="tags">{r.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
                <Cover hue={r.hue} label="Paper" className="thumb" img={`/media/research/${r.slug}.jpg`} />
                <span className="go"><span className="lbl">Read</span><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBox title="Interested in working together on research?" />
    </>
  )
}

export function ResearchPaper({ slug }) {
  const r = research.find(x => x.slug === slug)
  if (!r) return <NotFound />
  return (
    <>
      <PageHero eyebrow={`Research · ${fmtDate(r.date)}`} title={r.title} lead={r.summary} hue={r.hue}
        crumbs={[{ label: 'Research', to: '/research/' }, { label: r.title }]} />
      <section className="section">
        <div className="wrap narrow">
          <Cover hue={r.hue} label="" className="article-cover" img={`/media/research/${r.slug}.jpg`} />
          <div className="tags">{r.tags.map(t => <span key={t}>{t}</span>)}</div>
          <Prose sections={[
            { h: 'Abstract', p: [r.abstract] },
            { h: 'Key findings', list: r.findings },
            ...r.sections,
          ]} />
        </div>
      </section>
      <Related title="More research" items={research.filter(x => x.slug !== slug)} base="/research/" />
      <CtaBox title="Interested in working together on research?" />
    </>
  )
}

/* ---------------- Events ---------------- */
function DateTile({ date }) {
  const d = new Date(date + 'T00:00:00')
  return (
    <span className="today-page" aria-hidden="true">
      <span className="tp-mon">{d.toLocaleDateString('en-GB', { month: 'short' })}</span>
      <span className="tp-day">{d.getDate()}</span>
      <span className="tp-wd">{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
    </span>
  )
}

function EventCard({ e, past }) {
  return (
    <Link className={'card ev reveal' + (past ? ' past-ev' : '')} to={`/events/${e.slug}/`}>
      <div className="ev-visual">
        <Cover hue={e.hue} label="" className="sm" />
        <span className="date on-pic">{fmtDate(e.date)}</span>
      </div>
      <span className="type">{e.type}</span>
      <h3>{e.title}</h3>
      <span className="where">{e.where}</span>
      <p>{e.summary}</p>
      <span className="more">Read more <Arrow width="16" height="16" /></span>
    </Link>
  )
}

export function EventsPage() {
  const today = new Date().toISOString().slice(0, 10)
  return (
    <>
      <PageHero eyebrow="Insights" title="Events" lead="Talks, workshops and demos where you can meet the Darklume Labs team."
        crumbs={[{ label: 'Events' }]} hue={200} video={{ src: '/media/bg-ink-2.mp4', poster: '/media/bg-ink-2.jpg' }} />
      <section className="section">
        <div className="wrap">
          <div className="ev-head">
            <h2 className="sec-h">Upcoming events</h2>
            <DateTile date={today} />
          </div>
          {events.upcoming.length
            ? <div className="grid grid-3">{events.upcoming.map(e => <EventCard e={e} key={e.slug} />)}</div>
            : <p className="muted empty">No upcoming events right now. Follow us on social media to hear about the next one.</p>}
          {events.past.length > 0 && <>
            <h2 className="sec-h past-h">Past events</h2>
            <div className="grid grid-3">{events.past.map(e => <EventCard e={e} past key={e.slug} />)}</div>
          </>}
        </div>
      </section>
      <CtaBox title="Want us at your event?" />
    </>
  )
}

export function EventDetail({ slug }) {
  const all = [...events.upcoming, ...events.past]
  const e = all.find(x => x.slug === slug)
  if (!e) return <NotFound />
  return (
    <>
      <PageHero eyebrow={`${e.type} · ${fmtDate(e.date)}`} title={e.title} lead={e.summary} hue={e.hue}
        crumbs={[{ label: 'Events', to: '/events/' }, { label: e.title }]} />
      <section className="section">
        <div className="wrap narrow">
          <p className="byline">{e.where}</p>
          <Prose sections={e.sections} />
        </div>
      </section>
      <Related title="More events" items={all.filter(x => x.slug !== slug).slice(0, 3)} base="/events/" />
      <CtaBox title="Want us at your event?" />
    </>
  )
}
