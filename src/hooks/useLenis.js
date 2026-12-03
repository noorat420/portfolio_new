import { useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect } from 'react'

// Height of the fixed navbar (h-20). Anchor targets land just below it.
export const NAV_OFFSET = 80

let lenis = null

// The running Lenis instance, or null (reduced motion, or not mounted yet).
export const getLenis = () => lenis

const MAX_CORRECTIONS = 3
const isOff = (element) => Math.abs(element.getBoundingClientRect().top - NAV_OFFSET) > 1

// Scroll to an in-page target ('#work' or an element). Uses Lenis when it is
// running, otherwise native scrolling (CSS scroll-margin handles the offset).
//
// Sections below the fold use content-visibility: auto, so their heights are
// estimates until they render. Rendering during the scroll can move the
// target, so after landing we re-check and correct (quickly) until it sits
// exactly under the navbar.
export function scrollToTarget(target, attempt = 0) {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return false
  const canCorrect = attempt < MAX_CORRECTIONS

  if (lenis) {
    // Re-measure first: after a route change Lenis may still hold the previous
    // page's (shorter) scroll limit and would clamp the scroll to it.
    if (attempt === 0) lenis.resize()
    lenis.scrollTo(element, {
      offset: -NAV_OFFSET,
      ...(attempt > 0 && { duration: 0.4 }),
      onComplete: () => canCorrect && isOff(element) && scrollToTarget(element, attempt + 1),
    })
  } else {
    element.scrollIntoView()
    requestAnimationFrame(() =>
      requestAnimationFrame(
        () => canCorrect && isOff(element) && scrollToTarget(element, attempt + 1),
      ),
    )
  }
  return true
}

// Starts Lenis smooth scrolling on mount and routes every same-page "#id"
// link through lenis.scrollTo() with the navbar offset. Does nothing when the
// visitor prefers reduced motion, so the browser's native scrolling is used.
export default function useLenis() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined

    lenis = new Lenis({ autoRaf: true, duration: 1.1 })

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href^="#"]')
      if (!link || link.hasAttribute('download')) return
      const href = link.getAttribute('href')
      if (href.length < 2) return
      if (scrollToTarget(href)) {
        event.preventDefault()
        history.pushState(null, '', href)
      }
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      lenis.destroy()
      lenis = null
    }
  }, [reduceMotion])
}
