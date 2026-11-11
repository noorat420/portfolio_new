import { motion, useReducedMotion } from 'framer-motion'
import { profile } from './data/profile.js'

export default function App() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <motion.div
        className="text-center"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-4 font-mono text-xs font-medium tracking-[0.25em] uppercase">
          {profile.role}
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight">{profile.name}</h1>
      </motion.div>
    </main>
  )
}
