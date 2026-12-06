import { useEffect, useState } from 'react'
import { company } from '../data'
import { Close, Send, Whatsapp, Mark } from './Icons'

const chips = ['I would like a demo', 'Tell me about your services', 'I have a project in mind']

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(true)
  const [text, setText] = useState('')

  useEffect(() => {
    if (!open) return
    setTyping(true)
    const id = setTimeout(() => setTyping(false), 900)
    return () => clearTimeout(id)
  }, [open])

  const send = msg => {
    const m = (msg ?? text).trim()
    if (!m) return
    const url = company.whatsapp
      ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(m)}`
      : `mailto:${company.email}?subject=${encodeURIComponent('Website chat')}&body=${encodeURIComponent(m)}`
    window.open(url, '_blank', 'noopener')
    setText('')
  }

  return (
    <div className="wa-widget">
      <div className={'wa-win' + (open ? ' open' : '')} role="dialog" aria-label={`Chat with ${company.name}`} aria-hidden={!open}>
        <div className="wa-top">
          <span className="wa-ava"><Mark size={26} /></span>
          <div><b>{company.name}</b><small>Usually replies within a day</small></div>
          <button className="wa-x" aria-label="Close chat" onClick={() => setOpen(false)}><Close /></button>
        </div>
        <div className="wa-msgs">
          {typing ? (
            <div className="wa-bubble wa-typing"><i /><i /><i /></div>
          ) : (
            <div className="wa-bubble wa-hi">
              <b>Hi there! 👋</b>
              <p>How can we help you today? Type your message below and we will continue on {company.whatsapp ? 'WhatsApp' : 'email'}.</p>
              <span className="t">now</span>
            </div>
          )}
          {!typing && (
            <div className="wa-quick">
              {chips.map(c => <button key={c} className="wa-chip" onClick={() => send(c)}>{c}</button>)}
            </div>
          )}
        </div>
        <form className="wa-form" onSubmit={e => { e.preventDefault(); send() }}>
          <label className="sr-only" htmlFor="wa-in">Your message</label>
          <input id="wa-in" value={text} onChange={e => setText(e.target.value)} placeholder="Your message" tabIndex={open ? 0 : -1} />
          <button className="wa-send" aria-label="Send" tabIndex={open ? 0 : -1}><Send width="18" height="18" /></button>
        </form>
      </div>
      <button className="wa-fab" aria-label={open ? 'Close chat' : 'Open chat'} onClick={() => setOpen(!open)}>
        {open ? <Close /> : <Whatsapp width="28" height="28" />}
      </button>
    </div>
  )
}
