// Single source of truth for personal copy, links and media paths.
// Source: Noora_T_Resume.pdf. Phone number must never be added here.

export const profile = {
  name: 'Noora T',
  role: 'Full Stack Developer',
  location: 'Kerala, India',
  siteTitle: 'Noora T | Full Stack Developer',

  // Hero — DRAFT copy written from resume facts; review the wording.
  headline: 'Full stack developer building responsive web apps end to end',
  intro:
    'I work across React and Next.js on the front end and Django and Flask on the back end, from database to deployed product.',
  // TODO: not in resume — e.g. 'Open to full-time roles'
  availability: '',

  // About — DRAFT copy written from resume facts; review the wording.
  about: [
    'I am a full stack developer from Kerala, India, currently a Full Stack Developer Intern at Upcode Software Labs in Malappuram, where I build responsive web applications with React, Next.js, Material UI and Bootstrap, and REST APIs with Django and Flask.',
    'My own projects include a production doctor appointment booking system with JWT authentication, role-based access and transaction-safe booking, deployed on Vercel, Render and Neon PostgreSQL.',
    'I hold a Bachelor of Science in Physics from the University of Calicut.',
  ],

  education: [
    {
      institution: 'University of Calicut',
      degree: 'Bachelor of Science in Physics',
      start: 'Jun 2013',
      end: 'Mar 2016',
      location: 'Calicut, Kerala',
    },
  ],

  // Contact
  email: 'noora_thanari@outlook.com',
  resume: '/Noora_T_Resume.pdf',

  // Media (files live in public/ and src/assets/)
  photo: { alt: 'Portrait of Noora T' },
  heroVideo: '/hero-loop.mp4',
  heroPoster: '/hero-poster.webp',

  // Socials — URLs taken from the resume's hyperlinks. Icons: react-icons `lu`
  // (Simple Icons no longer ships a LinkedIn icon, so both use Lucide for consistency).
  socials: [
    { label: 'GitHub', url: 'https://github.com/noorat420', icon: 'LuGithub' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/noora-t/', icon: 'LuLinkedin' },
  ],
}
