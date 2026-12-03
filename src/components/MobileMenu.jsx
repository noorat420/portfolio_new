import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { LuMenu, LuX } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import { navigation } from '../data/sections.js'
import useFocusTrap, { unlockScroll } from '../hooks/useFocusTrap.js'
import { EASE } from '../lib/motion.js'
import Button from './Button.jsx'
import Link from './Link.jsx'
import Sprig from './art/Sprig.jsx'

const MENU_ID = 'mobile-menu'

// Below 1024px: a menu button that opens a full-screen cream overlay with
// large numbered serif links. Closes on link click, Esc or the close button.
// While open, page scroll is locked and Tab / Shift+Tab cycle inside it.
// Portalled to <body> so the navbar's backdrop blur can't confine it.
export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const panelRef = useRef(null)
  const close = useCallback(() => setOpen(false), [])

  useFocusTrap(panelRef, open, close)

  // Close if the viewport grows to desktop width while open.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onChange = (event) => event.matches && close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [close])

  // Runs before <Link> navigates: unlock first (restarts Lenis) so the smooth
  // scroll to the section can run, then close the overlay.
  const beforeNavigate = () => {
    unlockScroll()
    close()
  }

  const itemMotion = (i) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: EASE, delay: 0.1 + i * 0.06 },
        }

  return (
    <>
      <button
        type="button"
        aria-label={navigation.menuLabel}
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen(true)}
        className="focus-ring flex size-10 shrink-0 items-center justify-center rounded-btn border border-accent/50 text-accent transition-colors duration-300 ease-calm hover:bg-accent hover:text-cream lg:hidden"
      >
        <LuMenu aria-hidden="true" className="size-5" />
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              id={MENU_ID}
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={navigation.menuLabel}
              className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-cream text-ink lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE }}
            >
              <div className="shell flex h-20 shrink-0 items-center justify-between border-b hairline">
                <span className="heading text-2xl text-accent">{profile.name}</span>
                <button
                  type="button"
                  aria-label={navigation.closeLabel}
                  onClick={close}
                  className="focus-ring flex size-10 items-center justify-center rounded-btn border border-accent/50 text-accent transition-colors duration-300 ease-calm hover:bg-accent hover:text-cream"
                >
                  <LuX aria-hidden="true" className="size-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center py-10">
                <Sprig className="absolute right-5 bottom-6 size-24 text-sage/40" />
                <ul>
                  {navigation.links.map(({ id, label, href }, i) => (
                    <motion.li key={id} className="border-b hairline" {...itemMotion(i)}>
                      <Link
                        to={href}
                        onClick={beforeNavigate}
                        className="focus-ring group flex items-baseline gap-5 py-5"
                      >
                        <span className="font-serif text-xl text-accent">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="heading text-5xl transition-colors duration-300 ease-calm group-hover:text-accent sm:text-6xl">
                          {label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div className="shell shrink-0 pb-10" {...itemMotion(navigation.links.length)}>
                <Button
                  href={profile.resume}
                  download={profile.resumeFileName}
                  className="w-full"
                >
                  {navigation.resumeLabel}
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
