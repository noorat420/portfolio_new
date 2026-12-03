import { motion } from 'framer-motion'
import { fadeUp, stagger, useReveal, useVariants } from '../lib/motion.js'

const TONES = {
  // Ink eyebrow + olive heading ("Selected / Projects")
  sage: { eyebrow: 'text-ink/70', title: 'text-sage' },
  // Terracotta eyebrow + heading ("What I do / Skills")
  accent: { eyebrow: 'text-accent', title: 'text-accent' },
}

// Eyebrow label above a serif caps <h2>, with optional line art beside it.
export default function SectionHeading({ id, eyebrow, title, tone = 'sage', art = null }) {
  const item = useVariants(fadeUp)
  const colors = TONES[tone] ?? TONES.sage

  return (
    <motion.div {...useReveal(stagger(0.1))} className="mb-10 lg:mb-12">
      <motion.p variants={item} className={`label ${colors.eyebrow}`}>
        {eyebrow}
      </motion.p>
      <motion.div variants={item} className="mt-3 flex items-end gap-4">
        <h2 id={id} className={`heading text-5xl md:text-6xl ${colors.title}`}>
          {title}
        </h2>
        {art}
      </motion.div>
    </motion.div>
  )
}
