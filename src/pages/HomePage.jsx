// Home ("/"): Hero → Projects/Skills split → QuoteBand → Journey.
// The Navbar and the terracotta Footer (id="contact") live in App.
import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Journey from '../components/Journey.jsx'
import QuoteBand from '../components/QuoteBand.jsx'
import SelectedProjects from '../components/SelectedProjects.jsx'
import Skills from '../components/Skills.jsx'
import { profile } from '../data/profile.js'
import { scrollToTarget } from '../hooks/useLenis.js'

export default function HomePage() {
  useEffect(() => {
    document.title = profile.siteTitle
    // Direct load of "/#skills" etc.: land on the section under the navbar.
    if (window.location.hash) requestAnimationFrame(() => scrollToTarget(window.location.hash))
  }, [])

  return (
    <>
      <Hero />

      <div className="shell grid gap-20 py-20 lg:grid-cols-12 lg:gap-0 lg:py-28">
        <SelectedProjects className="lg:col-span-7 lg:pr-12 xl:pr-16" />
        <Skills className="hairline lg:col-span-5 lg:border-l lg:pl-12 xl:pl-16" />
      </div>

      <QuoteBand />
      <Journey />
    </>
  )
}
