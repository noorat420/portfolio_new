# CLAUDE.md

Guidance for AI coding agents (Claude Code, Cursor, Copilot, etc.) working on this repository.
Read this file fully before making changes. The active work plan is in `tasks.md`.

## Project overview

Personal portfolio for **Noora T**: Full Stack Developer | AI Evaluation & Data Annotation | Python & React (Kerala, India).

- Frontend only. No backend, no database.
- Two views: the home page (`/`) and an All Projects view (`/projects`). There are **no individual project detail pages**.
- Direction: a **warm editorial** site. It uses cream/sand paper backgrounds, terracotta accents, deep brown ink, large serif headlines, airy spacing and fine botanical/geometric line art.
- The layout follows `docs/reference/layout-reference.jpg`. Copy its proportions and mood, never its text, names, logos, photos or testimonial.
- Content source of truth: Noora's CV (latest copy shipped as `public/NOORA_T_Resume.pdf`).

## Tech stack

| Area | Tool |
|---|---|
| Build | Vite + React 18 (JavaScript, `.jsx`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), tokens in `src/index.css` `@theme` |
| Animation | Framer Motion (`framer-motion`, already installed) |
| Smooth scroll | Lenis |
| Icons | react-icons (Lucide `lu` + Simple Icons `si` sets only) |
| Fonts | Display: Cormorant Garamond (`@fontsource/cormorant-garamond`, 300/400 + italic). Script accent: Sacramento (`@fontsource/sacramento`). Body/UI: `@fontsource-variable/manrope` |
| Routing | Minimal History-API router in `src/router.js` + `src/components/Link.jsx` (no router library) |
| Hosting | Vercel (SPA rewrite in `vercel.json` so `/projects` resolves) |

