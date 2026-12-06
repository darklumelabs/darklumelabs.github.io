import { useEffect } from 'react'
import {
  company, hero, clients, about, impact, tryLines, industries,
  metrics, vision, testimonials, faqs,
} from '../data'
import { projects } from '../content/projects'
import { Link } from '../router'
import Section from '../components/Section'
import BgVideo from '../components/BgVideo'
import HeroRobot from '../components/HeroRobot'
import { Ico } from './LumeTrack'
import { lumetrack as lt } from '../content/lumetrack'
import { Arrow, Phone, Mail, Globe, Whatsapp, IndustryIcon, ServiceIcon } from '../components/Icons'
import { useTitle, tel, Counter, Carousel, ProjectCard, QuoteMarquee, Ribbons, CtaBox, ServiceGroups, waLink, Flagship } from '../components/ui'

const flagship = projects.find(p => p.flagship)

const tryHref = {
  phone: { href: `tel:${tel}`, num: company.phone, Ico: Phone },
  whatsapp: { href: waLink(), num: company.whatsapp ? company.phone : 'Chat with us', Ico: Whatsapp },
  email: { href: `mailto:${company.email}`, num: company.email, Ico: Mail },
  web: { href: '/contact/', num: 'Online form', Ico: Globe },
}

/* FAQ structured data so Google can show the questions as rich results. */
function useFaqSchema() {
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'faq-ld'
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
    document.head.appendChild(el)
    return () => el.remove()
  }, [])
}

