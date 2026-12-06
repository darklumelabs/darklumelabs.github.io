// Tiny client-side router: clean URLs (/about/, /projects/slug/) with no dependency.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const Ctx = createContext({ path: '/', hash: '', navigate: () => {} })
const norm = p => (p.endsWith('/') ? p : p + '/')
const read = () => ({ path: norm(window.location.pathname), search: window.location.search, hash: window.location.hash, key: Date.now() })

export function Router({ children }) {
  const [loc, setLoc] = useState(read)

  useEffect(() => {
    const on = () => setLoc(read())
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])

  const navigate = useCallback(to => {
    const u = new URL(to, window.location.href)
    if (u.origin !== window.location.origin) { window.location.href = to; return }
    const path = norm(u.pathname)
    window.history.pushState({}, '', path + u.search + u.hash)
    setLoc({ path, search: u.search, hash: u.hash, key: Date.now() })
  }, [])

  // After every navigation: jump to the #anchor, or to the top of the new page.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const el = loc.hash && document.getElementById(decodeURIComponent(loc.hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(id)
  }, [loc.key]) // eslint-disable-line react-hooks/exhaustive-deps

  return <Ctx.Provider value={{ ...loc, navigate }}>{children}</Ctx.Provider>
}

export const useRoute = () => useContext(Ctx)

/* Drop-in <a> that navigates without a page reload for internal links. */
export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRoute()
  const external = /^(https?:|mailto:|tel:)/.test(to)
  const handle = e => {
    onClick?.(e)
    if (external || rest.target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handle} {...rest}>{children}</a>
}

/* Match "/projects/:slug/" style patterns. Returns params or null. */
export function match(pattern, path) {
  const a = pattern.split('/').filter(Boolean)
  const b = path.split('/').filter(Boolean)
  if (a.length !== b.length) return null
  const params = {}
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':')) params[a[i].slice(1)] = decodeURIComponent(b[i])
    else if (a[i] !== b[i]) return null
  }
  return params
}
