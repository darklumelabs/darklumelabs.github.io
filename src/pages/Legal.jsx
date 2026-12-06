import { terms, privacy, updated } from '../content/legal'
import { PageHero, Prose, slugify } from '../components/ui'

function LegalPage({ title, sections }) {
  return (
    <>
      <PageHero title={title} lead={`Last updated: ${updated}`} crumbs={[{ label: title }]} hue={235} />
      <section className="section">
        <div className="wrap legal-grid">
          <nav className="toc" aria-label="On this page">
            <small>On this page</small>
            {sections.map(s => <a key={s.h} href={`#${slugify(s.h)}`}>{s.h}</a>)}
          </nav>
          <Prose sections={sections} />
        </div>
      </section>
    </>
  )
}

export const TermsPage = () => <LegalPage title="Terms of Service" sections={terms} />
export const PrivacyPage = () => <LegalPage title="Privacy Policy" sections={privacy} />
