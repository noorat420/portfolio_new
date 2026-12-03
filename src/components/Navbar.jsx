import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { navigation } from '../data/sections.js'
import useActiveSection from '../hooks/useActiveSection.js'
import { EASE } from '../lib/motion.js'
import { ROUTES, useRoute } from '../router.js'
import Button from './Button.jsx'
import Link from './Link.jsx'
import MobileMenu from './MobileMenu.jsx'

const SCROLL_THRESHOLD = 24
const SECTION_IDS = navigation.links.map((link) => link.id)

function useScrolledPast(threshold) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

// Fixed top bar on a translucent cream background: serif name on the left,
// section links (from 1024px) and Download CV on the right. A hairline
// appears once the page scrolls. Links use "/#id" so they work from
// /projects too; on /projects the Projects link is shown as current.
export default function Navbar() {
  const route = useRoute()
  const isHome = route === ROUTES.home
  const scrolled = useScrolledPast(SCROLL_THRESHOLD)
  // Re-observe when returning to the home page (sections mount again).
  const observedId = useActiveSection(isHome ? SECTION_IDS : [])
  const activeId = isHome ? observedId : route === ROUTES.projects ? 'projects' : null
  const reduceMotion = useReducedMotion()

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-40 border-b bg-cream/90 backdrop-blur-md transition-colors duration-500 ease-calm ${scrolled ? 'hairline' : 'border-transparent'}`}
      initial={reduceMotion ? false : { y: '-100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <nav aria-label="Primary" className="shell flex h-20 items-center justify-between gap-6">
        <Link
          to={ROUTES.home}
          className="focus-ring heading text-2xl text-accent transition-colors duration-300 ease-calm hover:text-accent-deep"
        >
          {profile.name}
        </Link>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.links.map(({ id, label, href }) => {
              const isActive = activeId === id
              return (
                <li key={id}>
                  <Link
                    to={href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`focus-ring label relative block py-2 transition-colors duration-300 ease-calm hover:text-accent ${isActive ? 'text-accent' : 'text-ink/75'}`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-calm motion-reduce:transition-none ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            {/* Wrapper carries the responsive display: Button's own inline-flex
                would override a `hidden` class passed to it. */}
            <span className="hidden sm:block">
              <Button href={profile.resume} download={profile.resumeFileName} size="sm">
                {navigation.resumeLabel}
              </Button>
            </span>
            <MobileMenu />
          </div>
        </div>
      </nav>
    </motion.header>
  )
}
