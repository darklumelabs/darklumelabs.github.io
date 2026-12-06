// Blog posts, research write-ups and events.
// Article bodies use `sections`: [{ h: 'Heading', p: ['Paragraph', ...], list: ['Bullet', ...] }]

export const posts = [
  {
    slug: 'website-web-app-or-mobile-app',
    date: '2026-10-14', author: 'Darklume Labs', read: '6 min read', hue: 240,
    title: 'Website, Web App or Mobile App? How to Choose the Right First Product',
    summary: 'A plain-language guide to picking the right kind of software for your business, and avoiding the most expensive mistake: building the wrong thing first.',
    sections: [
      { h: 'Start with the job, not the technology', p: ['Before choosing a platform, write down the one job your customers or team need done. “Book a table in under a minute.” “See today’s stock in every branch.” The right technology follows from that job.'] },
      { h: 'When a website is enough', p: ['If people mainly need to find you, learn about your services and contact you, a fast, well-designed website is the right choice. It is the cheapest to build and the easiest to maintain.'] },
      { h: 'When you need a web app', p: ['If people log in, manage data, make bookings or run part of their work through it, you need a web application. It works on any device with a browser and is easy to update for everyone at once.'] },
      { h: 'When a mobile app earns its place', p: ['Mobile apps shine when people use them often, need the camera, location or offline access, or when push notifications bring real value. If customers would only open it once a month, start with the web.'] },
      { h: 'Our advice', list: ['Start small with the one job that matters most', 'Test with real users before adding features', 'Choose technology your team can maintain', 'Plan for support after launch from day one'] },
    ],
  },
  {
    slug: 'ai-assistant-first-project',
    date: '2026-08-02', author: 'Darklume Labs', read: '5 min read', hue: 280,
    title: 'Your First AI Assistant: Picking a Project That Pays Off',
    summary: 'How to choose a first AI project that is safe, measurable and genuinely useful, instead of a demo that never leaves the lab.',
    sections: [
      { h: 'Look for repetition', p: ['The best first AI projects are tasks your team does many times a day in a similar way: answering common questions, sorting emails, drafting routine documents.'] },
      { h: 'Use your own information', p: ['A general chatbot guesses. An assistant connected to your prices, policies and records answers accurately. Gathering that information is often the most valuable part of the project.'] },
      { h: 'Keep a human in the loop', p: ['Start with the AI drafting and a person approving. As confidence grows, let it act on its own for low-risk tasks.'] },
      { h: 'Measure from day one', list: ['Time saved per week', 'Response time to customers', 'Share of questions answered without a person', 'Customer satisfaction'] },
    ],
  },
  {
    slug: 'what-happens-after-launch',
    date: '2026-05-20', author: 'Darklume Labs', read: '4 min read', hue: 200,
    title: 'What Happens After Launch? Keeping Software Healthy',
    summary: 'Launch day is the beginning, not the end. Here is what ongoing care looks like and why it protects your investment.',
    sections: [
      { h: 'Software needs care', p: ['Operating systems update, browsers change, security issues are discovered and your business evolves. Without regular care, even great software slowly breaks.'] },
      { h: 'What a support plan covers', list: ['Security updates and monitoring', 'Bug fixes and small improvements', 'Backups and uptime checks', 'A monthly report of what was done'] },
      { h: 'Plan improvements in small steps', p: ['Use real usage data to decide what to build next. Small, regular improvements beat big, risky rewrites.'] },
    ],
  },
]

