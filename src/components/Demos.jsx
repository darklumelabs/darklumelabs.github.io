import { useEffect, useRef, useState } from 'react'
import { Check } from './Icons'

// Steps 0..count-1 on an interval while the element is on screen, then loops.
function useTicker(count, ms) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setStep(count - 1); return }
    let id = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) id = setInterval(() => setStep(s => (s + 1) % count), ms)
    }, { threshold: 0.25 })
    io.observe(ref.current)
    return () => { clearInterval(id); io.disconnect() }
  }, [count, ms])
  return [ref, step]
}

const Dots = () => <span className="typing"><i /><i /><i /></span>

/* ---------- Web dashboard ---------- */
export function WebDemo() {
  const [ref, step] = useTicker(8, 1100)
  const bars = [42, 64, 50, 78, 58, 88, 70]
  return (
    <div className="demo demo-web" ref={ref}>
      <div className="browser">
        <div className="br-top"><i /><i /><i /><span className="url">app.yourbusiness.com/dashboard</span></div>
        <div className="br-body">
          <aside className="br-side">
            <b /><span className="on" /><span /><span /><span />
          </aside>
          <div className="br-main">
            <div className="kpis">
              <div className="kpi"><small>Revenue</small><strong>${(12.4 + step * 0.6).toFixed(1)}k</strong><em>+18%</em></div>
              <div className="kpi"><small>Orders</small><strong>{312 + step * 7}</strong><em>+9%</em></div>
              <div className="kpi"><small>Users</small><strong>{(2.1 + step * 0.05).toFixed(2)}k</strong><em>+24%</em></div>
            </div>
            <div className="chart">
              <div className="chart-head"><span>Weekly sales</span><span className="live"><i />Live</span></div>
              <div className="bars">
                {bars.map((v, i) => (
                  <span key={i} style={{ height: `${Math.min(96, v + ((step + i) % 4) * 4)}%` }} className={i === step % 7 ? 'hot' : ''} />
                ))}
              </div>
              <svg className="spark" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 32 L30 26 L60 29 L90 18 L120 22 L150 10 L180 14 L200 6" />
              </svg>
            </div>
          </div>
        </div>
        <div className={'toast' + (step >= 3 && step <= 6 ? ' show' : '')}><Check width="14" height="14" /> New order #10{42 + step} received</div>
      </div>
    </div>
  )
}

/* ---------- Mobile app ---------- */
export function MobileDemo() {
  const [ref, step] = useTicker(9, 1000)
  const items = [
    { n: 'Spicy chicken burger', p: '$8.50', c: '#ff8a4c' },
    { n: 'Iced caramel latte', p: '$4.20', c: '#c99a6b' },
    { n: 'Garden salad bowl', p: '$6.90', c: '#58c27d' },
  ]
  return (
    <div className="demo demo-mobile" ref={ref}>
      <div className="phone">
        <div className="sbar"><span>10:42</span><span className="notch" /><span className="batt" /></div>
        <div className={'push' + (step >= 6 ? ' show' : '')}>
          <b>Order confirmed</b><small>Your order will arrive in 25 min</small>
        </div>
        <div className="app">
          <div className="app-head"><small>Good evening</small><strong>What are you craving?</strong></div>
          <div className="search">Search dishes…</div>
          <div className="cats"><span className="on">Popular</span><span>Burgers</span><span>Drinks</span></div>
          <ul className="items">
            {items.map((it, i) => (
              <li key={it.n} className={(step > i ? 'in' : '') + (step === 4 && i === 0 ? ' tap' : '')}>
                <i style={{ background: it.c }} />
                <div><b>{it.n}</b><small>{it.p}</small></div>
                <span className="add">{step >= 4 && i === 0 ? '✓' : '+'}</span>
              </li>
            ))}
          </ul>
          <div className={'cartbar' + (step >= 5 ? ' show' : '')}><span>1 item · $8.50</span><b>Checkout</b></div>
        </div>
        <div className="tabbar"><i className="on" /><i /><i /><i /></div>
      </div>
    </div>
  )
}

/* ---------- AI agent chat ---------- */
export function AiDemo() {
  const [ref, step] = useTicker(10, 1300)
  // Each message shows from its `at` step; `typing` shows dots one step earlier.
  const msgs = [
    { at: 1, out: true, t: 'Can you prepare a quote for the Silva order?' },
    { at: 3, typing: true, card: 'doc', t: 'Done. Here is the quotation 👇' },
    { at: 4, out: true, t: 'Great, email it to them please' },
    { at: 6, typing: true, card: 'mail', t: 'Sent to the client ✅' },
    { at: 8, typing: true, t: 'I also booked a follow-up call for Friday 10am.' },
  ]
  const bodyRef = useRef(null)
  useEffect(() => { const b = bodyRef.current; if (b) b.scrollTop = b.scrollHeight }, [step])
  return (
    <div className="demo demo-ai" ref={ref}>
      <div className="wa">
        <div className="wa-head"><span className="wa-av">AI</span><div><b>Darklume AI Agent</b><small>online</small></div></div>
        <div className="wa-body" ref={bodyRef}>
          <span className="day">Today</span>
          {msgs.map((m, i) => {
            if (m.typing && step === m.at - 1) return <div key={i} className="bub in"><Dots /></div>
            if (step < m.at) return null
            return (
              <div key={i} className={'bub ' + (m.out ? 'out' : 'in')}>
                {m.card === 'doc' && <div className="doc"><span>PDF</span><div><b>Quotation_Q-1042.pdf</b><small>2 pages · 84 KB</small></div></div>}
                {m.card === 'mail' && <div className="mail"><b>Email sent</b><small>To: client@silva.com · Quotation Q-1042</small></div>}
                {m.t}<span className="t">10:4{Math.min(9, i + 1)}{m.out && <em> ✓✓</em>}</span>
              </div>
            )
          })}
        </div>
        <div className="wa-input"><span>Message</span><i /></div>
      </div>
    </div>
  )
}

export const demos = { web: WebDemo, mobile: MobileDemo, ai: AiDemo }
