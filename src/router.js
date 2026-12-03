// Tiny History-API router for the two views: "/" and "/projects".
// No router library (see claude.md > Routing). Use <Link to> for internal
// navigation and useRoute() to read the current path.
import { useSyncExternalStore } from 'react'
import { getLenis, scrollToTarget } from './hooks/useLenis.js'

export const ROUTES = { home: '/', projects: '/projects' }

const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

// "/projects/" and "/projects" are the same route.
const normalize = (path) => path.replace(/\/+$/, '') || '/'

const getPath = () => normalize(window.location.pathname)

// Current normalized pathname; re-renders on navigate() and back/forward.
export function useRoute() {
  return useSyncExternalStore(subscribe, getPath)
}

function scrollToTop() {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

// Navigate to an internal URL such as "/projects" or "/#work".
// Same page + hash: smooth-scroll to the section.
// New page: swap the view, then jump to the hash target or the top.
export function navigate(to) {
  const url = new URL(to, window.location.origin)
  const path = normalize(url.pathname)

  if (path === getPath()) {
    if (url.hash && scrollToTarget(url.hash)) history.pushState(null, '', url.hash)
    else scrollToTop()
    return
  }

  history.pushState(null, '', `${path}${url.hash}`)
  listeners.forEach((listener) => listener())

  // Wait two frames so the new page has rendered before scrolling.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (!url.hash || !scrollToTarget(url.hash)) scrollToTop()
    }),
  )
}
