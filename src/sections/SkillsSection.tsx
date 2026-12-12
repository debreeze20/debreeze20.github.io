import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { SKILL_CATEGORIES } from '../data/skills'
import { SkillOrbit } from '../components/skills/SkillOrbit'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { Tabs } from '../components/ui/Tabs'
import { useApp } from '../context/NavigationContext'

export function SkillsSection() {
  const { reducedMotion } = useApp()
  const [selected, setSelected] = useState(SKILL_CATEGORIES[0]!.id)
  const cat = SKILL_CATEGORIES.find((c) => c.id === selected)!

  return (
    <SlideFrame>
      <SectionHeader
        id="arsenal-title"
        number="05"
        eyebrow="Capability map"
        title="Technical Arsenal"
        subtitle="Seven connected clusters around one core. Select a cluster to see what it contains."
      />

      <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="hidden aspect-[580/440] w-full max-w-[min(38rem,72vh)] justify-self-center sm:block" data-own-arrows>
          <SkillOrbit categories={SKILL_CATEGORIES} selected={selected} onSelect={setSelected} />
        </div>
        <div className="sm:hidden">
          <Tabs label="Skill categories" items={SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))} value={selected} onChange={setSelected} idPrefix="skills" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            id="skills-panel"
            role="region"
            aria-live="polite"
            aria-label={`${cat.label} skills`}
            className="glass rounded-2xl p-5 sm:p-6"
            initial={reducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-mono text-xs tracking-[0.18em] text-cyan">CLUSTER · {cat.code}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-silver">{cat.label}</h3>
            <p className="mt-2 text-[15px] text-muted">{cat.description}</p>

            <ul className="relative mt-5 grid gap-2 pl-5 sm:grid-cols-2">
              <span aria-hidden="true" className="absolute bottom-2 left-1 top-2 w-px bg-gradient-to-b from-cyan/70 to-nebula/20" />
              {cat.skills.map((s, i) => (
                <motion.li
                  key={s}
                  className="relative flex items-center gap-2 rounded-lg border border-holo/15 bg-space-900/60 px-3 py-2 text-sm text-silver"
                  initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reducedMotion ? 0 : 0.05 + i * 0.04 }}
                >
                  <span aria-hidden="true" className="absolute -left-4 top-1/2 h-px w-4 bg-cyan/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#56d9ff]" />
                  {s}
                </motion.li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] text-muted/80">No percentage ratings: every item listed here comes from my resume and day-to-day work.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideFrame>
  )
}
