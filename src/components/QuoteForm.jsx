import { useState } from 'react'
import { company, services } from '../data'
import { Arrow } from './Icons'

const empty = { name: '', company: '', email: '', phone: '', interest: services[0].title, message: '', website: '' }

export default function QuoteForm() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('') // '', sending, sent, error

  const set = k => e => setV({ ...v, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email'
    if (v.message.trim().length < 10) e.message = 'Please tell us a little more'
    setErr(e)
    return Object.keys(e).length === 0
  }

  const submit = async ev => {
    ev.preventDefault()
    if (v.website) return // honeypot: bots fill hidden fields
    if (!validate()) return
    setStatus('sending')
    const { website, ...data } = v
    try {
      if (company.formEndpoint) {
        const r = await fetch(company.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
        if (!r.ok) throw new Error('failed')
      } else {
        // No form service configured: hand the enquiry to WhatsApp (works on every phone),
        // or to the visitor's email app if no WhatsApp number is set.
        const body = `Hi ${company.name}, I'm ${v.name}.\n\n${v.message}\n\nInterested in: ${v.interest}\nUniversity / company: ${v.company || 'n/a'}\nPhone: ${v.phone || 'n/a'}\nEmail: ${v.email}`
        if (company.whatsapp) {
          window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener')
          setStatus('handoff-wa')
        } else {
          window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Enquiry from ' + v.name)}&body=${encodeURIComponent(body)}`
          setStatus('handoff-mail')
        }
        return
      }
      setStatus('sent')
      setV(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2 className="form-h">Get In Touch</h2>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} name="company_website" />
      <div className="row">
        <label>Name *
          <input value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} />
          {err.name && <em>{err.name}</em>}
        </label>
        <label>University / Company
          <input value={v.company} onChange={set('company')} autoComplete="organization" />
        </label>
      </div>
      <div className="row">
        <label>Email *
          <input type="email" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} />
          {err.email && <em>{err.email}</em>}
        </label>
        <label>Phone
          <input type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" />
        </label>
      </div>
      <label>I’m interested in
        <select value={v.interest} onChange={set('interest')}>
          {services.map(s => <option key={s.slug}>{s.title}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label>Message *
        <textarea rows="5" value={v.message} onChange={set('message')} aria-invalid={!!err.message} placeholder="Tell us about your assignment or project, module and deadline" />
        {err.message && <em>{err.message}</em>}
      </label>
      <button className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>{company.formEndpoint ? 'Send message' : company.whatsapp ? 'Send via WhatsApp' : 'Send by email'} <Arrow /></>}
      </button>
      <div role="status" className={'status' + (status === 'error' ? ' err' : '')}>
        {status === 'sent' && 'Thanks! We’ll be in touch within one business day.'}
        {status === 'handoff-wa' && <>WhatsApp opened with your message. Press <b>Send</b> there to reach us. Nothing opened? <a href={`mailto:${company.email}`}>Email us instead</a>.</>}
        {status === 'handoff-mail' && 'Your email app opened with your message. Press Send there to reach us.'}
        {status === 'error' && <>Something went wrong. Please <a href={`mailto:${company.email}`}>email us directly</a>.</>}
      </div>
    </form>
  )
}
