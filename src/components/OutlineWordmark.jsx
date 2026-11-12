import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

// Giant outlined word used as decoration (e.g. the name above the footer).
// Hidden from assistive tech; clipped so it never causes horizontal scroll.
export default function OutlineWordmark({ text, className = '' }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      <motion.p
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '30%' }}
        whileInView={{ opacity: 1, y: '0%' }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="outline-text title text-[18vw] leading-[0.85] whitespace-nowrap uppercase min-[1440px]:text-[16rem]"
      >
        {text}
      </motion.p>
    </div>
  )
}
