# Darklume Labs website – launch checklist

The site builds, every page loads, and there are no broken links. These last steps need your
accounts or real business details, so only you can do them.

## Must do before going live

1. **Set your web address (SITE_URL)**
   - When you know your domain (for example `https://www.darklumelabs.com`), add it to your host:
     - Vercel: Project → Settings → Environment Variables → `SITE_URL` = your address
     - Or create a file called `.env` in this folder with one line: `SITE_URL=https://www.yourdomain.com`
   - This turns on: Google sitemap (`/sitemap.xml`), `robots.txt` sitemap link, and full link previews
     (image + title) when people share your site on WhatsApp / Facebook.

2. **Contact form email (optional but recommended)**
   - Right now the form opens **WhatsApp** with the visitor's message already typed (works on every phone).
   - To also receive form messages by email, create a free form at https://formspree.io,
     then paste the URL into `src/data.js` → `formEndpoint: 'https://formspree.io/f/xxxx'`.

## Replace sample content when you have it

| What | Where | Now |
|---|---|---|
| Projects / case studies | `src/content/projects.js` | **Real work:** LumeTrack shown module by module (7 case studies). Add client projects here when you can share them. |
| Team members | `src/content/company.js` → `team` | Hidden until you add real names (page shows a short team message) |
| Past events | `src/content/insights.js` → `events.past` | Empty (section hidden) |
| Client quotes | `src/data.js` → `testimonials` | Not shown on the site yet |
| Cover photos | `public/media/projects` (frames from our LumeTrack videos), `blog`, `research` | Blog/research: free Unsplash photos (see `public/media/IMAGE-CREDITS.txt`). Replace with same file name. |

## Good to know

- **Colours / theme:** everything is controlled in `src/theme.css` (dark navy + violet/cyan).
- **Robot image:** `public/robot.jpg` – replace with another image on a black background.
- **Unused files** were moved (not deleted) to the `unused-assets` folder. Safe to delete if you don't need them.
- **Old CSS** from before the theme change is in `theme-backup-dark`. Safe to delete once you're happy.
- **Hosting settings are ready** for Vercel (`vercel.json`), Netlify (`public/_headers`, `public/_redirects`)
  and cPanel/Apache (`public/.htaccess`): page routing, security headers and browser caching.
- **Phone app icon:** `public/icon-*.png` + `site.webmanifest` ("Add to Home Screen" shows the Darklume icon).
- **Build for upload:** run `npm run build`, then upload the `dist` folder (or let Vercel build it).
