import { useEffect } from 'react'
import { getLenis } from './useLenis.js'

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'

// Blocks both native scrolling and Lenis (which listens to wheel/touch itself).
export const lockScroll = () => {
  document.documentElement.style.overflow = 'hidden'
  getLenis()?.stop()
}

export const unlockScroll = () => {
  document.documentElement.style.overflow = ''
  getLenis()?.start()
}

// While `active`: locks page scroll, moves focus into `ref`, keeps Tab and
// Shift+Tab cycling inside it, and calls `onEscape` on Esc. When it ends,
// scroll is unlocked and focus returns to the element that opened it.
export default function useFocusTrap(ref, active, onEscape) {
  useEffect(() => {
    if (!active || !ref.current) return undefined
    const container = ref.current
    const trigger = document.activeElement
    const focusables = () => [...container.querySelectorAll(FOCUSABLE)]

    lockScroll()
    focusables()[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onEscape()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const inside = container.contains(document.activeElement)
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      unlockScroll()
      trigger?.focus?.({ preventScroll: true })
    }
  }, [ref, active, onEscape])
}
