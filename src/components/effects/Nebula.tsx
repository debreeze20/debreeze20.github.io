import { motion } from 'motion/react'

const PALETTES = [
  ['#3b2f8f', '#0d4a6b'],
  ['#0d4a6b', '#1a2f6b'],
  ['#4a2a7a', '#123a66'],
  ['#1a3a6b', '#3d2470'],
  ['#0f4560', '#2a2a78'],
  ['#5a2370', '#1b2f70'],
  ['#163f6e', '#4a2777'],
]

/** Soft CSS nebula clouds whose tint shifts per section. */
export function Nebula({ section }: { section: number }) {
  const [a, b] = PALETTES[section % PALETTES.length]!
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -left-[20vw] -top-[25vh] h-[80vh] w-[70vw] rounded-full opacity-40 blur-[120px]"
        animate={{ backgroundColor: a, x: section * -18 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-[30vh] -right-[15vw] h-[85vh] w-[65vw] rounded-full opacity-35 blur-[130px]"
        animate={{ backgroundColor: b, x: section * -30 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
      <div className="grid-overlay absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_8_20/0.75)_100%)]" />
    </div>
  )
}
