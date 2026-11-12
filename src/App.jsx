// TEMPORARY component preview. Replaced when the real sections are built.
import { useState } from 'react'
import AccordionRow from './components/AccordionRow.jsx'
import Button from './components/Button.jsx'
import OutlineWordmark from './components/OutlineWordmark.jsx'
import RevealLines from './components/RevealLines.jsx'
import SectionHeader from './components/SectionHeader.jsx'
import Tag from './components/Tag.jsx'
import { profile } from './data/profile.js'
import { projects } from './data/projects.js'
import { sections } from './data/sections.js'

export default function App() {
  const [openSlug, setOpenSlug] = useState(projects.find((p) => p.defaultOpen)?.slug ?? null)
  const work = sections.work

  return (
    <>
      <div aria-hidden="true" className="grain fixed inset-0 z-50" />
      <main className="shell py-24">
        <p className="label text-accent">{profile.role}</p>
        <RevealLines
          as="h1"
          onMount
          className="title mt-6 text-6xl sm:text-8xl"
          lines={[
            profile.name,
            <>
              {profile.location}
              <span className="text-accent">.</span>
            </>,
          ]}
        />
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={profile.resume} download>
            Resume
          </Button>
          <Button href={profile.socials[0].url} external variant="secondary">
            {profile.socials[0].label}
          </Button>
        </div>

        <section aria-labelledby="work-title" className="mt-32">
          <SectionHeader {...work} titleId="work-title" />
          {projects.map((project, i) => (
            <AccordionRow
              key={project.slug}
              id={project.slug}
              index={i + 1}
              title={project.title}
              tag={project.tag}
              isOpen={openSlug === project.slug}
              onToggle={() => setOpenSlug(openSlug === project.slug ? null : project.slug)}
            >
              <p className="max-w-2xl text-lg leading-relaxed text-ink/70">{project.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </AccordionRow>
          ))}
        </section>
      </main>
      <OutlineWordmark text={profile.name} className="shell" />
    </>
  )
}
