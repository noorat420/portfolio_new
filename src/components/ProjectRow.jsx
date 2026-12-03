import { motion } from 'framer-motion'
import { footerContent, projectsSection } from '../data/sections.js'
import { fadeUp, useVariants } from '../lib/motion.js'
import Button from './Button.jsx'
import ImageSlot from './ImageSlot.jsx'

// One numbered editorial row: 01 / name / two-line category / "View project →"
// on the left, a 16:10 image card on the right (stacked below 640px).
// Must be a child of a staggered motion parent (SelectedProjects).
export default function ProjectRow({ project, index }) {
  const item = useVariants(fadeUp)
  const number = String(index + 1).padStart(2, '0')

  return (
    <motion.li
      variants={item}
      className="group grid items-center gap-5 border-b hairline py-8 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8"
    >
      <div>
        <p aria-hidden="true" className="font-serif text-5xl leading-none font-light text-accent">
          {number}
        </p>
        <h3 className="label mt-4 text-accent">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          {project.categoryLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        {project.liveUrl && (
          <Button
            href={project.liveUrl}
            external
            variant="link"
            className="mt-4"
            aria-label={`${projectsSection.viewProjectLabel}: ${project.title} ${footerContent.newTab}`}
          >
            {projectsSection.viewProjectLabel}
          </Button>
        )}
      </div>

      <ImageSlot
        src={project.image}
        alt={project.imageAlt}
        todo={projectsSection.imageTodo}
        position={project.imagePosition}
        className="aspect-[16/10] rounded-card"
        imgClassName="transition-transform duration-700 ease-calm group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </motion.li>
  )
}
