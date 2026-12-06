import { Link } from '../router'
import { Arrow } from '../components/Icons'
import { PageHero } from '../components/ui'

export default function NotFound() {
  return (
    <PageHero eyebrow="Error 404" title="Page not found" lead="The page you are looking for has moved or never existed.">
      <div className="btn-row hero-actions">
        <Link className="btn btn-primary" to="/">Back to home <Arrow /></Link>
        <Link className="btn btn-ghost" to="/contact/">Contact us</Link>
      </div>
    </PageHero>
  )
}
