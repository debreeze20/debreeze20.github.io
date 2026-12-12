import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../../data/sections'

interface WarpTransitProps {
  index: number
  direction: 1 | -1
  reducedMotion: boolean
}

/**
 * Overlay shown during a section jump: a portal ring that bursts from the centre
 * and a short mission-control readout naming the destination.
 */
export function WarpTransit({ index, direction, reducedMotion }: WarpTransitProps) {
  const [jump, setJump] = useState<{ id: number; from: number; to: number } | null>(null)
  const prev = useRef(index)
  const counter = useRef(0)

  useEffect(() => {
    if (index === prev.current) return
    const from = prev.current
    prev.current = index
    if (reducedMotion) return
    counter.current += 1
    setJump({ id: counter.current, from, to: index })
    document.documentElement.classList.add('is-warping')
    const t = window.setTimeout(() => setJump(null), 1150)
    const u = window.setTimeout(() => document.documentElement.classList.remove('is-warping'), 1400)
    return () => {
      clearTimeout(t)
      clearTimeout(u)
    }
  }, [index, reducedMotion])

  const to = jump ? SECTIONS[jump.to]! : null
  const from = jump ? SECTIONS[jump.from]! : null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <AnimatePresence>
        {jump && to && from && (
          <motion.div key={jump.id} className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.3 } }}>
            {/* Dim the scene mid-jump so the readout stays legible */}
            <motion.span
              className="absolute inset-0 block bg-space-950"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0.6, 0] }}
              transition={{ duration: 1.05, times: [0, 0.3, 0.55, 1] }}
            />
            {/* Portal rings */}
            {[0, 0.12, 0.24].map((d, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 block h-[40vmin] w-[40vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border"
                style={{ borderColor: i === 1 ? 'rgb(149 106 255 / 0.55)' : 'rgb(86 217 255 / 0.6)' }}
                initial={{ scale: 0.05, opacity: 0 }}
                animate={{ scale: [0.05, 1, 3.2], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.05, delay: d, ease: [0.3, 0, 0.2, 1] }}
              />
            ))}
            {/* Light core */}
            <motion.span
              className="absolute left-1/2 top-1/2 block h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: 'radial-gradient(circle, rgb(141 175 255 / 0.35), rgb(86 217 255 / 0.08) 35%, transparent 65%)' }}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.4, 2], opacity: [0, 1, 0] }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
            />
            {/* Direction sweep */}
            <motion.span
              className="absolute inset-y-0 w-[45vw]"
              style={{
                background: `linear-gradient(${direction > 0 ? '90deg' : '270deg'}, transparent, rgb(86 217 255 / 0.10), transparent)`,
              }}
              initial={{ x: direction > 0 ? '110vw' : '-50vw' }}
              animate={{ x: direction > 0 ? '-50vw' : '110vw' }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
            {/* Readout */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-mono"
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: [0, 1, 1, 0], letterSpacing: ['0.6em', '0.22em', '0.22em', '0.1em'] }}
              transition={{ duration: 1.05, times: [0, 0.25, 0.7, 1] }}
            >
              <p className="text-[10px] text-muted">
                WARP JUMP · {from.number} → {to.number}
              </p>
              <p className="mt-2 whitespace-nowrap text-sm text-cyan sm:text-base">{to.label.toUpperCase()}</p>
              <p className="mt-1 text-[10px] text-holo/70">{to.coordinate}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
