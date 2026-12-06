import { useEffect, useState } from 'react'
import { company, nav } from '../data'
import { Link, useRoute } from '../router'
import { Chevron, Clock, Mail, Phone, Facebook, Linkedin, Mark, Arrow } from './Icons'

export function Logo() {
  return (
    <span className="brand-in">
      <Mark />
      <span className="wordmark">DARK<b>LUME</b><small>LABS</small></span>
    </span>
  )
}

export default function Header() {
  const { path } = useRoute()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  useEffect(close, [path])

  const isActive = n => n.href ? path.startsWith(n.href) : n.sub.some(s => path.startsWith(s.href.split('#')[0]))

  return (
    <>
      <div className="topbar">
        <div className="wrap tb">
          <span className="dim"><Clock width="14" height="14" /> Operating Hours: {company.hours}</span>
          <div className="tb-links">
            <a href={`mailto:${company.email}`}><Mail width="14" height="14" /> {company.email}</a>
            <a href={`tel:${company.phone.replace(/\s/g, '')}`}><Phone width="14" height="14" /> {company.phone}</a>
            {company.facebook && <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>}
            {company.linkedin && <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
          </div>
        </div>
      </div>

      <header className={'site-header' + (scrolled ? ' scrolled' : '')}>
        <div className="wrap bar">
          <Link to="/" className="brand" aria-label={`${company.name} home`}><Logo /></Link>

          <nav className="links" aria-label="Main">
            {nav.map(n => n.sub ? (
              <div className={'has-sub' + (isActive(n) ? ' active' : '')} key={n.label}>
                <button type="button" aria-haspopup="true">{n.label} <Chevron /></button>
                <div className={"sub" + (n.wide ? " wide" : "")}>
                  {n.sub.map(s => (
                    <Link key={s.label} to={s.href}>
                      <span className="st">{s.label}{s.isNew && <em className="new-badge">NEW</em>}</span>
                      <span className="si">{s.text}</span>
                    </Link>
                  ))}
                  {n.all && <Link className="sub-all" to={n.all.href}>{n.all.label} <Arrow width="16" height="16" /></Link>}
                </div>
              </div>
            ) : <Link key={n.label} to={n.href} className={isActive(n) ? 'active' : ''}>{n.label}{n.badge && <em className="new-badge">{n.badge}</em>}</Link>)}
          </nav>

          <div className="actions">
            <Link className="hbtn hbtn-light" to="/contact/">Contact</Link>
            <button className={'burger' + (open ? ' x' : '')} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <i /><i /><i />
            </button>
          </div>
        </div>

        <div className={'mobile' + (open ? ' open' : '')}>
          <div className="panel">
            {nav.map(n => n.sub ? (
              <div className="m-group" key={n.label}>
                <small>{n.label}</small>
                {n.sub.map(s => <Link key={s.label} to={s.href} onClick={close}>{s.label}</Link>)}
                {n.all && <Link to={n.all.href} onClick={close}>{n.all.label}</Link>}
              </div>
            ) : <Link key={n.label} className="m-top" to={n.href} onClick={close}>{n.label}{n.badge && <em className="new-badge">{n.badge}</em>}</Link>)}
            <Link className="hbtn hbtn-light block" to="/contact/" onClick={close}>Free consultation</Link>
          </div>
        </div>
      </header>
    </>
  )
}
