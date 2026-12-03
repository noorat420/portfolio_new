# Noora T — Portfolio

Personal portfolio for Noora T: Full Stack Developer | AI Evaluation & Data Annotation | Python & React.

A warm editorial design with two views: the home page (`/`) and an All Projects page (`/projects`).
Built with Vite, React 18, Tailwind CSS v4 and Framer Motion, and deployed on Vercel.

See [claude.md](claude.md) for the design system, file layout and coding conventions, and [tasks.md](tasks.md) for the redesign plan.

## Getting started

```bash
npm install          # install dependencies
npm run dev          # start dev server (http://localhost:5173)
npm run build        # production build to dist/
npm run preview      # serve the production build locally
npm run lint         # ESLint
npm run format       # Prettier
```

No environment variables are needed.

## Updating content

All text, links and images come from `src/data/`, so content changes never touch components.

| To change | Edit |
| --- | --- |
| Name, intro, contact details, hero image, CV path | `src/data/profile.js` |
| Projects (add a third featured one with `featured: true, featuredOrder: 3`) | `src/data/projects.js` |
| The 10 skills | `src/data/skills.js` |
| Experience, education, certifications | `src/data/experience.js` |
| Headings, labels, quote, footer text | `src/data/sections.js` |

Files in `public/`:

- `hero.jpg`: hero image
- `projects/*.webp`: project screenshots (WebP, max 1600px wide, under 200KB)
- `NOORA_T_Resume.pdf`: the CV download
