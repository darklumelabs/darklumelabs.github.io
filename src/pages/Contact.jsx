import { company } from '../data'
import { Mail, Phone, Pin, Clock, Whatsapp, Facebook } from '../components/Icons'
import { PageHero, tel, waLink } from '../components/ui'
import QuoteForm from '../components/QuoteForm'

export default function ContactPage() {
  const items = [
    { Ico: Mail, h: 'Contact Info', lines: [<a key="e" href={`mailto:${company.email}`}>{company.email}</a>, <a key="p" href={`tel:${tel}`}>{company.phone}</a>] },
    { Ico: Whatsapp, h: 'Live Support', lines: [company.whatsapp ? <a key="w" href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp · {company.phone}</a> : 'Use the chat button at the bottom right'] },
    { Ico: Pin, h: 'Location', lines: [company.address] },
    ...(company.facebook ? [{ Ico: Facebook, h: 'Facebook', lines: [<a key="f" href={company.facebook} target="_blank" rel="noopener noreferrer">{company.name} on Facebook</a>] }] : []),
    { Ico: Clock, h: 'Office hours', lines: [company.hours] },
  ]
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk about your project"
        lead="Send us your assignment, project or idea on WhatsApp, email or the form below. Quotes are free and we reply quickly."
        crumbs={[{ label: 'Contact' }]} hue={220} video={{ src: '/media/bg-ink.mp4', poster: '/media/bg-ink.jpg' }} />
      <section className="section">
        <div className="wrap layout">
          <div className="info-col reveal">
            <h2>Our team is ready to help you</h2>
            <p className="muted">Whether you have a full brief or just a module name and a deadline, message us and we will take it from there.</p>
            <div className="info-items">
              {items.map(({ Ico, h, lines }) => (
                <div className="item" key={h}>
                  <span className="icon-badge"><Ico /></span>
                  <div><h3 className="h3">{h}</h3>{lines.map((l, i) => <p key={i}>{l}</p>)}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  )
}
