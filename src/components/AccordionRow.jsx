import { motion, useReducedMotion } from 'framer-motion'
import { LuPlus } from 'react-icons/lu'
import Tag from './Tag.jsx'

const EASE = [0.22, 1, 0.36, 1]

// One row of a hairline accordion: index | big title | Tag | plus icon.
// Controlled: the parent holds the open id so only one row is open at a time.
// The panel stays in the DOM (hidden) so aria-controls always resolves.
export default function AccordionRow({ id, index, title, tag, isOpen, onToggle, children }) {
  const reduceMotion = useReducedMotion()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`
  const number = String(index).padStart(2, '0')

  return (
    <div className="group/row border-b hairline">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="focus-ring group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[3.5rem_1fr_auto_auto] sm:gap-8 lg:py-8"
        >
          <span className="label text-ink/40">{number}</span>
          <span
            className={`title text-2xl transition-colors duration-300 ease-calm group-hover:text-accent sm:text-4xl lg:text-6xl ${isOpen ? 'text-ink' : 'text-ink/80'}`}
          >
            {title}
          </span>
          {tag && (
            <span className="hidden sm:block">
              <Tag>{tag}</Tag>
            </span>
          )}
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full border border-ink/20 transition-colors duration-300 ease-calm group-hover:border-accent group-hover:text-accent lg:size-12"
          >
            <LuPlus
              className={`size-4 transition-transform duration-500 ease-calm motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`}
            />
          </span>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
        {isOpen && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pb-10 sm:pl-[5.5rem] lg:pb-14"
          >
            {children}
          </motion.div>
        )}
      </div>
    </div>
  )
}
