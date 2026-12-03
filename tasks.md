# tasks.md: Warm editorial redesign

Plan for moving the portfolio from the dark "cinematic" design to the warm editorial layout in `docs/reference/layout-reference.jpg`, with real CV content.
Rules, tokens and the reference breakdown are in `claude.md`. Tick boxes as work lands. Each phase should end with `npm run lint` + `npm run build` passing.

---

## Phase 0: Decisions and inputs

Done:

- [x] Reference image saved to `docs/reference/layout-reference.jpg`
- [x] Palette sampled from the reference (cream / sand / ink / terracotta / terracotta-deep / sage), see `claude.md`
- [x] DocAppointment live URL is `https://doctor-appoinment-booking-system-blue.vercel.app/` (confirmed by the updated CV)
- [x] LinkedIn `noora-t` confirmed by the CV
- [x] Fonts approved: Cormorant Garamond (display) + Sacramento (script tagline) + Manrope (body)
- [x] Routing approved: tiny in-house History-API router + `vercel.json` rewrite (no `react-router-dom`)
- [x] Hero wordmark approved: eyebrow "Developer portfolio", wordmark **FULL / STACK**
- [x] Quote band approved: Noora's own statement (draft below), no testimonial
- [x] GitHub is `https://github.com/noorat420`
- [x] Old projects (Mall Mira, Cuteora, Admin Dashboard) are removed from the site entirely
- [x] Featured projects: **only 2 for now** (Meherzel, DocAppointment). The third is added later by editing `projects.js` only

Still open:

- [x] ~~Checkpoint commit~~ skipped at your request (no commits by Claude); you commit when ready
- [x] Rotating badge text: using the draft "DEVELOPER · AI EVALUATOR ·"
- [x] Quote text: using the draft (marked DRAFT in `sections.js`; edit any time) "I build software the way I evaluate it: carefully, against the guideline, with the user's intent in mind." Attribution: "Noora T"
- [x] Corrected CV received (Meherzel listed once)
- [x] Portfolio URL: https://portfolio-new-umber-two.vercel.app (footer, canonical, og:url)
- [x] Old `hero-loop.mp4` + `hero-poster.webp` deleted (by you)

## Phase 1: Foundations

- [x] Install `@fontsource/cormorant-garamond` (300, 400, 400-italic) and `@fontsource/sacramento`; update imports in `src/main.jsx`; drop JetBrains Mono (uninstalled)
- [x] `src/index.css`: warm tokens (`cream`, `sand`, `ink`, `accent`, `accent-deep`, `sage`), `--font-serif` / `--font-script` / `--font-sans`, `.display` / `.heading` / `.label` / `.shell` / `.hairline` / `.focus-ring` utilities, `animate-spin-slow`; `color-scheme: light`; grain overlay removed (old `.title` / `.outline-text` utilities dropped)
- [x] Corrected CV in `public/NOORA_T_Resume.pdf` (renamed from `NOORA .T_ Resume.pdf`); `profile.resume` updated
- [x] `src/lib/motion.js`: `EASE`, `VIEWPORT`, `fadeUp` / `fadeIn` / `settle` / `stagger` / `heroSequence`, hooks `useReveal`, `useEntrance`, `useVariants`, `useHoverLift` (all reduced-motion aware)
- [x] `src/router.js` (`ROUTES`, `useRoute`, `navigate` with hash scroll) + `src/components/Link.jsx` + `vercel.json` SPA rewrite
- [x] `src/pages/HomePage.jsx` (temporarily renders the old sections), `src/pages/ProjectsPage.jsx` (shell); `src/App.jsx` slimmed to Navbar + page + Footer
- [x] `Button.jsx`: `primary` / `outline` / `inverse` / `link` variants, `to` (internal route) / `href` / `download` / `external`, icon nudge on hover

## Phase 2: Data (from the updated CV)

- [x] `profile.js`
  - Identity: name "Noora T", greeting "Hello, I'm", subtitle "Full Stack Developer | AI Evaluation & Data Annotation | Python & React"
  - Hero copy: wordmark lines + eyebrow + script tagline ("Building thoughtful web systems & AI-ready products.") + badge text; intro (2–3 lines: full-stack engineering, AI/agentic workflows, data and search evaluation)
  - Contact: email, phone `+91 9020216459 (India)`, location "Kerala, India", socials (GitHub, LinkedIn), `portfolioUrl` (TODO)
  - `resume`, `heroImage: null` + `heroImageAlt`
