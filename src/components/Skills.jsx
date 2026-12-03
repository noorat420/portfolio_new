import { motion } from 'framer-motion'
import { skillsSection } from '../data/sections.js'
import { skills } from '../data/skills.js'
import { stagger, useReveal } from '../lib/motion.js'
import SkillItem from './SkillItem.jsx'
import SunRays from './art/SunRays.jsx'
import SectionHeading from './SectionHeading.jsx'

// Checkerboard of icon disc colours in the 2-column grid (sage / terracotta).
const toneFor = (i) => ((Math.floor(i / 2) + (i % 2)) % 2 === 0 ? 'sage' : 'accent')

// Home split, right column: the 10 core skills in a 2-column sub-grid so the
// column height roughly matches the project rows beside it.
export default function Skills({ className = '' }) {
  return (
    <section id={skillsSection.id} aria-labelledby="skills-title" className={className}>
      <SectionHeading
        id="skills-title"
        eyebrow={skillsSection.eyebrow}
        title={skillsSection.title}
        tone="accent"
        art={<SunRays className="mb-2 w-16 text-accent" />}
      />

      <motion.ul {...useReveal(stagger(0.06))} className="grid gap-x-8 sm:grid-cols-2">
        {skills.map((skill, i) => (
          <SkillItem key={skill.title} skill={skill} tone={toneFor(i)} />
        ))}
      </motion.ul>
    </section>
  )
}
