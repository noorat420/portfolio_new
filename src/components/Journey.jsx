import { motion } from 'framer-motion'
import { LuBadgeCheck } from 'react-icons/lu'
import { certifications, education, experience } from '../data/experience.js'
import { journeySection } from '../data/sections.js'
import { fadeUp, stagger, useReveal, useVariants } from '../lib/motion.js'
import Sprig from './art/Sprig.jsx'
import SectionHeading from './SectionHeading.jsx'
import TimelineItem from './TimelineItem.jsx'

// Experience (timeline, left) and Education & Certifications (right card).
export default function Journey() {
  const item = useVariants(fadeUp)

  return (
    <section
      id={journeySection.id}
      aria-labelledby="journey-title"
      className="shell defer-render py-20 lg:py-28"
    >
      <SectionHeading
        id="journey-title"
        eyebrow={journeySection.eyebrow}
        title={journeySection.title}
        tone="sage"
        art={<Sprig className="mb-1 size-11 text-sage" />}
      />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h3 className="label mb-8 text-ink/70">{journeySection.experienceTitle}</h3>
          <motion.ol {...useReveal(stagger(0.12))} className="border-l hairline">
            {experience.map((role) => (
              <TimelineItem key={role.slug} role={role} />
            ))}
          </motion.ol>
        </div>

        <motion.div
          {...useReveal(stagger(0.12))}
          className="space-y-6 lg:col-span-5 lg:pt-14"
        >
          <motion.div variants={item} className="rounded-card bg-sand p-8">
            <h3 className="label text-ink/70">{journeySection.educationTitle}</h3>
            <ul className="mt-5 space-y-5">
              {education.map((entry) => (
                <li key={entry.slug}>
                  <p className="font-serif text-2xl leading-tight text-ink">{entry.degree}</p>
                  <p className="mt-1 text-sm text-ink/75">{entry.institution}</p>
                  <p className="label mt-3 text-accent-deep">
                    {entry.end}
                    {entry.note && <span className="text-ink/70"> · {entry.note}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item} className="rounded-card border hairline p-8">
            <h3 className="label text-ink/70">{journeySection.certificationsTitle}</h3>
            <ul className="mt-5 space-y-4">
              {certifications.map((cert) => (
                <li key={cert.slug} className="flex gap-3 text-[15px] leading-snug text-ink">
                  <LuBadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span>{cert.title}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
