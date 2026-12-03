import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion.js'

// Row of toggle buttons ("All" + one per category). The active button gets a
// terracotta pill that slides between buttons (shared layoutId); under reduced
// motion it simply switches. `value` is null for "All".
export default function CategoryFilter({ categories, value, onChange, allLabel, label }) {
  const reduceMotion = useReducedMotion()
  const options = [{ key: 'all', label: allLabel, value: null }].concat(
    categories.map((category) => ({ key: category, label: category, value: category })),
  )

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`focus-ring label relative h-10 rounded-full border px-5 transition-colors duration-300 ease-calm ${isActive ? 'border-accent text-cream' : 'border-ink/20 text-ink/75 hover:border-accent hover:text-accent'}`}
          >
            {isActive && (
              <motion.span
                aria-hidden="true"
                layoutId={reduceMotion ? undefined : 'category-filter-pill'}
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
