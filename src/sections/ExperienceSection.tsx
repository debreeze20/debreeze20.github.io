import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, GraduationCap, MapPin } from 'lucide-react'
import { useState } from 'react'
import { EXPERIENCE } from '../data/experience'
import { PROFILE } from '../data/profile'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { useApp } from '../context/NavigationContext'
import { useIsDesktop } from '../hooks/useMediaQuery'

export function ExperienceSection() {
  const { reducedMotion } = useApp()
  const isDesktop = useIsDesktop()
  const [selected, setSelected] = useState(EXPERIENCE[0]!.id)
  const job = EXPERIENCE.find((e) => e.id === selected)!

  return (
    <SlideFrame>
      <SectionHeader id="experience-title" number="04" eyebrow="Mission log" title="Professional Journey" />

      <div className="grid gap-5 lg:grid-cols-[minmax(15rem,0.36fr)_1fr] lg:gap-8">
        {/* Timeline */}
        <div className="flex flex-col gap-4">
          <ol className="relative flex flex-col gap-2 pl-6" aria-label="Career timeline">
            <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-cyan via-holo/40 to-nebula/30" />
            {EXPERIENCE.map((e, i) => {
              const on = e.id === selected
              return (
                <li key={e.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-4 h-[15px] w-[15px] rounded-full border-2 transition ${
                      on ? 'border-cyan bg-cyan/30 shadow-[0_0_12px_#56d9ff]' : 'border-holo/50 bg-space-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setSelected(e.id)}
                    aria-pressed={on}
                    className={`w-full rounded-xl border px-4 py-2.5 text-left transition ${
                      on ? 'glass border-cyan/40' : 'border-transparent hover:border-holo/25 hover:bg-space-800/40'
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
                      <span className="text-holo/70">LOG {String(EXPERIENCE.length - i).padStart(2, '0')}</span> · {e.periodShort.toUpperCase()}
                    </span>
                    <span className="mt-1 block font-display text-base font-semibold text-silver">{e.company}</span>
                    <span className={`block text-sm ${on ? 'text-cyan' : 'text-muted'}`}>{e.role}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="glass rounded-xl p-4">
            <p className="label-mono flex items-center gap-2 text-[10px]">
              <GraduationCap className="h-4 w-4 text-holo" /> Education
            </p>
            <p className="mt-2 font-display text-sm font-semibold text-silver">{PROFILE.education.degree}</p>
            <p className="text-sm text-muted">
              {PROFILE.education.school} · {PROFILE.education.year}
            </p>
            <p className="mt-1 font-mono text-[11px] text-cyan">GPA {PROFILE.education.gpa}</p>
          </div>
        </div>

        {/* Detail */}
        <AnimatePresence mode="wait">
          <motion.article
            key={job.id}
            className="glass section-scroll rounded-2xl p-4 sm:p-6 lg:max-h-[calc(100dvh-20rem)]"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            <header className="flex flex-wrap items-start justify-between gap-3 border-b border-holo/15 pb-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-silver sm:text-2xl">{job.role}</h3>
                <p className="text-cyan">{job.company}</p>
              </div>
              <div className="text-right font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                <p>{job.period}</p>
                {job.employment && <p>{job.employment}</p>}
                {job.location && (
                  <p className="flex items-center justify-end gap-1">
                    <MapPin className="h-3 w-3" /> {job.location}
                  </p>
                )}
              </div>
            </header>
            <p className="mt-3 text-[15px] text-silver/90">{job.summary}</p>

            <div key={String(isDesktop)} className={`mt-4 grid gap-2 ${job.groups.length > 1 ? 'sm:grid-cols-2 xl:grid-cols-4' : ''}`}>
              {job.groups.map((g) => (
                <details
                  key={g.title}
                  open={isDesktop || job.groups.length === 1}
                  className="group rounded-xl border border-holo/15 bg-space-900/50 px-3 py-2.5 open:border-holo/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-holo uppercase">{g.title}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted transition group-open:rotate-180" />
                  </summary>
                  <ul className="mt-1.5 text-[12.5px] leading-relaxed text-silver/85">
                    {g.items.map((item, i) => (
                      <li key={item} className="inline">
                        {item}
                        {i < g.items.length - 1 && <span className="px-1.5 text-cyan/60" aria-hidden="true">·</span>}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </SlideFrame>
  )
}
