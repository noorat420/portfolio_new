import { motion, useReducedMotion } from 'framer-motion'
import { profile } from './data/profile.js'

export default function App() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="text-center text-4xl font-extrabold tracking-tight">{profile.siteTitle}</h1>
      </motion.div>
    </main>
  )
}
