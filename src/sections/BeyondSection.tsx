import { AnimatePresence, motion } from 'motion/react'
import { Atom, Bot, Boxes, Glasses, Telescope } from 'lucide-react'
import { useState } from 'react'
import { BEYOND_INTRO, INTERESTS } from '../data/interests'
import { Observatory } from '../components/beyond/Observatory'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { useApp } from '../context/NavigationContext'

const ICONS = { cosmology: Telescope, web3: Boxes, metaverse: Glasses, ai: Bot, philosophy: Atom } as const

export function BeyondSection() {
  const { reducedMotion } = useApp()
  const [selected, setSelected] = useState(INTERESTS[0]!.id)
  const interest = INTERESTS.find((i) => i.id === selected)!

  return (
    <SlideFrame>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,0.9fr)] lg:gap-10">
        <div>
          <SectionHeader
            id="beyond-title"
            number="06"
            eyebrow="Personal interests · Not professional experience"
            title="Beyond Engineering"
            subtitle="Curiosity doesn't end where the code ends."
          />

          <div className="glass rounded-2xl p-4 sm:p-5">
            <h3 className="font-display text-lg font-semibold text-silver">Beyond the Code</h3>
            {BEYOND_INTRO.map((p) => (
              <p key={p} className="mt-2 text-[14.5px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Interests">
            {INTERESTS.map((it) => {
              const Icon = ICONS[it.id as keyof typeof ICONS] ?? Atom
              const on = it.id === selected
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(it.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] transition ${
                      on ? 'border-cyan bg-cyan/10 text-silver' : 'border-holo/20 text-muted hover:border-holo/50 hover:text-silver'
                    }`}
                  >
                    <Icon className="h-4 w-4" style={{ color: it.color }} />
                    {it.title}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="aspect-square w-full max-w-[min(26rem,44vh)]" data-own-arrows>
            <Observatory interests={INTERESTS} selected={selected} onSelect={setSelected} reducedMotion={reducedMotion} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={interest.id}
              aria-live="polite"
              className="glass w-full rounded-2xl p-4 sm:p-5"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <p className="font-mono text-[11px] tracking-[0.16em]" style={{ color: interest.color }}>
                SIGNAL · {interest.code}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-silver">{interest.title}</h3>
              <p className="mt-1.5 text-[14px] text-silver/85">{interest.summary}</p>
              <p className="mt-2 text-[13.5px] italic leading-relaxed text-muted">“{interest.reflection}”</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SlideFrame>
  )
}
