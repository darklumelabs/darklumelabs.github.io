import { useEffect, useRef } from 'react'
import { Router, useRoute, match } from './router'
import Header from './components/Header'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import Home from './pages/Home'
import { ServicesPage, ServiceDetail } from './pages/Services'
import { ProjectsPage, ProjectDetail } from './pages/Projects'
import { BlogPage, BlogPost, ResearchPage, ResearchPaper, EventsPage, EventDetail } from './pages/Insights'
import { AboutPage, TeamPage } from './pages/Company'
import ContactPage from './pages/Contact'
import LumeTrackPage from './pages/LumeTrack'
import { TermsPage, PrivacyPage } from './pages/Legal'
import NotFound from './pages/NotFound'

const routes = [
  ['/', Home],
  ['/lumetrack/', LumeTrackPage],
  ['/services/', ServicesPage],
  ['/services/:slug/', ServiceDetail],
  ['/projects/', ProjectsPage],
  ['/projects/:slug/', ProjectDetail],
  ['/blog/', BlogPage],
  ['/blog/:slug/', BlogPost],
  ['/research/', ResearchPage],
  ['/research/:slug/', ResearchPaper],
  ['/events/', EventsPage],
  ['/events/:slug/', EventDetail],
  ['/about/', AboutPage],
  ['/team/', TeamPage],
  ['/contact/', ContactPage],
  ['/terms/', TermsPage],
  ['/privacy/', PrivacyPage],
]

// Grids whose children cascade in one after another. Children that are not already
// inside a .reveal block get the class automatically, with a staggered delay.
const STAGGER = '.grid > *, .impact-grid > *, .try-grid > *, .team-grid > *, .step-cards > *, .pin-cards > *, .stats-row > *, .counts > *, .site-footer .cols > *'

/* Fade/slide .reveal elements in as they scroll into view (re-runs per page). */
function useReveal(key) {
  useEffect(() => {
    document.querySelectorAll(STAGGER).forEach(el => {
      if (el.classList.contains('reveal') || el.parentElement.closest('.reveal')) return
      const i = [...el.parentElement.children].indexOf(el)
      el.classList.add('reveal')
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${(i % 4) * 90}ms`)
    })
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [key])
}

/* Fades out the preloader in index.html once the page, fonts and hero image are ready.
   Page animations stay paused (html.is-loading) until the loader starts leaving. */
function usePreloader() {
  useEffect(() => {
    const el = document.getElementById('preloader')
    const root = document.documentElement
    if (!el) { root.classList.remove('is-loading'); return }
    // MIN is a floor so the loader never flashes on a warm cache; it is not a
    // minimum load time to show off. Keep it just long enough to read as
    // intentional. MAX is the giving-up point if a font or image never settles.
    const MIN = 600, MAX = 4500
    const wait = ms => new Promise(r => setTimeout(r, ms))
    const loaded = new Promise(r => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })))
    const fonts = document.fonts?.ready ?? Promise.resolve()
    let cancelled = false
    Promise.race([Promise.all([loaded, fonts, wait(Math.max(0, MIN - performance.now()))]), wait(MAX)])
      .then(() => { if (cancelled) return; el.classList.add('done'); return wait(220) })
      .then(() => { if (cancelled) return; el.classList.add('out'); root.classList.remove('is-loading'); return wait(800) })
      .then(() => { if (!cancelled) el.remove() })
    return () => { cancelled = true }
  }, [])
}

/* Thin gradient bar across the top on every in-app navigation. */
function RouteBar() {
  const { key } = useRoute()
  const first = useRef(key)
  if (key === first.current) return null
  return <div className="route-bar" key={key} aria-hidden="true" />
}

function Page() {
  const { path, key } = useRoute()
  useReveal(key)
  let content = <NotFound />
  for (const [pattern, Comp] of routes) {
    const params = match(pattern, path)
    if (params) { content = <Comp {...params} />; break }
  }
  return <div className="page-in" key={path}>{content}</div>
}

export default function App() {
  usePreloader()
  return (
    <Router>
      <RouteBar />
      <div className="bg-fx" aria-hidden="true"><i /><i /><i /></div>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Page /></main>
      <Footer />
      <ChatWidget />
    </Router>
  )
}
