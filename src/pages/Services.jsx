import { services } from '../data'
import { Link } from '../router'
import { Arrow, Check, Whatsapp } from '../components/Icons'
import { PageHero, CtaBox, Prose, ServiceBlock, AllFeatures, ServiceGroups, ServiceCard, waLink } from '../components/ui'
import { company } from '../data'
import NotFound from './NotFound'

// Services shown as large animated blocks on /services/.
const FEATURED = ['campus-it-projects', 'app-web-development', 'ai-solutions']

export function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Our Specialities"
        lead="Eleven services, one team. Academic work and real-world tech, professional, well-structured and always delivered on time."
        crumbs={[{ label: 'Services' }]} hue={250} video={{ src: '/media/bg-ink.mp4', poster: '/media/bg-ink.jpg' }} />
      <section className="section svc-sec">
        <div className="wrap svc-groups">
          <ServiceGroups />
        </div>
      </section>
      <section className="section plat-sec alt">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">See it in action</span>
            <h2>Featured builds</h2>
            <p className="muted">A closer look at the kind of systems we deliver.</p>
          </div>
          <div className="plat-list">
            {FEATURED.map((slug, i) => <ServiceBlock s={services.find(s => s.slug === slug)} i={i} key={slug} />)}
          </div>
        </div>
      </section>
      <AllFeatures />
      <CtaBox title="Need something custom?" text="Not every project fits a box. Tell us what you need and we will suggest the simplest way to build it."
        secondary={{ label: 'See our projects', to: '/projects/' }} />
    </>
  )
}

export function ServiceDetail({ slug }) {
  const s = services.find(x => x.slug === slug)
  if (!s) return <NotFound />
  const d = s.detail
  const others = services.filter(x => x.slug !== slug && x.group === s.group).slice(0, 5)
  const wa = company.whatsapp ? waLink(`Hi ${company.name}, I am interested in ${s.title}.`) : null

  return (
    <>
      <PageHero eyebrow={s.tag} title={s.title} lead={d.lead} demo={s.demo} video={s.video} image={s.image} tall
        crumbs={[{ label: 'Services', to: '/services/' }, { label: s.tag }]}>
        <div className="btn-row hero-actions">
          <Link className="btn btn-primary" to="/contact/">Get a free quote <Arrow /></Link>
          {wa
            ? <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><Whatsapp width="18" height="18" /> Chat on WhatsApp</a>
            : <Link className="btn btn-ghost" to="#how">How it works</Link>}
        </div>
        <div className="chips">{d.chips.map(c => <span key={c}>{c}</span>)}</div>
      </PageHero>

      <section className="section-sm intro-sec">
        <div className="wrap">
          {/* Services that carry an `art` cut-out set the intro beside it. Everything
              else keeps the plain full-width paragraph. The image is decorative, so it
              is alt="" and hidden from screen readers. */}
          {s.art ? (
            <div className="intro-art-grid">
              <p className="intro-text reveal">{d.intro}</p>
              <figure className="intro-art reveal" aria-hidden="true">
                <img src={s.art.src} alt="" width={s.art.w} height={s.art.h} loading="lazy" decoding="async" />
              </figure>
            </div>
          ) : (
            <p className="intro-text reveal">{d.intro}</p>
          )}
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps</h2>
          </div>
          <ol className="step-cards">
            {d.how.map((h, i) => (
              <li className="card step reveal" key={h.title} style={{ '--d': `${i * 90}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pin">
        <div className="wrap pin-grid">
          <div className="pin-text">
            <span className="eyebrow">Capabilities</span>
            <h2>What's included</h2>
            <p className="muted">Everything is tailored to your brief. Here is what this service covers.</p>
            <Link className="btn btn-ghost" to="/contact/">Ask about this service <Arrow /></Link>
          </div>
          <div className="pin-cards">
            {d.features.map((f, i) => (
              <div className="pin-card reveal" key={f.title}>
                <span className="pin-n">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{f.title}</h3><p>{f.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AllFeatures start={s.slug} title="Every feature, across all our services" />

      <section className="section alt">
        <div className="wrap">
          <div className="section-head reveal"><span className="eyebrow">Deliverables</span><h2>What you get</h2></div>
          <ul className="gets">
            {d.gets.map((g, i) => <li className="reveal" key={g} style={{ '--d': `${i * 60}ms` }}><Check />{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <Prose sections={d.sections}>
            <div className="cta-callout">
              <h3>Ready to get started?</h3>
              <p>Message us on WhatsApp or send your brief. We reply quickly with a free quote.</p>
              <div className="btn-row">
                <a className="btn btn-primary" href={waLink(`Hi ${company.name}, I am interested in ${s.title}.`)} target="_blank" rel="noopener noreferrer"><Whatsapp width="18" height="18" /> Chat on WhatsApp</a>
                <Link className="btn btn-ghost" to="/contact/">Send your brief</Link>
              </div>
            </div>
          </Prose>
        </div>
      </section>

      <section className="section-sm alt">
        <div className="wrap">
          <h2 className="others-h">Explore other services</h2>
          <div className="grid grid-3">
            {others.map(o => <ServiceCard s={o} key={o.slug} />)}
            <Link className="card mini reveal" to="/contact/">
              <span className="ptag">Custom</span>
              <h3>Something else?</h3>
              <p>Do not see your module or project here? Message us and we will tell you how we can help.</p>
              <span className="more">Talk to us <Arrow width="16" height="16" /></span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBox />
    </>
  )
}
