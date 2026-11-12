import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

// Masked line-by-line reveal: each line slides up from behind its own mask.
// `lines` is an array of strings or nodes, one per visual line.
// Reduced motion: lines fade in with no movement.
export default function RevealLines({
  lines,
  as: Element = 'p',
  className = '',
  delay = 0,
  stagger = 0.08,
  onMount = false,
  ...rest
}) {
  const reduceMotion = useReducedMotion()

  const variants = reduceMotion
    ? { hidden: { opacity: 0 }, shown: { opacity: 1 } }
    : { hidden: { y: '110%' }, shown: { y: '0%' } }

  const trigger = onMount
    ? { animate: 'shown' }
    : { whileInView: 'shown', viewport: { once: true, amount: 0.5 } }

  return (
    <Element className={className} {...rest}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={variants}
            initial="hidden"
            {...trigger}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Element>
  )
}
