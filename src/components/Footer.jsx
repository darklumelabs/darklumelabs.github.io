import { company, services } from '../data'
import { Link } from '../router'
import { Logo } from './Header'
import { Facebook, Linkedin, Whatsapp } from './Icons'

const tel = company.phone.replace(/\s/g, '')

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div className="about">
            <Link to="/" className="brand" aria-label={company.name}><Logo /></Link>
            <p>HR, business and handwriting assignments, campus IT projects, research and FYPs, plus AI, ML, IoT, app, web, networking and DevOps. Built properly and delivered to the date we agree.</p>
            <div className="social">
              {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Whatsapp width="16" height="16" /></a>}
              {company.facebook && <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>}
              {company.linkedin && <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
            </div>
          </div>
          <div>
            <h2 className="fh">Services</h2>
            {services.map(s => <Link key={s.slug} to={`/services/${s.slug}/`}>{s.tag}</Link>)}
            <Link to="/services/">All services</Link>
          </div>
          <div>
            <h2 className="fh">Company</h2>
            <Link to="/about/">About us</Link>
            <Link to="/projects/">Projects</Link>
            <Link to="/blog/">Blog</Link>
            <Link to="/research/">Research</Link>
            <Link to="/events/">Events</Link>
            <Link to="/team/">Team &amp; careers</Link>
            <Link to="/contact/">Contact</Link>
          </div>
          <div>
            <h2 className="fh">Get in touch</h2>
            <span>{company.location}</span>
            <a href={`tel:${tel}`}>{company.phone}</a>
            {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp: {company.phone}</a>}
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span>{company.hours}</span>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {company.legal}. All rights reserved.</span>
          <span><Link to="/terms/">Terms of Service</Link><Link to="/privacy/">Privacy Policy</Link></span>
        </div>
      </div>
    </footer>
  )
}
