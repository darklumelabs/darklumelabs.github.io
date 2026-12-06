import { useEffect, useRef, useState } from 'react'
import { aboutPage, team, jobs } from '../content/company'
import { clients, testimonials, company } from '../data'
import { Link } from '../router'
import { Arrow, Mark } from '../components/Icons'
import { PageHero, CtaBox, Prose, QuoteMarquee } from '../components/ui'
import BgVideo from '../components/BgVideo'

const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('')

/* The company pitch. Plays itself ONCE, muted, when it first scrolls into view, then
   stops and leaves the controls. It cannot autoplay with sound: every browser blocks
   unmuted autoplay, and a voice starting unannounced while someone reads is hostile.
   The button turns sound on and replays from the start. */
function PitchVideo() {
  const ref = useRef(null)
  const done = useRef(false)
  const [loud, setLoud] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    // Same guards the background videos use.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (navigator.connection && navigator.connection.saveData) return

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done.current) return
      done.current = true          // once only, even if it scrolls away and back
      v.play().catch(() => {})     // a blocked play just leaves the poster up
      io.disconnect()
    }, { threshold: 0.5 })

    io.observe(v)
    return () => io.disconnect()
  }, [])

  // The native control bar has its own mute button. Without this, using it would leave
  // our label saying the opposite of what the video is doing.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const sync = () => setLoud(!v.muted)
    v.addEventListener('volumechange', sync)
    return () => v.removeEventListener('volumechange', sync)
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    v.muted = loud
    setLoud(!loud)
    if (!loud) v.currentTime = 0   // turning sound on restarts, so nothing is missed
    v.play().catch(() => {})
  }

  return (
    <figure className="pitch reveal">
      <video ref={ref} src="/media/concept.mp4" poster="/media/concept.jpg"
        muted={!loud} controls playsInline preload="metadata" />
      <button type="button" className="pitch-snd" aria-pressed={loud} onClick={toggle}>
        {loud ? 'Sound on' : 'Sound off'}
      </button>
      <figcaption>Plays once without sound. Press for audio.</figcaption>
    </figure>
  )
}

// Template entries ("Your Name", "Team Member", ...) are never shown on the live site.
const isPlaceholder = t => /^(your name|co-founder name|team member)$/i.test(t.name.trim()) || /^short bio/i.test(t.bio || '')

function TeamGrid() {
  const real = team.filter(t => !isPlaceholder(t))
  const leads = real.filter(t => t.lead)
  const rest = real.filter(t => !t.lead)
  if (!real.length) return (
    <div className="team-empty card reveal">
      <h3>A small, senior team</h3>
      <p className="muted">You work directly with the engineers and designers who build your project, with no hand-offs and no middle layers. Message us and you will be talking to the team from the first reply.</p>
    </div>
  )
  const Card = ({ t, i }) => (
    <div className="tcard reveal" style={{ '--d': `${i * 70}ms`, '--h': 230 + i * 18 }}>
      <div className="tphoto"><span>{initials(t.name)}</span></div>
      <div className="tinfo"><h3 className="tname">{t.name}</h3><span className="trole">{t.role}</span>{t.bio && <p>{t.bio}</p>}</div>
    </div>
  )
  return (
    <>
      {leads.length > 0 && (
        <div className="team-block">
          <span className="team-label">Founders</span>
          <div className="team-grid lead">{leads.map((t, i) => <Card t={t} i={i} key={i} />)}</div>
        </div>
      )}
      {rest.length > 0 && (
        <div className="team-block">
          <span className="team-label">Team</span>
          <div className="team-grid rest">{rest.map((t, i) => <Card t={t} i={i + leads.length} key={i} />)}</div>
        </div>
      )}
    </>
  )
}

export function AboutPage() {
  const a = aboutPage
  return (
    <>
      <PageHero eyebrow="Company" title="About Darklume Labs" lead={a.lead} crumbs={[{ label: 'About' }]} hue={265} video={{ src: '/media/bg-ink.mp4', poster: '/media/bg-ink.jpg' }} />

      {/* Brand banner. Shown as itself, never behind text: the logo and tagline are
          burned into the frame, so anything overlaid would collide with them. */}
      <section className="section-sm brand-band">
        <div className="wrap">
          <BgVideo className="brand-strip" src="/media/brand-banner.mp4" poster="/media/brand-banner.jpg" fade={0.8} />
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap commit reveal">
          <div>
            <h2>{a.commitTitle}</h2>
            <p className="muted">{a.commit}</p>
            <div className="trusted">
              <small>Technologies we trust</small>
              <div className="tags">{clients.map(c => <span key={c}>{c}</span>)}</div>
            </div>
          </div>
          <div className="commit-img" aria-hidden="true"><Mark size={160} /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow"><Prose sections={a.story} /></div>
      </section>

      <section className="section-sm pitch-sec">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">In ten seconds</span>
            <h2>How we explain our work</h2>
          </div>
          <PitchVideo />
        </div>
      </section>

      <section className="section-sm alt">
        <div className="wrap grid grid-2">
          <div className="card vm reveal"><span className="eyebrow">Vision</span><h3>{a.vision}</h3></div>
          <div className="card vm reveal"><span className="eyebrow">Mission</span><h3>{a.mission}</h3></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal"><span className="eyebrow">Values</span><h2>What we stand for</h2></div>
          <div className="grid grid-4">
            {a.values.map((v, i) => (
              <div className="value card reveal" key={v.title} style={{ '--d': `${i * 80}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head split reveal">
            <div><span className="eyebrow">Our people</span><h2>The minds behind Darklume Labs</h2></div>
            <Link className="btn btn-ghost" to="/team/#careers">Meet the team &amp; careers <Arrow /></Link>
          </div>
          <TeamGrid />
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap stats-row">
          {a.stats.map(s => <div className="impact-card reveal" key={s.label}><strong>{s.value}</strong><p>{s.label}</p></div>)}
        </div>
      </section>


      <CtaBox title="Start your next project with Darklume Labs" />
    </>
  )
}

export function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Company" title="Meet the team" lead="A small, senior team of engineers and designers who care about doing things properly."
        crumbs={[{ label: 'Team' }]} hue={290} video={{ src: '/media/bg-ink.mp4', poster: '/media/bg-ink.jpg' }} />
      <section className="section"><div className="wrap"><TeamGrid /></div></section>

      <section className="section alt" id="careers">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Careers</span>
            <h2>Join our team</h2>
            <p className="muted">We are always happy to hear from curious, kind people who love building things.</p>
          </div>
          {jobs.length ? (
            <div className="grid grid-3">
              {jobs.map(j => (
                <div className="card job reveal" key={j.title}>
                  <div className="tags"><span>{j.type}</span><span>{j.where}</span></div>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                  <a className="more" href={`mailto:${company.email}?subject=${encodeURIComponent('Application: ' + j.title)}`}>Apply by email <Arrow width="16" height="16" /></a>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No open roles right now. Send your CV to <a href={`mailto:${company.email}`}>{company.email}</a> and we will keep it on file.</p>
          )}
        </div>
      </section>

      <CtaBox />
    </>
  )
}