- [x] `projects.js` (fields: `slug`, `title`, `category`, `categoryLines`, `featured`, `featuredOrder`, `summary`, `highlights[]`, `stack[]`, `image`, `imageAlt`, `liveUrl`, `repoUrl`)
  - [x] 01 **Meherzel**: jewelry e-commerce & WhatsApp commerce. Django 6, PostgreSQL, HTMX, Alpine.js, Tailwind CSS. Wishlist, WhatsApp order generation, CSRF/honeypot/`django-ratelimit`, Unfold admin with Owner/Staff RBAC, 2FA (`django-otp`), lockout (`django-axes`), stock deduction on confirmation. Live: https://meherzel.onrender.com/
  - [x] 02 **DocAppointment**: clinic booking. Flask, PostgreSQL (Neon), React 19, Tailwind CSS, Twilio WhatsApp. Three role portals, JWT + per-role guards, concurrency-safe booking, clinic timezone, `Flask-Limiter`, Alembic, `pytest`, WhatsApp confirmations/cancellations + signed status webhooks + OTP password reset, React Hook Form + Zod, bulk slot tool. Deployed on Render / Vercel / Neon
  - [x] Remove Mall Mira, Cuteora and Admin Dashboard
  - [x] No third entry yet. The UI renders 1 to 3 featured projects from data, with no empty slot shown. Numbering (`01`, `02`, …) is derived from the order
- [x] `skills.js`: the 10 core skills (`title`, `description`, `icon` with Lucide names) exactly as in the brief. The sage/terracotta disc colour is decided in `SkillItem`, not stored in data
- [x] `experience.js`
  - [x] Roles: Freelance Web Developer (Remote), May 2026 – Present; Full Stack Developer Intern (Remote), Upcode Software Labs, May 2025 – Jan 2026; Data Annotator (Part-Time, Remote), Telus AI Digital Solutions, Jul 2023 – Jul 2024; Search Engine Evaluator (Part-Time / Remote), Centific (OneForma), Mar 2019 – Jul 2023. Each has 3–5 condensed highlights
  - [x] `education`: B.Sc. Physics (2016), University of Calicut, India, CGPA 3.41/4 (start/end 2013–2016 kept from the earlier CV)
  - [x] `certifications`: AI Pair Programming with GitHub Copilot; AI Powered Full Stack Development Internship; Prompt Engineering with ChatGPT
- [x] `sections.js`: eyebrows/headings ("Selected / Projects", "What I do / Skills", "Journey"), quote band, nav links, footer copy ("Let's build / together" or similar, plus the invitation line), button labels. Old exports the legacy components still need sit in a marked LEGACY block (delete in Phase 5)
- [x] Temporary `HomePage`: dropped the old Hero, HeroBand and About (they read removed profile fields); it shows Work, Experience and Contact until Phase 3

## Phase 3: Home page

- [x] `Navbar.jsx` + `MobileMenu.jsx`: light palette, links (Projects, Skills, Journey, Contact), Download CV; work on both routes; the menu closes when a link is used
- [x] `Hero.jsx` (wordmark block + sand intro block, `<h1>` = name) + `HeroMedia.jsx` (disc, arched image frame, olive branch, badge). The sand block lives in Hero, not a separate HeroIntro
- [x] `ImageSlot.jsx`: real image, or a sand placeholder with line art, watermark and a visible `TODO: Replace with …` caption; fixed aspect ratio
- [x] `CircleBadge.jsx`: SVG textPath + star, slow rotation, static under reduced motion
- [x] Line art in `src/components/art/`: `Sprig`, `OliveBranch`, `SunRays`, `Swash`, `Star4`, `VaseScene`
- [x] `SelectedProjects.jsx` + `ProjectRow.jsx`: numbered rows, image card right of the text, "View Project →" (live link), "View All Projects" link to `/projects`
- [x] `Skills.jsx` + `SkillItem.jsx`: 10 items in a 2-column sub-grid with alternating sage/terracotta icon discs and hairlines; height balanced against the project rows (2 now, 3 later; check both)
- [x] Split wrapper: `lg:grid-cols-12` (7 / 5) with a vertical hairline; stacked below `lg` (in `HomePage.jsx`)
- [x] `QuoteBand.jsx`: sand band, terracotta quote mark, italic serif text, attribution, `VaseScene` + sage arch; art shown from `lg` only
- [x] `Journey.jsx` + `TimelineItem.jsx`: Experience (left, 4 roles) and Education & Certifications (right)
- [x] `Footer.jsx` (rewrite): three-column terracotta bar, contact list with icons, social circles, Download CV, sprig, copyright strip; 2 columns at `md`, 3 at `lg`
- [x] Motion: hero entrance stagger; `whileInView` reveals (`once: true, amount: 'some'`) on sections, rows, skills, journey items; hover on links/buttons; `useReducedMotion()` everywhere
- [x] Shared pieces: `SectionHeading.jsx` (eyebrow + serif h2 + art), `Icon.jsx` (Lucide names from data), `.pl-shell` / `.focus-ring-light` utilities
- [x] Fix: Lenis re-measures before programmatic scrolls (nav links from `/projects` to `/#section` now land correctly)
- [x] Verified with Playwright at 390 / 768 / 1024 / 1440px: no horizontal overflow, no console errors; routing, back button, deep links and CV download work

