// Short dated notes for the two streams under the blog hero.
//
//   companyUpdates   what we shipped. Links stay on the site: use `to`.
//   industryUpdates  what happened elsewhere. ALWAYS link out to the primary
//                    source with `url` + `source`, never to a write-up of it.
//
// Shape:
//   { date: '2026-12-04', title: 'Short headline', text: 'One or two plain sentences.',
//     to: '/services/hr-assignments/',            // internal link, optional
//     url: 'https://example.com/post', source: 'Example' }   // external link, optional
//
// Dates are ISO and sort newest first on their own. Each column shows the newest 6.
// A stream whose newest item is under 45 days old gets the live dot beside its heading,
// so stale entries quietly stop claiming to be current instead of lying about it.

export const companyUpdates = [
  {
    date: '2026-12-04',
    title: 'HR Assignments page opens with a walkthrough',
    text: 'The page now leads with footage of an HR report being written, instead of a still.',
    to: '/services/hr-assignments/',
  },
  {
    date: '2026-11-24',
    title: 'LumeTrack moved to its own product page',
    text: 'Our attendance platform is no longer buried in the project list. Six check-in methods, a savings calculator and a step-by-step walkthrough for each one.',
    to: '/lumetrack/',
  },
  {
    date: '2026-11-23',
    title: 'Every service page now has a header video',
    text: 'All eleven services, academic and technical, open with footage of the actual work rather than stock abstract art.',
    to: '/services/',
  },
  {
    date: '2026-10-14',
    title: 'New guide: website, web app or mobile app?',
    text: 'How to choose the right first product when you only have budget for one of them.',
    to: '/blog/website-web-app-or-mobile-app/',
  },
  {
    date: '2026-09-10',
    title: 'New paper: evaluating AI chatbots before launch',
    text: 'The checks we run on a chatbot before it is allowed to speak to a customer.',
    to: '/research/evaluating-ai-chatbots-before-launch/',
  },
  {
    date: '2026-08-02',
    title: 'New guide: your first AI assistant project',
    text: 'What an AI assistant can realistically do on a first project, and what it cannot.',
    to: '/blog/ai-assistant-first-project/',
  },
]

// Deliberately empty. Dated industry news goes stale faster than anything else on
// a site, and a column of six-month-old headlines reads worse than no column at all.
// Add an item only when you have read the primary announcement and can link straight
// to it. The band drops to a single centred column while this is empty.
//
//   {
//     date: '2026-12-01',
//     title: 'Headline as the source wrote it',
//     text: 'One sentence on why it matters to the people reading our blog.',
//     url: 'https://the-primary-source.example/announcement',
//     source: 'Source name',
//   },
export const industryUpdates = []

// Newest first, both streams merged. The band hides itself when this is empty.
export const sorted = [...companyUpdates, ...industryUpdates].sort((a, b) => b.date.localeCompare(a.date))
