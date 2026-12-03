import { motion } from 'framer-motion'
import { profile } from '../data/profile.js'
import { heroImageTodo } from '../data/sections.js'
import { EASE, useEntrance } from '../lib/motion.js'
import CircleBadge from './CircleBadge.jsx'
import ImageSlot from './ImageSlot.jsx'
import OliveBranch from './art/OliveBranch.jsx'

// The image settles in after the text sequence has started.
const settleLate = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE, delay: 0.45 } },
}

const fadeLate = (delay) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: EASE, delay } },
})

// Right side of the hero: terracotta disc top-right, an arched image frame
// that bleeds to the bottom edge (the disc shows behind its top-right
// shoulder), olive branch over the disc and the rotating badge on the
// frame's left edge. Decorative pieces are aria-hidden.
export default function HeroMedia({ className = '' }) {
  return (
    <div className={`relative h-[26rem] sm:h-[34rem] lg:h-auto ${className}`}>
      <motion.div
        aria-hidden="true"
        {...useEntrance(fadeLate(0.2))}
        className="absolute -top-16 -right-20 size-72 rounded-full bg-accent sm:size-96 lg:top-4 lg:-right-32 lg:size-[30rem]"
      />

      <motion.div
        {...useEntrance(settleLate)}
        className="absolute inset-x-5 top-12 bottom-0 overflow-hidden rounded-t-[9rem] sm:inset-x-10 sm:rounded-t-[12rem] lg:top-36 lg:right-16 lg:left-6 lg:rounded-t-[15rem]"
      >
        <ImageSlot
          src={profile.heroImage}
          alt={profile.heroImageAlt}
          todo={heroImageTodo}
          position={profile.heroImagePosition}
          eager
          className="size-full"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        {...useEntrance(fadeLate(0.8))}
        className="absolute top-0 right-2 lg:top-14 lg:right-6"
      >
        <OliveBranch className="w-24 -scale-x-100 text-sage sm:w-32 lg:w-40" />
      </motion.div>

      <motion.div
        {...useEntrance(fadeLate(1))}
        // z-20: sits above the hero's left column (z-10) where they overlap.
        className="absolute bottom-6 left-8 z-20 sm:left-14 lg:top-1/2 lg:bottom-auto lg:left-0 lg:-translate-x-1/2"
      >
        <CircleBadge text={profile.hero.badge} />
      </motion.div>
    </div>
  )
}
