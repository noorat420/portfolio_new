import { useEffect, useState } from 'react'

// Returns the id of the section currently crossing the middle of the viewport,
// or null when none is (e.g. while the hero is in view).
// Uses one IntersectionObserver with a zero-height band at 45% from the top.
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target
          if (entry.isIntersecting) setActiveId(id)
          else setActiveId((current) => (current === id ? null : current))
        }
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])

  return activeId
}
