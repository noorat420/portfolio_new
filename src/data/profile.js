// Single source of truth for personal copy, contact details, links and media.
// Source: Noora's CV. Lines marked DRAFT are written from CV facts; review the wording.

export const profile = {
  name: 'Noora T',
  role: 'Full Stack Developer', // short role (navbar, meta)
  subtitle: 'Full Stack Developer | AI Evaluation & Data Annotation | Python & React',
  location: 'Kerala, India',
  siteTitle: 'Noora T | Full Stack Developer',
  metaDescription:
    'Noora T is a full stack developer (React, Next.js, Django, Flask) with a background in AI evaluation and data annotation.',

  // Hero (see claude.md > Reference anatomy)
  hero: {
    eyebrow: 'Developer portfolio',
    wordmark: ['Full', 'Stack'], // one entry per line of the huge serif wordmark
    tagline: ['Building thoughtful web systems', '& AI-ready products.'], // script, one entry per line
    greeting: "Hello, I'm",
    // DRAFT: 2–3 lines covering full-stack engineering, AI/agentic workflows and evaluation.
    intro:
      'I build full-stack web apps with React, Next.js, Django and Flask, from database to deployed product. I work with AI and agentic tools like Claude Code every day, and bring years of search-quality and AI data evaluation to building software people can trust.',
    badge: 'Developer · AI Evaluator · ', // circular rotating text around the star
    viewProjectsLabel: 'View projects',
    downloadCvLabel: 'Download CV',
  },

  // Hero image (public/hero.jpg). Set to null to show the TODO placeholder.
  // TODO: swap for a larger export (at least 1600px wide); the current file is 446×250.
  heroImage: '/hero.jpg',
  heroImageAlt:
    'Illustration of a woman in a black hijab working on a laptop in a warm, sunlit room',
  // The image is landscape but the hero slot is portrait; keep the subject
  // (right of centre) in frame when it is cropped with object-cover.
  heroImagePosition: '68% center',

  // Contact (phone is shown in the footer only)
  email: 'noora_thanari@outlook.com',
  phone: '+91 9020216459',
  phoneLabel: '+91 9020216459 (India)',
  phoneHref: 'tel:+919020216459',

  // CV download (public/NOORA_T_Resume.pdf; the exact case matters on Vercel)
  resume: '/NOORA_T_Resume.pdf',
  resumeFileName: 'NOORA_T_Resume.pdf', // name the browser saves the download as

  portfolioUrl: 'https://portfolio-new-umber-two.vercel.app', // live site (also in index.html, sitemap.xml, robots.txt)

  // Socials. Icons: react-icons Lucide names. Entries with a null url are skipped.
  socials: [
    { label: 'GitHub', url: 'https://github.com/noorat420', icon: 'LuGithub' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/noora-t/', icon: 'LuLinkedin' },
  ],
}
