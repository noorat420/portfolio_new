import { motion } from 'framer-motion'
import { profile } from '../data/profile.js'
import { projectsSection } from '../data/sections.js'
import { fadeUp, useEntrance, useVariants } from '../lib/motion.js'
import Button from './Button.jsx'
import HeroMedia from './HeroMedia.jsx'
import Sprig from './art/Sprig.jsx'
import Swash from './art/Swash.jsx'

// Hero (see claude.md > Reference anatomy). Left: eyebrow, huge wordmark and
// script tagline, then a sand block bleeding to the left edge with the
// greeting, name (the page's <h1>), subtitle, intro and buttons.
// Right (below on mobile): HeroMedia. Plays a staggered entrance on load.
export default function Hero() {
  const { hero } = profile
  const item = useVariants(fadeUp)

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="lg:grid lg:min-h-[min(100svh,58rem)] lg:grid-cols-12">
        <motion.div {...useEntrance()} className="relative z-10 flex flex-col lg:col-span-7">
          {/* Wordmark block */}
          <div className="pl-shell flex flex-1 flex-col justify-center pt-28 pr-5 pb-10 md:pr-10 lg:pt-32 lg:pr-12">
            <motion.p variants={item} className="flex items-center gap-3 text-accent">
              <Sprig className="size-9 text-sage" />
              <span className="label">{hero.eyebrow}</span>
            </motion.p>

            <motion.p
              variants={item}
              className="display mt-5 text-[clamp(4.5rem,14vw,10.5rem)] text-accent"
            >
              {hero.wordmark.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </motion.p>

            <motion.div variants={item} className="mt-6">
              <p className="font-script text-3xl leading-snug text-ink/75 md:text-4xl">
                {hero.tagline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <Swash className="mt-1 w-52 text-accent/70 md:w-64" />
            </motion.div>
          </div>

          {/* Sand intro block */}
          <motion.div
            variants={item}
            className="pl-shell bg-sand pt-10 pr-5 pb-12 md:pr-10 lg:pt-12 lg:pr-12 lg:pb-14"
          >
            <h1 id="hero-title">
              <span className="block font-serif text-3xl text-ink md:text-4xl">
                {hero.greeting}
              </span>
              <span className="heading mt-1 block text-5xl text-accent md:text-6xl">
                {profile.name}
              </span>
            </h1>
            <span aria-hidden="true" className="mt-5 block h-px w-24 bg-accent/60" />
            <p className="label mt-5 max-w-xl text-ink/75">{profile.subtitle}</p>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-ink/85 md:text-base">
              {hero.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={`/#${projectsSection.id}`}>{hero.viewProjectsLabel}</Button>
              <Button href={profile.resume} download={profile.resumeFileName} variant="outline">
                {hero.downloadCvLabel}
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <HeroMedia className="lg:col-span-5" />
      </div>
    </section>
  )
}
