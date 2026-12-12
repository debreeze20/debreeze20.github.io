import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

const LINES = ['INITIALIZING OBSERVATORY', 'CALIBRATING ORBITAL SYSTEMS', 'LOADING ERP MODULES', 'SYSTEM ONLINE']
const STORAGE_KEY = 'cosmic-intro-seen'

/** Short intro sequence, shown once per browser session and skipped for reduced motion. */
export function IntroLoader({ reducedMotion }: { reducedMotion: boolean }) {
  const [visible, setVisible] = useState(() => {
    try {
      return !reducedMotion && !sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return !reducedMotion
    }
  })
  const [line, setLine] = useState(0)

  useEffect(() => {
    if (!visible) return
    const timers = LINES.map((_, i) => window.setTimeout(() => setLine(i), i * 380))
    const done = window.setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        /* storage unavailable */
      }
    }, LINES.length * 380 + 350)
    const skip = () => setVisible(false)
    window.addEventListener('keydown', skip, { once: true })
    window.addEventListener('pointerdown', skip, { once: true })
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-space-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-8">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 animate-spin rounded-full border border-cyan/20 border-t-cyan [animation-duration:1.4s]" />
              <div className="absolute inset-3 animate-spin rounded-full border border-nebula/20 border-b-nebula [animation-direction:reverse] [animation-duration:2s]" />
              <div className="absolute inset-[38%] rounded-full bg-cyan shadow-[0_0_30px_#56d9ff]" />
            </div>
            <div className="h-28 font-mono text-[11px] tracking-[0.22em] text-muted">
              {LINES.slice(0, line + 1).map((l, i) => (
                <motion.p key={l} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={i === line ? 'text-cyan' : ''}>
                  <span className="text-holo/60">&gt;</span> {l}
                  {i < line && <span className="text-holo/60"> ··· OK</span>}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