export const research = [
  {
    slug: 'handwriting-recognition-attendance-registers',
    date: '2026-12-04', hue: 300,
    title: 'Reading Handwritten Attendance Registers in Sinhala, Tamil and English',
    summary: 'How we test the handwriting recognition behind LumeTrack against the registers security companies actually keep, rather than against clean sample pages.',
    tags: ['OCR', 'Sinhala & Tamil', 'LumeTrack', 'Evaluation'],
    abstract: 'Attendance registers in Sri Lanka are written by hand, often in three scripts, by people working through a night shift. Recognition that scores well on tidy sample pages can fail on the real thing. This write-up describes how we build a test set from genuine registers, what we measure, and why we treat a confident wrong answer as worse than an uncertain one.',
    findings: [
      'A test set must come from real registers: smudged ink, corrections, columns drawn freehand and several tables on one page',
      'Accuracy per page is the wrong measure. What matters is accuracy per row, because one wrong row is one wrong day of pay',
      'A confident wrong reading costs more than an uncertain one, so every row carries a confidence score and low-confidence rows go to a human',
    ],
    sections: [
      { h: '1. Why sample pages mislead', p: ['Recognition tested on neatly written sample sheets looks close to solved. Real registers are filled in at a gate, at night, by several people in turn, with corrections written over earlier entries and columns ruled by hand. A system tuned on clean pages meets none of that.'] },
      { h: '2. Building the test set', p: ['We collect real register photographs across sites and shifts, remove names and identifying details, and keep the awkward cases rather than discarding them: pages photographed at an angle, in poor light, with two shifts on one sheet, or with a column added by hand that no template expects.'] },
      { h: '3. What we measure', p: ['Per-row accuracy, not per-page. A page is only correct when every row on it is correct, because each row becomes one person’s working day. We measure separately how often a row is read correctly, how often it is flagged as uncertain, and how often it is read wrongly with high confidence — the last being the failure that actually reaches payroll.'] },
      { h: '4. Mixed scripts on one page', p: ['Sinhala, Tamil and English appear on the same register, sometimes in the same row, and names are often transliterated inconsistently between shifts. Matching a read name to a staff record therefore has to tolerate spelling variation without silently matching the wrong person.'] },
      { h: '5. Designing for the uncertain case', p: ['Every extracted row carries a confidence score. Rows below the threshold are not guessed; they are presented for approval with the original image beside them, so a supervisor decides in a second rather than discovering the error at month-end.'] },
      { h: 'About this work', p: ['This describes the evaluation approach behind the paper-register module of LumeTrack, our own attendance platform. It is a living document and is updated as the method changes.'] },
    ],
  },
  {
    slug: 'evaluating-ai-chatbots-before-launch',
    date: '2026-09-10', hue: 260,
    title: 'Evaluating AI Chatbots Before Launch: A Practical Test Method',
    summary: 'A repeatable method for testing a business chatbot against real customer questions before it ever talks to a customer.',
    tags: ['AI', 'Evaluation', 'Chatbots'],
    abstract: 'Business chatbots often look impressive in demos and then fail on the questions customers actually ask. This write-up describes the method we use to build a test set from real conversations, score answers for accuracy and safety, and decide when an assistant is ready to go live.',
    findings: ['Test questions should come from real customer messages, not from the team’s imagination', 'Every answer should be checked for accuracy, tone and whether it should have been handed to a person', 'Re-run the same test set after every change to catch regressions'],
    sections: [
      { h: '1. The goal', p: ['Decide, with evidence, whether an assistant is good enough to talk to customers, and catch problems before customers do.'] },
      { h: '2. Building the test set', p: ['Collect a sample of real past questions, remove personal details and group them by topic. Include awkward, off-topic and adversarial messages too.'] },
      { h: '3. Scoring answers', p: ['Each answer is marked correct, partly correct or wrong, and separately checked for safety and tone. Questions that should go to a person are marked as such.'] },
      { h: '4. Deciding to launch', p: ['Agree a target with the client before testing begins. Launch only when the assistant meets it, and keep monitoring live conversations afterwards.'] },
      { h: 'About this work', p: ['This is a living document from the Darklume Labs team. Replace or extend it with your own findings.'] },
    ],
  },
  {
    slug: 'offline-first-mobile-sync',
    date: '2026-06-18', hue: 150,
    title: 'Offline-First Mobile Apps: Designing Sync That Does Not Lose Data',
    summary: 'Patterns we use to keep field apps working without signal and to merge changes safely when they reconnect.',
    tags: ['Mobile', 'Offline', 'Architecture'],
    abstract: 'Many users work where mobile data is weak or missing. This write-up covers how we store data on the device, queue changes, resolve conflicts and show users clearly what has and has not been synced.',
    findings: ['Treat the device database as the source of truth for the user', 'Queue every change with a unique id so it can be retried safely', 'Always show sync status so users trust the app'],
    sections: [
      { h: '1. The problem', p: ['Field staff need to record data in places with no signal. If the app fails or loses entries, they go back to paper.'] },
      { h: '2. Local-first storage', p: ['All reads and writes go to a local database first. The network is used only to sync in the background.'] },
      { h: '3. Resolving conflicts', p: ['When two people change the same record, rules decide which change wins, or the app asks the user. The rules are agreed with the client up front.'] },
      { h: 'About this work', p: ['This is a living document from the Darklume Labs team. Replace or extend it with your own findings.'] },
    ],
  },
]

// Leave `upcoming` empty to show the "no upcoming events" message.
export const events = {
  upcoming: [],
  // Add real past events here (same shape as upcoming). Sample template:
  // { slug, date: '2026-09-21', type: 'Meetup', hue: 230, title, where, summary, sections: [{ h, p: [] }] }
  past: [],
}
