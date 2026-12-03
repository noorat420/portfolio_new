// Journey section: work experience (most recent first), education and
// certifications. Source: Noora's CV. Highlights are condensed CV bullets.

export const experience = [
  {
    slug: 'freelance',
    role: 'Freelance Web Developer',
    company: null, // self-employed
    type: 'Freelance',
    location: 'Remote',
    start: 'May 2026',
    end: 'Present',
    summary:
      'Designing, building and launching custom static and full-stack websites for clients, end to end.',
    highlights: [
      'Delivered 3+ custom static and full-stack client websites, from requirements gathering to live production launch.',
      'Built fast, mobile-first interfaces with React, Next.js and Tailwind CSS, with smooth animations and clean navigation.',
      'Turned business needs into technical specs, ran progress demos, and handled domains, hosting and post-launch optimization.',
      'Engineered backend APIs and databases (Python, Django, FastAPI, PostgreSQL, MongoDB) for product catalogs, user workflows and content management.',
    ],
  },
  {
    slug: 'upcode',
    role: 'Full Stack Developer Intern',
    company: 'Upcode Software Labs',
    type: 'Internship',
    location: 'Remote',
    start: 'May 2025',
    end: 'Jan 2026',
    summary: 'Built responsive interfaces, admin dashboards, e-commerce apps and REST APIs.',
    highlights: [
      'Built responsive UIs and admin dashboards with React.js, Next.js, Tailwind CSS, Material UI and Bootstrap.',
      'Developed full-stack e-commerce applications and REST APIs with Django, Flask and PostgreSQL, including authentication and role-based authorization.',
      'Deployed a production React + Flask application, handling the custom domain, DNS, environment configuration, database and hosting.',
      'Built an OpenAI API + Streamlit chatbot and used Claude to speed up website prototyping.',
      'Worked in a 4-person Agile team on a full-stack CRM app using Git/GitHub feature branches, pull requests and code reviews.',
    ],
  },
  {
    slug: 'telus',
    role: 'Data Annotator',
    company: 'Telus AI Digital Solutions',
    type: 'Part-time',
    location: 'Remote',
    start: 'Jul 2023',
    end: 'Jul 2024',
    summary: 'Ground-truth annotation for machine learning and LLM training data.',
    highlights: [
      'Labeled and structured text, image and multimodal datasets to train and fine-tune ML and LLM models.',
      'Cross-checked annotations against strict quality guidelines to keep data consistent and accurate.',
      'Followed detailed documentation and strict confidentiality rules for sensitive data.',
    ],
  },
  {
    slug: 'centific',
    role: 'Search Engine Evaluator',
    company: 'Centific (OneForma)',
    type: 'Part-time',
    location: 'Remote',
    start: 'Mar 2019',
    end: 'Jul 2023',
    summary: 'Search quality and relevance evaluation for ranking algorithms.',
    highlights: [
      'Evaluated search result pages, queries, webpages, images and videos against user intent and relevance.',
      'Documented detailed rationales for edge-case classifications to improve search accuracy.',
      'Attended weekly briefings on algorithm and policy updates and passed weekly compliance assessments.',
    ],
  },
]

export const education = [
  {
    slug: 'calicut-bsc-physics',
    degree: 'Bachelor of Science in Physics',
    institution: 'University of Calicut, India',
    type: 'Education',
    location: 'Kerala, India',
    start: '2013',
    end: '2016',
    note: 'CGPA: 3.41/4',
    highlights: ['CGPA: 3.41/4'],
  },
]

// Issuers and dates are not on the CV; add them here if wanted.
export const certifications = [
  { slug: 'copilot', title: 'AI Pair Programming with GitHub Copilot' },
  { slug: 'ai-fullstack-internship', title: 'AI Powered Full Stack Development Internship' },
  { slug: 'prompt-engineering', title: 'Prompt Engineering with ChatGPT' },
]
