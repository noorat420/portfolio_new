// Layout shell: Navbar, the current page, Footer. Page content and section
// order live in src/pages/ (see claude.md > Page order).
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import { navigation } from './data/sections.js'
import useLenis from './hooks/useLenis.js'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import { ROUTES, useRoute } from './router.js'

const PAGES = {
  [ROUTES.home]: HomePage,
  [ROUTES.projects]: ProjectsPage,
}

export default function App() {
  useLenis()
  const path = useRoute()
  // Unknown paths fall back to the home page.
  const Page = PAGES[path] ?? HomePage

  return (
    <>
      {/* Target for "Back to top" links on every page */}
      <div id="top" aria-hidden="true" />
      {/* First Tab stop: jumps keyboard users past the navbar. Lenis handles the
          scroll; focus is moved here because it prevents the default jump. */}
      <a
        href="#main"
        onClick={() => document.getElementById('main')?.focus({ preventScroll: true })}
        className="label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-btn focus:bg-accent focus:px-5 focus:py-3 focus:text-cream focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        {navigation.skipLabel}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Page />
      </main>
      <Footer />
    </>
  )
}
