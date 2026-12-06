import { useState } from 'react'
import { projects } from '../content/projects'
import { lumetrack } from '../content/lumetrack'
import { Link } from '../router'
import { Arrow, Whatsapp } from '../components/Icons'
import { PageHero, CtaBox, ProjectCard, Prose, Related, Cover, Pipeline, waLink } from '../components/ui'
import NotFound from './NotFound'

export function ProjectsPage() {
  const cats = ['All', ...new Set(projects.map(p => p.tag))]
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? projects : projects.filter(p => p.tag === cat)
  return (
    <>
      <PageHero eyebrow="Our work" title="Our work in action"
        lead="LumeTrack, our own attendance platform, shown module by module, alongside example projects from both sides of what we do: HR and business assignments, campus networking, final year projects and research, plus the web, mobile and AI work we build for businesses."
        crumbs={[{ label: 'Projects' }]} hue={210}
        /* Not a LumeTrack clip: this page now covers academic and client work too, so the
           header must not read as one product. Built from media/Animation.mp4 with the
           Veo watermark cropped out of the bottom-right corner. */
        video={{ src: '/media/projects-hero.mp4', poster: '/media/projects-hero.jpg' }} />
      <section className="section">
        <div className="wrap">
          <div className="filters" role="tablist" aria-label="Filter projects">
            {cats.map(c => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="grid grid-3 projects-grid">
            {list.map(p => <ProjectCard p={p} key={p.slug} />)}
          </div>
        </div>
      </section>
      <CtaBox title="Have a project in mind?" />
    </>
  )
}

export function ProjectDetail({ slug }) {
  const p = projects.find(x => x.slug === slug)
  if (!p) return <NotFound />
  const more = projects.filter(x => x.slug !== slug).slice(0, 3)
  const steps = p.stepsKey === 'paper' ? lumetrack.steps : p.stepsKey ? (lumetrack.flows[p.stepsKey] || []) : []
  return (
    <>
      <PageHero eyebrow={p.eyebrowPrefix ? `${p.eyebrowPrefix} · ${p.tag}` : p.product ? `Our product · ${p.tagline}` : `${p.tag} · ${p.date}`} title={p.title} lead={p.summary} hue={p.hue} video={p.video}
        crumbs={[{ label: 'Projects', to: '/projects/' }, { label: p.title }]}>
        {p.eyebrowPrefix && (
          <div className="btn-row hero-actions">
            <a className="btn btn-primary" href={waLink(`Hi Darklume Labs, I would like a free demo of LumeTrack (${p.title}).`)} target="_blank" rel="noopener noreferrer"><Whatsapp width="18" height="18" /> Book a free demo</a>
            <Link className="btn btn-ghost" to={p.method != null ? `/lumetrack/?method=${p.method}#methods` : '/lumetrack/'}>See it in LumeTrack <Arrow /></Link>
          </div>
        )}
      </PageHero>

      {p.overview && (
        <section className="section-sm overview-sec">
          <div className="wrap">
            <span className="eyebrow">At a glance</span>
            <figure className="overview-fig reveal"><img src={p.overview.src} alt={p.overview.alt} loading="lazy" /></figure>
          </div>
        </section>
      )}

      {!p.product && !p.video && !p.overview && (
        <section className="section-sm case-cover-sec">
          <div className="wrap"><Cover hue={p.hue} label="" className="article-cover wide" img={p.image || `/media/projects/${p.slug}.jpg`} /></div>
        </section>
      )}

      {p.pipeline && (
        <section className="section-sm pipe-sec">
          <div className="wrap reveal">
            <span className="eyebrow">How it works</span>
            <Pipeline steps={p.pipeline} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap case">
          <Prose sections={[
            { h: 'The challenge', p: [p.challenge] },
            { h: 'The solution', p: [p.solution] },
            { h: 'The result', p: [p.result] },
          ]} />
          <aside className="case-aside card">
            <div><small>{p.clientLabel || (p.product ? 'Product' : 'Client')}</small><b>{p.client}</b></div>
            <div><small>Year</small><b>{p.date}</b></div>
            <div><small>Services</small><ul>{p.services.map(s => <li key={s}>{s}</li>)}</ul></div>
            <div><small>Technology</small><div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div></div>
          </aside>
        </div>
      </section>

      {p.features?.length > 0 && (
        <section className="section alt">
          <div className="wrap">
            <div className="section-head reveal"><span className="eyebrow">Key features</span><h2>What we built into it</h2></div>
            <div className="reveal af-wrap"><div className="af-grid">
              {p.features.map((f, i) => (
                <div className="pin-card af-card" key={f.title} style={{ '--d': `${i * 90}ms` }}>
                  <span className="pin-n">{String(i + 1).padStart(2, '0')}</span>
                  <div><h3>{f.title}</h3><p>{f.text}</p></div>
                </div>
              ))}
            </div></div>
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="section tl-section">
          <div className="wrap">
            <div className="section-head reveal"><span className="eyebrow">How it works</span><h2>Step by step</h2></div>
            <div className="tl">
              {steps.map((t, i) => (
                <article className={'tl-card' + (p.stepImages?.[i] ? ' has-media' : '')} key={t.title} style={{ '--i': i }}>
                  {p.stepImages?.[i] && <Cover hue={p.hue + i * 20} label="" className="tl-media step-photo" img={p.stepImages[i]} />}
                  <div className="tl-body">
                    <span className="tl-date">Step {i + 1}</span>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.timeline?.length > 0 && (
        <section className="section tl-section">
          <div className="wrap">
            <div className="section-head reveal"><span className="eyebrow">Timeline</span><h2>How it came together</h2></div>
            <div className="tl">
              {p.timeline.map((t, i) => (
                <article className={'tl-card' + (t.media ? ' has-media' : '')} key={t.title} style={{ '--i': i }}>
                  {t.media && <Cover hue={p.hue + i * 25} label={t.date} className="tl-media" />}
                  <div className="tl-body">
                    <span className="tl-date">{t.date}</span>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Related title="More projects" items={more} base="/projects/" />
      <CtaBox title={p.eyebrowPrefix ? "See LumeTrack on your own sites" : "Want results like these?"} />
    </>
  )
}
