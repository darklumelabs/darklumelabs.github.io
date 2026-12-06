import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

/* ----------------------------------------------------------------------------
   SEO helper.
   Set your live web address once, then every build writes:
     - absolute link-preview tags (og:url, og:image) into index.html
     - dist/sitemap.xml with every page
     - dist/robots.txt pointing at the sitemap
   Set it in a .env file at the project root:   SITE_URL=https://www.yourdomain.com
   or in your host's environment variables (Vercel / Netlify project settings).
   ---------------------------------------------------------------------------- */
const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '')

// Read `slug: '...'` values straight from the content files (no need to run them).
const slugsIn = (file, after = '') => {
  let src = fs.readFileSync(path.resolve('src/content', file), 'utf8')
  if (after) src = src.slice(src.indexOf(after))
  return [...src.matchAll(/slug:\s*'([^']+)'/g)].map(m => m[1])
}
const firstBlock = (file, start, end) => {
  const src = fs.readFileSync(path.resolve('src/content', file), 'utf8')
  const a = src.indexOf(start), b = end ? src.indexOf(end, a) : src.length
  return [...src.slice(a, b).matchAll(/slug:\s*'([^']+)'/g)].map(m => m[1])
}

function pages() {
  const fixed = ['/', '/lumetrack/', '/services/', '/projects/', '/blog/', '/research/', '/events/', '/about/', '/team/', '/contact/', '/terms/', '/privacy/']
  return [
    ...fixed,
    ...slugsIn('services.js').map(s => `/services/${s}/`),
    ...slugsIn('projects.js').map(s => `/projects/${s}/`),
    ...firstBlock('insights.js', 'export const posts', 'export const research').map(s => `/blog/${s}/`),
    ...firstBlock('insights.js', 'export const research', 'export const events').map(s => `/research/${s}/`),
    ...slugsIn('insights.js', 'export const events').map(s => `/events/${s}/`),
  ]
}

function seo() {
  let outDir = 'dist'
  return {
    name: 'darklume-seo',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir) },
    transformIndexHtml(html) {
      if (!SITE_URL) return html
      return html
        .replace('<meta property="og:image" content="/media/og-image.jpg" />', `<meta property="og:image" content="${SITE_URL}/media/og-image.jpg" />\n    <meta property="og:url" content="${SITE_URL}/" />\n    <link rel="canonical" href="${SITE_URL}/" />`)
        .replace('<meta name="twitter:image" content="/media/og-image.jpg" />', `<meta name="twitter:image" content="${SITE_URL}/media/og-image.jpg" />`)
        .replace('"url": ""', `"url": "${SITE_URL}/"`)
    },
    closeBundle() {
      const out = outDir
      if (!fs.existsSync(out)) return
      const robots = ['User-agent: *', 'Allow: /', SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml` : ''].filter(Boolean).join('\n') + '\n'
      fs.writeFileSync(path.join(out, 'robots.txt'), robots)
      if (SITE_URL) {
        const today = new Date().toISOString().slice(0, 10)
        const urls = [...new Set(pages())].map(p => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')
        fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      }

      /* A real file for every route.

         Static hosts with no rewrite rules (GitHub Pages) fall back to 404.html
         for /lumetrack/ and the like. That renders the app fine, because the
         router reads the URL, but the server still answers HTTP 404 - and a
         search engine will not index a 404. Writing a copy of index.html at
         each route makes every page answer 200.

         Each copy also gets its own canonical and og:url, so they are not all
         claiming to be the home page. Hosts that DO rewrite (Vercel, Netlify)
         never reach these files, so this is harmless there. */
      const indexFile = path.join(out, 'index.html')
      if (fs.existsSync(indexFile)) {
        const indexHtml = fs.readFileSync(indexFile, 'utf8')
        let written = 0
        for (const route of new Set(pages())) {
          if (route === '/') continue
          let html = indexHtml
          if (SITE_URL) {
            html = html
              .split(`href="${SITE_URL}/"`).join(`href="${SITE_URL}${route}"`)
              .split(`content="${SITE_URL}/"`).join(`content="${SITE_URL}${route}"`)
          }
          const dir = path.join(out, route)
          fs.mkdirSync(dir, { recursive: true })
          fs.writeFileSync(path.join(dir, 'index.html'), html)
          written++
        }
        fs.copyFileSync(indexFile, path.join(out, '404.html'))
        console.log(`  darklume-seo: ${written} route pages + 404.html`)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seo()],
  // Always http://localhost:5173. strictPort stops Vite hopping to 5174, 5175 and so on
  // when an old dev server is still holding the port - it fails loudly instead, so the
  // address you bookmark keeps working.
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
})