Do not add other dependencies (UI kits, CSS-in-JS, state libraries, react-router, GSAP, jQuery) without asking first.

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server (http://localhost:5173)
npm run build        # production build to dist/
npm run preview      # serve the production build
npm run lint         # ESLint
npm run format       # Prettier
```

Before finishing any task, run `npm run lint` and `npm run build`. Both must pass with no errors.

## Project structure

```
public/
  favicon.svg
  NOORA_T_Resume.pdf     CV download (exact filename, case-sensitive on Vercel)
  hero.jpg               hero image (profile.heroImage)
  projects/              project images (.webp)
src/
  components/            one component per file, PascalCase.jsx
    art/                 decorative SVG line-art components
  pages/                 HomePage.jsx, ProjectsPage.jsx
  data/                  profile.js, projects.js, skills.js, experience.js, sections.js
  hooks/                 useLenis.js (smooth scroll + scrollToTarget), useActiveSection.js, useFocusTrap.js
  lib/motion.js          shared Framer Motion variants + easing
  router.js              tiny pathname router (ROUTES, useRoute, navigate)
  App.jsx                layout shell: Navbar, current page, Footer
  main.jsx               font imports, root render
  index.css              Tailwind import + @theme tokens + utilities
docs/reference/          the visual reference image(s); not shipped
docs/source-images/      original screenshots the WebP project images were made from; not shipped
```

### Page order

**Home (`/`)**
`Navbar` → `Hero` → split section (`SelectedProjects` left, `Skills` right) → `QuoteBand` → `Journey` (Experience, Education & Certifications) → `Footer` (terracotta contact bar)

**All Projects (`/projects`)**
`Navbar` → page header + `CategoryFilter` → grid of `ProjectCard` → `Footer`

## Design system

### Colour tokens

These values were sampled from the reference image, with terracotta darkened slightly so small cream text on the footer passes WCAG AA. Treat them as fixed and never use raw hex in components.

| Token | Hex | Use |
|---|---|---|
| `cream` | `#F4EEE6` | Page background, card surfaces |
| `sand` | `#E6DDD1` | Tinted bands: hero intro block, quote band, image placeholders |
| `ink` | `#3B2F2A` | Body text and dark headings; muted via opacity (`text-ink/70`); hairlines `border-ink/15` |
| `accent` | `#A9532F` | Terracotta: display wordmark, name, index numbers, eyebrows, links, footer bar, hero disc |
| `accent-deep` | `#8A4126` | Hover/pressed accent, footer bottom strip |
| `sage` | `#6B6B4C` | Olive: second heading colour ("Projects"-style headings), alternating skill icon discs, botanical line art |

- `cream` on `accent` is about 4.6:1 and `cream` on `sage` about 4.7:1, so both pass AA. Keep long body text in `ink`.
- Tailwind's default palette stays cleared (`--color-*: initial`). Only these tokens exist.
- No drop shadows and no gradients. Separate content with hairlines, tone shifts (`cream` / `sand`) and whitespace.

### Typography

- **Cormorant Garamond** (`font-serif`): all headings. Uppercase display, light weight (300 to 400), tight leading (`0.9` to `1.0`). The hero wordmark is huge (`clamp(4rem, 13vw, 11rem)`) and split over two lines. Section headings ("SELECTED / PROJECTS") are about 3 to 4rem.
- **Cormorant Garamond italic**: the quote band text and occasional emphasis.
- **Sacramento** (`font-script`): the hero tagline only, about 2 lines, `text-ink/70`, with a thin hand-drawn underline swash. Never use it for anything that must be read quickly.
- **Manrope** (`font-sans`): body copy, nav, buttons. Labels and eyebrows are uppercase, `text-xs`, tracking `0.2em` to `0.3em` (`.label` utility). Examples are the eyebrow above the wordmark, project names, skill titles and footer headings.
- Body text 15 to 17px, line-height 1.6, max line length about 60ch.

### Reference anatomy (what to reproduce, with Noora's content)

1. **Hero**, two columns on `lg:` and stacked on mobile (image after the text).
   - **Left top:** small sprig icon + accent eyebrow label → huge two-line terracotta serif wordmark → script tagline (2 lines) with an underline swash.
   - **Left bottom:** a full-width `sand` block bleeding to the left edge. It holds "Hello, I'm" (serif, ink) → name in terracotta serif caps → short accent hairline → 3 to 4 line intro (sans, small) → buttons (View Projects, Download CV).
   - **Right:** a tall hero image slot that bleeds to the top, right and bottom edges of the hero. Behind it is a large terracotta disc in the top-right, an olive branch overlapping the corner, and a circular rotating text badge with a 4-point star.
2. **Split section** on `cream` with a vertical hairline between the columns.
   - **Left:** eyebrow "SELECTED" + heading in `sage` + sprig art. Each row has the number (serif, accent), the project name (accent label), a 2-line category (small ink), "View Project →" and a short underline. The image card sits to the right of the text (rounded 8px, about 16:10).
   - **Right:** eyebrow in accent + heading in accent + sun-ray line art. Each item has a filled circle icon (alternating `sage` / `accent`, cream line icon), a label-style title, a 2-line description and hairlines between items.
3. **Quote band**: a `sand` band. On the left is a large terracotta "❝" mark, italic serif quote text and a small-caps attribution with a leading dash. On the right is line-art/illustration of a vase with an olive branch on a plinth, in front of a `sage` half-disc and arch. Decorative only.
4. **Footer**: an `accent` bar in three columns separated by thin cream hairlines.
   - **Column 1:** eyebrow + serif heading + 2-line invitation.
   - **Column 2:** contact list with outline icons (mail, phone, location).
   - **Column 3:** a "connect" label + outline-circle social icons (GitHub, LinkedIn) + Download CV, with sprig line art at the far right.

### Signature patterns

- **Numbered editorial rows**: as in the anatomy above; rows are separated by hairlines.
- **Image slots**: `ImageSlot` shows the image when `src` is set. When `src` is `null`, it shows a `sand` box with fine line art, an optional watermark, and a visible `TODO: Replace with …` caption. Always keep the aspect ratio so swapping in a real image does not shift layout.
- **Line art**: thin-stroke inline SVGs (`stroke="currentColor"`, 1 to 1.25px) in `src/components/art/`: `Sprig`, `OliveBranch`, `SunRays`, `Swash`, `Star4`, `VaseScene`. Always `aria-hidden="true"` and `pointer-events-none`. Original drawings only; never trace the reference.
- **Rotating badge**: `CircleBadge` shows circular text on an SVG `textPath` (from data) around a 4-point star. It rotates slowly (40s per turn) and is static under reduced motion.
- **Shapes**: the terracotta hero disc and the sage half-disc/arch in the quote band are CSS shapes (`rounded-full` / `rounded-t-full`), not images.
- **Buttons**: `Button` with `variant="primary"` (solid accent, cream text), `variant="outline"` (1px accent border) or `variant="link"` ("View Project →" style). Square-ish 2 to 4px radius. The Download CV button is a `Button` with `href={profile.resume}` and `download`.
- **Footer**: as in the anatomy above, with the copyright on an `accent-deep` strip.

### Layout and responsiveness

- Max width `1280px` to `1440px`, centered (`.shell`). Side padding `px-5` (mobile) to `px-16` (desktop).
- Mobile-first: base styles for 360px, then `sm:` `md:` `lg:` `xl:`.
- Home split: one column on mobile and tablet (projects, then skills). From `lg:` it becomes two columns (`lg:grid-cols-12`, projects about 7 cols, skills about 5 cols).
- Skills: the 10 items sit in a 2-column sub-grid (`sm:grid-cols-2`) so the skills column height roughly matches the 3 project rows.
- Never allow horizontal scrolling at any width. Test at 360, 768, 1024 and 1440px.

## Coding conventions

### Content is data

- All copy, links, projects, skills, experience, education and certifications live in `src/data/*.js`.
- Components never hard-code copy that belongs in data. Adding a project or skill means editing only the data file.
- `projects.js`: each project has `slug`, `title`, `category`, `featured` (bool), `featuredOrder`, `summary`, `highlights[]`, `stack[]`, `image` (path or `null`), `imageAlt`, `imagePosition` (CSS object-position for the 16:10 crop), `liveUrl`, `repoUrl`. The home page shows `featured` projects sorted by `featuredOrder` (currently 2, max 3; never render an empty slot). `/projects` shows all of them, and the filter categories come from the data.
- Missing values are `null` and the UI hides that part. Never render a broken link or empty image.

### Components

- `export default function Name() {}`, one component per file, `PascalCase.jsx`.
- Destructure props in the signature. Keep components under about 150 lines; extract sub-components when larger.
- Style with Tailwind classes only. Custom CSS goes in `index.css` as a named utility. Inline `style` only for dynamic motion values.

### Routing

- `src/router.js` exposes `ROUTES`, `useRoute()` (current normalized pathname) and `navigate(to)`; `src/components/Link.jsx` renders `<a href>` and calls `navigate` on plain clicks. `Button` accepts `to` for internal routes. It listens to `popstate` for back/forward.
- Links from `/projects` to home sections use `/#work`, `/#skills` etc. On arriving at home with a hash, scroll to that section.
- `vercel.json` rewrites all paths to `/index.html` so a direct load of `/projects` works.

### Animation rules (Framer Motion)

- Shared variants and the easing `[0.22, 1, 0.36, 1]` live in `src/lib/motion.js`. Durations 0.4 to 0.9s; calm, never bouncy.
- Hero: staggered entrance on load (tagline → name → subtitle → intro → buttons → image).
- Scroll reveals on sections, project rows, skill items and journey items use `whileInView` with `viewport={{ once: true, amount: 'some' }}`. Stagger children lightly (0.05 to 0.1s).
- Hover: subtle `y` lift, underline grow or arrow nudge on links and buttons. Pointer devices only.
- Animate only `opacity` and `transform`.
- **Reduced motion**: every animated component checks `useReducedMotion()`. When reduced, there are no transforms or stagger (content renders visible immediately, opacity fade at most) and Lenis is disabled.

### Accessibility (required)

- One `<h1>` per view (hero name on `/`, page title on `/projects`). Sections use `<section id>` with an `<h2>`.
- Landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Every real image has meaningful `alt`; placeholders and line art are `aria-hidden` (the TODO caption is plain text).
- Icon-only links need `aria-label`. External links use `target="_blank" rel="noopener noreferrer"`.
- Visible focus ring: `focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2`.
- Category filter buttons use `aria-pressed`. The mobile menu traps focus and closes on Esc.

### Performance

- Images: WebP, max 1600px wide, under 200KB, `loading="lazy"` below the fold, explicit `width`/`height` or aspect-ratio.
- Import only the font weights/axes in use.
- Target: initial JS under 200KB gzipped, LCP under 2.5s, Lighthouse 90+ in all categories.

## Privacy and content rules

- Contact details allowed on the site: `noora_thanari@outlook.com`, `+91 9020216459 (India)` (footer/contact only), location "Kerala, India", GitHub `https://github.com/noorat420`, LinkedIn `https://www.linkedin.com/in/noora-t/`, portfolio URL.
- Do not invent projects, employers, metrics, testimonials or certifications. The quote band uses Noora's own statement (marked DRAFT in data) and never a fake client quote.
- Missing data gets a clear `TODO:` in the data file and is mentioned in your summary.
- Do not copy text, names, images or branding from the reference image.

## Git conventions

- Branch per task: `feature/<short-name>` or `feature/PORT-12-hero-section` when a Jira key exists.
- Conventional Commits: `feat(hero): add editorial hero with image slot`, `fix(nav): close menu on route change`.
- Keep commits small and focused. Never commit `dist/`, `node_modules/` or `.env`.

## Definition of done (every task)

- [ ] Matches the reference layout and this file's design system
- [ ] Works at 360px, 768px, 1024px and 1440px with no horizontal scroll
- [ ] Keyboard accessible, reduced motion handled
- [ ] Content comes from `src/data/`
- [ ] `npm run lint` and `npm run build` pass, no console errors or warnings
- [ ] `tasks.md` checkbox ticked, plus a summary of changes and any `TODO:` items

## Deployment

- Vercel auto-deploys `main`; pull requests get preview URLs.
- Build `npm run build`, output `dist`, framework preset Vite. `vercel.json` holds the SPA rewrite.

## When unsure

Ask before adding a dependency, changing tokens or fonts, changing section order, deleting assets, or restructuring folders.
Otherwise choose the simplest option that keeps the design consistent, and note the decision in your summary.
