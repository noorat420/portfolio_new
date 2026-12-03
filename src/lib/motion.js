// Shared Framer Motion settings (see claude.md > Animation rules).
// Components use the hooks below so reduced motion is handled in one place.
import { useReducedMotion } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

// Scroll reveals play once, as soon as any part of the element is visible.
export const VIEWPORT = { once: true, amount: 'some' }

// --- Variants -------------------------------------------------------------

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
}

// Media (hero image, project cards): a gentle settle from slightly larger.
export const settle = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
}

// Parent variant that staggers its children's `hidden` → `visible`.
export const stagger = (step = 0.08, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: step, delayChildren: delay } },
})

// Hero load sequence: tagline → name → subtitle → intro → buttons → image.
// Kept short: the intro paragraph is the mobile LCP element, so a long
// stagger delays the page's measured load time.
export const heroSequence = stagger(0.08, 0.05)

// Reduced motion: no transforms, no stagger, a short fade at most.
const reducedVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

// --- Hooks ----------------------------------------------------------------

// Variants for a child inside a staggered parent: `variants={useVariants(fadeUp)}`.
export function useVariants(variants = fadeUp) {
  const reduce = useReducedMotion()
  return reduce ? reducedVariants : variants
}

// Props for an element that reveals itself on scroll:
//   <motion.section {...useReveal()}>   or   useReveal(stagger(0.1))
export function useReveal(variants = fadeUp) {
  const reduce = useReducedMotion()
  return {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: VIEWPORT,
    variants: reduce ? reducedVariants : variants,
  }
}

// Props for above-the-fold content that animates on load instead of on scroll.
export function useEntrance(variants = heroSequence) {
  const reduce = useReducedMotion()
  return {
    initial: 'hidden',
    animate: 'visible',
    variants: reduce ? reducedVariants : variants,
  }
}

// Subtle hover lift for cards and links on pointer devices.
export function useHoverLift(distance = -3) {
  const reduce = useReducedMotion()
  return reduce
    ? {}
    : { whileHover: { y: distance }, transition: { duration: 0.3, ease: EASE } }
}
