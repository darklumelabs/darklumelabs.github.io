// About page, team and careers.
export const aboutPage = {
  lead: 'A software lab turning bright ideas into reliable products for growing businesses.',
  commitTitle: 'Our Commitment to Bright, Reliable Software',
  commit: 'We believe great software should be within reach of every business. We work in small, senior teams, explain things in plain language and hand you full ownership of everything we build.',
  story: [
    { h: 'Engineering bright software from day one', p: [
      'Darklume Labs was founded by engineers who wanted to build software the right way: designed around real users, built with clean code and supported long after launch.',
      'Today we design and build web applications, mobile apps and AI assistants for startups and growing businesses. Every project starts with a free discovery call and a clear, fixed quote.',
      'Replace this story with your own: when you started, who founded the company and what drives you.',
    ] },
  ],
  vision: 'To be the most trusted product partner for growing businesses.',
  mission: 'Turning bright ideas into reliable software that people love to use.',
  values: [
    { title: 'Curiosity', text: 'We ask why until we understand the real problem, then explore the best way to solve it.' },
    { title: 'Craft', text: 'Clean code, thoughtful design and careful testing in everything we ship.' },
    { title: 'Honesty', text: 'Clear quotes, plain language and no surprises, even when the news is hard.' },
    { title: 'Ownership', text: 'We treat your product as our own and stay with you after launch.' },
  ],
  stats: [
    { value: '18+', label: 'Projects delivered' },
    { value: '3', label: 'Core services' },
    { value: '100%', label: 'Code ownership for clients' },
  ],
}

// TODO: replace with your real team. `lead: true` shows a person in the top row.
export const team = [
  { name: 'Your Name', role: 'Founder & CEO', lead: true, bio: 'Short bio: background, what they lead and what they care about.' },
  { name: 'Co-founder Name', role: 'Co-founder & CTO', lead: true, bio: 'Short bio: background, what they lead and what they care about.' },
  { name: 'Team Member', role: 'Lead Software Engineer', bio: 'Short bio.' },
  { name: 'Team Member', role: 'Product Designer', bio: 'Short bio.' },
  { name: 'Team Member', role: 'Mobile Developer', bio: 'Short bio.' },
  { name: 'Team Member', role: 'AI Engineer', bio: 'Short bio.' },
]

// Open roles. Leave empty to show a "send us your CV" message.
export const jobs = [
  { title: 'Full-Stack Developer (React / Node.js)', type: 'Full-time', where: 'Hybrid', text: 'Build web applications for our clients, from database to user interface.' },
  { title: 'Software Engineering Intern', type: 'Internship', where: 'On-site', text: 'Learn by shipping real features alongside senior engineers.' },
]
