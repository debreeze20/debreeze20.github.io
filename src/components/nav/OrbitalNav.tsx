import { AnimatePresence, motion } from 'motion/react'
import { Orbit, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../../data/sections'
import { useApp } from '../../context/NavigationContext'

/**
 * Radial "orbital" navigation. Sections sit on an orbit around the core;
 * the active one is highlighted. Works with mouse, touch and keyboard.
 */
export function OrbitalNav() {
  const { index, goTo, lock, reducedMotion } = useApp()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const firstRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const release = lock()
    firstRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      release()
      window.removeEventListener('keydown', onKey)
      triggerRef.current?.focus()
    }
  }, [open, lock])

  const radius = 'var(--orbit-r)'

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="orbital-nav"
        className="fixed bottom-[max(0.9rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full glass text-cyan transition hover:border-cyan/60 lg:bottom-6 lg:right-8 lg:h-14 lg:w-14"
        aria-label={open ? 'Close orbital navigation' : 'Open orbital navigation'}
      >
        {open ? <X className="h-5 w-5" /> : <Orbit className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="orbital-nav"
            className="fixed inset-0 z-[45] flex items-center justify-center bg-space-950/75 backdrop-blur-md [--orbit-r:132px] sm:[--orbit-r:190px] lg:[--orbit-r:230px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
            data-no-swipe
          >
            <nav aria-label="Orbital navigation" className="relative h-[calc(var(--orbit-r)*2)] w-[calc(var(--orbit-r)*2)]">
              <div className="absolute inset-0 rounded-full border border-holo/20" aria-hidden="true" />
              <div className="absolute inset-[18%] rounded-full border border-dashed border-nebula/25 animate-spin-slower" aria-hidden="true" />
              <div className="absolute inset-[38%] flex flex-col items-center justify-center rounded-full border border-cyan/30 bg-space-800/70 text-center" aria-hidden="true">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">NAVIGATE</span>
                <span className="font-display text-sm font-semibold text-cyan">{SECTIONS[index]!.number}</span>
              </div>
              <ol>
                {SECTIONS.map((s, i) => {
                  const angle = (i / SECTIONS.length) * 360 - 90
                  const active = i === index
                  return (
                    <li
                      key={s.id}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `rotate(${angle}deg) translate(${radius}) rotate(${-angle}deg)`,
                      }}
                    >
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: reducedMotion ? 0 : i * 0.035 }}
                      >
                      <button
                        ref={i === 0 ? firstRef : undefined}
                        type="button"
                        onClick={() => {
                          goTo(i)
                          setOpen(false)
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`-translate-x-1/2 -translate-y-1/2 flex w-[5.6rem] flex-col items-center gap-1 rounded-2xl border px-2 py-2 text-center transition sm:w-28 ${
                          active
                            ? 'border-cyan bg-cyan/15 text-silver shadow-[0_0_24px_-4px_#56d9ff]'
                            : 'border-holo/20 bg-space-800/80 text-muted hover:border-cyan/60 hover:text-silver'
                        }`}
                      >
                        <span className={`font-mono text-[10px] tracking-[0.15em] ${active ? 'text-cyan' : ''}`}>{s.number}</span>
                        <span className="font-display text-[12px] font-medium leading-tight sm:text-[13px]">{s.label}</span>
                      </button>
                      </motion.div>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
