import { motion } from 'framer-motion'
import { fadeUp, useVariants } from '../lib/motion.js'
import Icon from './Icon.jsx'

const TONES = {
  sage: 'bg-sage',
  accent: 'bg-accent',
}

// One skill: filled icon disc, small-caps title and a one-line description.
// Must be a child of a staggered motion parent (Skills).
export default function SkillItem({ skill, tone = 'sage' }) {
  const item = useVariants(fadeUp)

  return (
    <motion.li variants={item} className="flex gap-4 border-b hairline py-5">
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-full text-cream ${TONES[tone] ?? TONES.sage}`}
      >
        <Icon name={skill.icon} className="size-5" />
      </span>
      <div className="min-w-0">
        <h3 className="label text-ink">{skill.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{skill.description}</p>
      </div>
    </motion.li>
  )
}