export default function Home() {
  useTitle('')
  useFaqSchema()
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-panel">
          <div className="hero-bg"><BgVideo src="/Darklume.mp4" poster="/media/darklume.jpg" eager /></div>
          <div className="hero-shade" />
          <div className="hero-stars" aria-hidden="true" />
          <svg className="hero-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="hc-fill" d="M0,70 C240,30 480,28 760,52 C1040,76 1240,40 1440,22 L1440,120 L0,120 Z" />
            <path className="hc-line" d="M0,70 C240,30 480,28 760,52 C1040,76 1240,40 1440,22" />
          </svg>
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hero-eyebrow">{hero.eyebrow}</p>
              <h1>{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <div className="hero-paths">
                <Link className="hero-path" to="/lumetrack/">
                  <small>For businesses</small>
                  <b>LumeTrack attendance system</b>
                  <span>Face · Card · GPS · Paper &amp; more <Arrow width="15" height="15" /></span>
                </Link>
                <Link className="hero-path" to="/#services">
                  <small>For students</small>
                  <b>Assignments, projects &amp; FYPs</b>
                  <span>HR · Campus IT · Research &amp; more <Arrow width="15" height="15" /></span>
                </Link>
              </div>
              <a className="hero-wa" href={waLink()} target="_blank" rel="noopener noreferrer"><Whatsapp width="16" height="16" /> or chat with us on WhatsApp</a>
            </div>
            <div className="hero-holo" aria-hidden="true">
              <HeroRobot />
              <div className="glass-badge gb1"><span className="gb-dot" /><span><b>LumeTrack attendance</b><small>6 ways to check in</small></span></div>
              <div className="glass-badge gb2"><span className="gb-ico">✓</span><span><b>Assignments &amp; FYPs</b><small>Delivered on time</small></span></div>
            </div>
          </div>
        </div>

        <div className="clients">
          <Ribbons label="What we build and who we build for"
            a={['Web development', 'Mobile apps', 'AI solutions', 'IoT systems', 'Networking', 'DevOps & Cloud', 'LumeTrack', 'Campus projects']}
            b={['Schools', 'Shops', 'Hotels', 'Factories', 'Security companies', 'Startups', 'Built in Sri Lanka']} />
        </div>
      </section>

      {/* ===== LUMETRACK AT A GLANCE (short overview; full details live on /lumetrack/) ===== */}
      <section className="section glance-sec" id="attendance">
        <div className="glance-bg"><BgVideo src="/lumetrack.mp4" /></div>
        <div className="wrap glance">
          <div className="glance-text reveal">
            <span className="eyebrow">LumeTrack · our attendance system</span>
            <h2>One system. Six ways to check in.</h2>
            <p className="muted">Every site and team checks in the way that suits them. Every check-in lands in the same live dashboard and becomes verified, payroll-ready hours.</p>
            <ul className="glance-stats">
              {lt.stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
            </ul>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/lumetrack/">Explore LumeTrack <Arrow /></Link>
              <a className="btn btn-ghost" href={waLink('Hi Darklume Labs, I would like a free demo of LumeTrack.')} target="_blank" rel="noopener noreferrer"><Whatsapp width="18" height="18" /> Book a free demo</a>
            </div>
          </div>
          <div className="glance-grid">
            {lt.methods.map((m, i) => (
              <Link className="glance-tile reveal" key={m.key} to={`/lumetrack/?method=${i}#methods`} style={{ '--d': `${i * 70}ms` }}>
                <span className="glance-ic"><Ico name={m.key} size={22} /></span>
                <b>{m.tab}</b>
                <small>{m.text.split('.')[0]}.</small>
                <span className="glance-more">See how <Arrow width="14" height="14" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Section id="services" className="svc-sec" eyebrow="Academic & tech services" title="For Students and Businesses"
        lead="HR and handwriting assignments, campus IT projects, research and final year projects, plus AI, IoT, app, web, networking and DevOps. Professional, well-structured and built around your deadline.">
        <div className="svc-groups">
          <ServiceGroups />
        </div>
      </Section>

      {/* WORK */}
      <Section id="work" className="alt" eyebrow="Our work" title="Proven Expertise: Our Work In Action"
        lead="LumeTrack, the attendance platform we designed, built and run, shown module by module." headClass="split"
        aside={<Link className="btn btn-ghost" to="/projects/">All projects <Arrow /></Link>}>
        <Carousel className="proj-car" label="Projects">
          {projects.map(p => <ProjectCard p={p} key={p.slug} />)}
        </Carousel>
      </Section>

      {/* ABOUT */}
      <section className="section about-sec" id="about">
        <div className="wrap about-panel reveal">
          <div className="about-grid">
            <div className="who">
              <span className="eyebrow pill">Who we are</span>
              <h2>{about.title}</h2>
              <BgVideo src="/app-web.mp4" poster="/media/app-web.jpg" className="about-video about-video-right" />
            </div>
            <div>
              <p className="muted">{about.text}</p>
              <Link className="btn btn-ghost" to="/about/">Learn More <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP PROJECT (any project marked flagship: true) */}
      {flagship && <Flagship p={flagship} />}

      {/* TALK TO US */}
      <section className="section try">
        <div className="wrap try-panel reveal">
          <div className="try-head">
            <span className="try-eyebrow"><span className="live-dot" />Talk to us now</span>
            <h2>Don’t Take Our Word For It. Talk To Us.</h2>
            <p className="try-lead">Pick the way that suits you best. The first conversation is always free.</p>
          </div>
          <div className="try-grid">
            {tryLines.map(l => {
              const { href, num, Ico } = tryHref[l.kind]
              return (
                <Link className={'try-card k-' + l.kind} key={l.kind} to={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="try-ico"><Ico /><span className="pulse" /></span>
                  <span className="try-txt">
                    <span className="try-name">{l.name}</span>
                    <span className="try-num">{num}</span>
                    <small>{l.note}</small>
                  </span>
                  <span className="try-arr"><Arrow /></span>
                </Link>
              )
            })}
          </div>
          <p className="try-note">Replies within one business day · {company.hours}</p>
        </div>
      </section>

      {/* INDUSTRIES */}
      <Section id="industries" eyebrow="Industries" title="Built for Students and Businesses"
        lead="From university assignments and final year projects to AI, apps and IoT for your business.">
        <Carousel label="Industries">
          {industries.map((x, i) => (
            <div className="card ind" key={x.title}>
              <span className="icon-badge"><ServiceIcon name={['pen', 'code', 'book', 'cap', 'spark', 'devices', 'chip', 'people'][i % 8]} /></span>
              <span className="aud">{x.aud}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <Link className="more" to="/contact/">Talk to us <Arrow width="16" height="16" /></Link>
            </div>
          ))}
        </Carousel>
      </Section>

      {/* METRICS */}
      <section className="section metrics">
        <div className="wrap nums">
          <div className="nums-head reveal">
            <h2>Judge us on the work, not the pitch</h2>
            <p className="muted">The work is published: case studies you can read end to end, the research behind them, and a product of our own out in the field. Look through it before you commit to anything.</p>
          </div>
          <div className="nums-grid">
            {metrics.map((m, i) => (
              /* Each card reveals on its own short delay. Revealing the whole wrap at
                 once made all four numbers start counting in the same frame. */
              <div className="num reveal" key={m.label} style={{ '--h': m.hue, '--d': `${i * 90}ms` }}>
                <span className="num-ic"><ServiceIcon name={m.icon} size={26} /></span>
                <strong>{m.text || <Counter value={m.value} />}</strong>
                <span>{m.label}</span>
                {m.note && <small>{m.note}</small>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="section vision" id="vision">
        <div className="wrap vision-grid">
          <div className="vision-imgs reveal" aria-hidden="true">
            <figure className="v-art a1">
              <img src="/media/app-web.jpg" alt="" loading="lazy" decoding="async" />
              <figcaption>Software we build</figcaption>
            </figure>
            <figure className="v-art a2">
              <img src="/media/projects/lumetrack-face-terminal.jpg" alt="" loading="lazy" decoding="async" />
              <figcaption>LumeTrack, our own product</figcaption>
            </figure>
          </div>
          <div className="reveal">
            <span className="eyebrow">{vision.eyebrow}</span>
            <h2>{vision.title}</h2>
            <p className="muted">{vision.text}</p>
            <ul className="check-list">
              {vision.points.map(p => <li key={p.b}><b>{p.b}</b> {p.t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section id="why" eyebrow="Why Darklume Labs" title="What you can count on"
        lead="The same four commitments on every job, whether it is one assignment or a system your business runs on.">
        <div className="impact-grid">
          {impact.whyUs.map((w, i) => (
            <div className="impact-card why reveal" style={{ '--d': `${i * 80}ms` }} key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="wrap faq-grid">
          <div className="section-head reveal">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently asked questions</h2>
            <p className="muted">Quick answers about our services and how we work.</p>
          </div>
          <div className="faqs reveal">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBox />
    </>
  )
}
