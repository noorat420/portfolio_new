import { motion } from 'framer-motion'
import { fadeUp, useVariants } from '../lib/motion.js'

// One role on the Journey timeline: a dot on the rail, dates, role, company
// line and condensed highlights. Must be a child of a staggered motion parent.
export default function TimelineItem({ role }) {
  const item = useVariants(fadeUp)
  const meta = [role.company, role.type, role.location].filter(Boolean).join(' · ')

  return (
    <motion.li variants={item} className="relative pb-12 pl-8 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[5px] size-[9px] rounded-full border border-accent bg-cream"
      />
      <p className="label text-accent">
        {role.start} – {role.end}
      </p>
      <h4 className="mt-2 font-serif text-2xl leading-tight text-ink md:text-3xl">{role.role}</h4>
      <p className="mt-1 text-sm text-ink/75">{meta}</p>
      <ul className="mt-4 space-y-2">
        {role.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </motion.li>
  )
}
