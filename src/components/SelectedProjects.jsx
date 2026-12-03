import { motion } from 'framer-motion'
import { featuredProjects } from '../data/projects.js'
import { projectsSection } from '../data/sections.js'
import { stagger, useReveal } from '../lib/motion.js'
import { ROUTES } from '../router.js'
import Button from './Button.jsx'
import ProjectRow from './ProjectRow.jsx'
import Sprig from './art/Sprig.jsx'
import SectionHeading from './SectionHeading.jsx'

// Home split, left column: featured projects (1 to 3, from data) as numbered
// rows, then a link to the All Projects page.
export default function SelectedProjects({ className = '' }) {
  return (
    <section
      id={projectsSection.id}
      aria-labelledby="projects-title"
      className={className}
    >
      <SectionHeading
        id="projects-title"
        eyebrow={projectsSection.eyebrow}
        title={projectsSection.title}
        tone="sage"
        art={<Sprig className="mb-1 size-11 text-sage" />}
      />

      <motion.ol {...useReveal(stagger(0.12))}>
        {featuredProjects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </motion.ol>

      <div className="mt-10">
        <Button to={ROUTES.projects} variant="outline">
          {projectsSection.viewAllLabel}
        </Button>
      </div>
    </section>
  )
}
