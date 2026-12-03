import { motion, useReducedMotion } from 'framer-motion'
import { footerContent, projectsPage } from '../data/sections.js'
import { EASE } from '../lib/motion.js'
import Button from './Button.jsx'
import ImageSlot from './ImageSlot.jsx'
import Tag from './Tag.jsx'

// Full project entry on /projects (there are no detail pages): image, number,
// category, title, summary, highlights, stack tags and live/repo links.
// Animates in and out when the category filter changes (see ProjectsPage).
export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion()
  const number = String(index + 1).padStart(2, '0')
  const motionProps = reduceMotion
    ? {}
    : {
        layout: true,
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
        transition: { duration: 0.6, ease: EASE },
      }

  return (
    <motion.li {...motionProps} className="group flex flex-col">
      <ImageSlot
        src={project.image}
        alt={project.imageAlt}
        todo={projectsPage.imageTodo}
        position={project.imagePosition}
        className="aspect-[16/10] rounded-card"
        imgClassName="transition-transform duration-700 ease-calm group-hover:scale-[1.03] motion-reduce:transition-none"
      />

      <div className="mt-6 flex items-baseline gap-4">
        <span aria-hidden="true" className="font-serif text-4xl leading-none font-light text-accent">
          {number}
        </span>
        <p className="label text-ink/70">{project.category}</p>
      </div>

      <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">
        {project.title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/85">{project.summary}</p>

      <ul className="mt-5 space-y-2">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink/80">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title}: ${projectsPage.stackLabel}`}>
        {project.stack.map((item) => (
          <li key={item}>
            <Tag>{item}</Tag>
          </li>
        ))}
      </ul>

      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              external
              size="sm"
              aria-label={`${projectsPage.liveLabel}: ${project.title} ${footerContent.newTab}`}
            >
              {projectsPage.liveLabel}
            </Button>
          )}
          {project.repoUrl && (
            <Button
              href={project.repoUrl}
              external
              size="sm"
              variant="outline"
              aria-label={`${projectsPage.repoLabel}: ${project.title} ${footerContent.newTab}`}
            >
              {projectsPage.repoLabel}
            </Button>
          )}
        </div>
      )}
    </motion.li>
  )
}
