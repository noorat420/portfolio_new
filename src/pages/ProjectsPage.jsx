// All Projects ("/projects"): page header, optional category filter and a
// grid of ProjectCards. There are no individual project pages.
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Link from '../components/Link.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Sprig from '../components/art/Sprig.jsx'
import { profile } from '../data/profile.js'
import { projectCategories, projects } from '../data/projects.js'
import { projectsPage } from '../data/sections.js'
import { fadeUp, useEntrance, useVariants } from '../lib/motion.js'
import { ROUTES } from '../router.js'

export default function ProjectsPage() {
  const item = useVariants(fadeUp)
  const [category, setCategory] = useState(null) // null = all
  const visible = category ? projects.filter((p) => p.category === category) : projects
  // A filter with a single category would only repeat "All", so it appears
  // once projects.js uses two or more categories.
  const showFilter = projectCategories.length > 1

  useEffect(() => {
    document.title = `${projectsPage.documentTitle} | ${profile.name}`
  }, [])

  return (
    <section aria-labelledby="projects-title" className="shell pt-32 pb-24 lg:pt-40 lg:pb-32">
      <motion.header {...useEntrance()} className="max-w-3xl">
        <motion.div variants={item}>
          <Link
            to={ROUTES.home}
            className="focus-ring label text-accent transition-colors duration-300 ease-calm hover:text-accent-deep"
          >
            {projectsPage.backLabel}
          </Link>
        </motion.div>
        <motion.p variants={item} className="label mt-10 text-ink/70">
          {projectsPage.eyebrow}
        </motion.p>
        <motion.div variants={item} className="mt-3 flex items-end gap-4">
          <h1 id="projects-title" className="heading text-6xl text-sage md:text-8xl">
            {projectsPage.title}
          </h1>
          <Sprig className="mb-2 size-12 text-sage md:size-14" />
        </motion.div>
        <motion.p variants={item} className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink/85">
          {projectsPage.intro}
        </motion.p>
        {showFilter && (
          <motion.div variants={item} className="mt-10">
            <CategoryFilter
              categories={projectCategories}
              value={category}
              onChange={setCategory}
              allLabel={projectsPage.allLabel}
              label={projectsPage.filterLabel}
            />
          </motion.div>
        )}
      </motion.header>

      <ul className="mt-16 grid gap-x-12 gap-y-20 border-t hairline pt-16 md:grid-cols-2 lg:gap-x-16">
        <AnimatePresence initial={false}>
          {visible.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={projects.indexOf(project)}
            />
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}