## Phase 4: All Projects page (`/projects`)

- [x] `ProjectsPage.jsx`: `<h1>`, intro line, back-to-home link
- [x] `CategoryFilter.jsx`: "All" + categories from data, `aria-pressed`, animated active state. Shown only when projects.js has 2+ categories (both projects are 'Full stack' today); tested with a temporary second category
- [x] `ProjectCard.jsx`: image slot, title, category, summary, stack, live/repo links, highlights and stack tags (restyled `Tag.jsx`)
- [x] `AnimatePresence` + `layout` filtering (reduced-motion safe)
- [x] Direct load of `/projects` works in `npm run preview`
- [x] Direct load of `/projects` (and `/projects/`) works on the live Vercel site

## Phase 5: Cleanup

- [x] Deleted 17 old components (`About`, `AccentPeriod`, `AccordionRow`, `BrowserFrame`, `Contact`, `ContactRow`, `Experience`, `Hairline`, `HeroBand`, `HeroCycleProvider`, `HeroVisual`, `OutlineWordmark`, `ProjectDetail`, `RevealLines`, `SectionHeader`, `Stats`, `Work`) + `components/.gitkeep`
- [x] Deleted hooks `useHeroCycle.js`, `useMediaQuery.js`; kept `useActiveSection`, `useFocusTrap`, `useLenis`
- [x] Deleted `src/assets/profile.webp` (and the now-empty `src/assets/`), `.env.example` (no env vars anymore)
- [x] Removed the LEGACY block and `navigation.cta` from `sections.js`
- [x] `README.md` rewritten; `claude.md` file layout updated
- [x] Verified: lint + build pass, import trace shows no unused files, Playwright checks pass
- [x] CV filename case recorded in git: `public/NOORA_T_Resume.pdf` staged with the corrected content (old `Noora_T_Resume.pdf` staged as deleted)

## Phase 6: QA

- [x] 390 / 768 / 1024 / 1440px (both pages): no horizontal scroll, no console errors; hero disc + arch, badge and skills column checked in screenshots
- [x] Keyboard pass: logical Tab order, visible focus ring on every control (terracotta on cream/sand, cream on the footer); new "Skip to content" link; mobile menu traps focus, Esc closes and returns focus
- [x] Reduced motion: screenshots taken with reduced motion show all content; badge static (`motion-reduce:animate-none`); Lenis off (`useLenis`)
- [x] Download CV: `/NOORA_T_Resume.pdf` serves the PDF (200, 177 KB) from the navbar, hero, mobile menu and footer
- [x] External links open in a new tab with "(opens in a new tab)" in their accessible names; live sites and GitHub links return 200 (LinkedIn blocks automated checks, verify by hand)
- [x] Meta description, Open Graph/Twitter tags, `robots.txt`; hero image preloaded
- [x] Contrast fixes: outline buttons and the Education year use `accent-deep` (accent on sand was 3.9:1)
- [x] Lighthouse (local production preview):
  - Home desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100 (LCP 0.6 s, CLS 0)
  - Home mobile: Performance 77–92 (varies run to run with machine load), Accessibility 100, Best Practices 100, SEO 100 (LCP 3.0 s, CLS 0)
  - /projects mobile: Performance 91, Accessibility 100, Best Practices 100, SEO 100
- [ ] Mobile LCP target (< 2.5 s) not met: 84% of it is waiting for the JS bundle to run (client-rendered SPA on throttled mobile CPU). Options, if wanted: prerender the HTML at build time (biggest win), or trim Framer Motion with `LazyMotion`
- [ ] Optional: responsive `srcset` (800w + 1600w) for project images (saves ~50 KB each on phones)
- [x] After deploying: canonical + og:url, og:image (`public/og-image.jpg`, 1200×630 from the live hero), `sitemap.xml`, robots.txt Sitemap line; live site passes the routing, deep-link and CV checks
- [x] `npm run lint` and `npm run build` pass

## Waiting on Noora (swap-in later)

- [x] Hero image → `public/hero.jpg` (TODO: larger export, current file is 446×250)
- [x] Corrected CV PDF
- [x] Project images → `public/projects/meherzel.webp` (67 KB), `docappointment.webp` (60 KB); originals in `docs/source-images/`
- [x] New favicon (`public/favicon.svg`: terracotta tile, cream serif N)
- [ ] Third featured project (later): title, stack, summary, links, image
- [x] Portfolio URL
