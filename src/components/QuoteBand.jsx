import { motion } from 'framer-motion'
import { quote } from '../data/sections.js'
import { fadeIn, fadeUp, stagger, useReveal, useVariants } from '../lib/motion.js'
import VaseScene from './art/VaseScene.jsx'

// Sand band with Noora's own statement in italic serif (never a testimonial),
// and a decorative vase scene in front of a sage disc and a stone arch.
export default function QuoteBand() {
  const item = useVariants(fadeUp)
  const art = useVariants(fadeIn)

  return (
    <section aria-label={quote.label} className="relative overflow-hidden bg-sand">
      <motion.div
        {...useReveal(stagger(0.12))}
        className="shell grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-20"
      >
        <motion.figure variants={item} className="flex gap-5 md:gap-8 lg:col-span-7">
          <span
            aria-hidden="true"
            className="font-serif text-8xl leading-[0.7] text-accent md:text-9xl"
          >
            &ldquo;
          </span>
          <div>
            <blockquote>
              <p className="max-w-[34ch] font-serif text-2xl leading-snug text-ink/90 italic md:text-3xl">
                {quote.text}
              </p>
            </blockquote>
            <figcaption className="label mt-6 flex items-center gap-3 text-ink/70">
              <span aria-hidden="true" className="h-px w-8 bg-ink/40" />
              {quote.attribution}
            </figcaption>
          </div>
        </motion.figure>

        <motion.div
          aria-hidden="true"
          variants={art}
          // Only beside the quote (lg); stacked below it the band gets too tall.
          className="relative hidden h-60 lg:col-span-5 lg:block"
        >
          <div className="absolute right-0 -bottom-28 size-72 rounded-full bg-sage/85" />
          <div className="absolute right-40 -bottom-16 h-64 w-40 rounded-t-full bg-cream/70" />
          <VaseScene className="absolute right-24 -bottom-16 w-56" />
        </motion.div>
      </motion.div>
    </section>
  )
}
