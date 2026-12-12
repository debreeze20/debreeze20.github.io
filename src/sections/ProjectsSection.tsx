import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { PROJECTS } from '../data/projects'
import { OPEN_SOURCE_PROJECTS } from '../data/openSource'
import { OpenSourceModal } from '../components/projects/OpenSourceModal'
import { GitHubIcon } from '../components/ui/BrandIcons'
import { Tabs } from '../components/ui/Tabs'
import { CaseStudyModal } from '../components/projects/CaseStudyModal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { useApp } from '../context/NavigationContext'

export function ProjectsSection({ active }: { active: boolean }) {
  const { reducedMotion } = useApp()
  const [tab, setTab] = useState<'work' | 'oss'>('work')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [ossIndex, setOssIndex] = useState<number | null>(null)
  const project = openIndex === null ? null : PROJECTS[openIndex]!

  return (
    <SlideFrame>
      <SectionHeader
        id="projects-title"
        number="03"
        eyebrow="Project archive"
        title="Selected Engineering Missions"
        subtitle="Real-world business challenges. Practical engineering solutions."
      />

      <div className="-mt-1 mb-4">
        <Tabs
          label="Project archive"
          idPrefix="archive"
          items={[
            { id: 'work', label: `Professional missions · ${PROJECTS.length}` },
            { id: 'oss', label: `Open source & personal · ${OPEN_SOURCE_PROJECTS.length}` },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      <div id="archive-panel" role="tabpanel" aria-labelledby={`archive-tab-${tab}`}>
        <AnimatePresence mode="wait" initial={false}>
          {tab === 'work' ? (
            <motion.div
              key="work"
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: 16 }}
              transition={{ duration: 0.25 }}
            >
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                {PROJECTS.map((p, i) => (
                  <motion.li
                    key={p.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.5, delay: active ? 0.55 + i * 0.06 : 0 }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(i)}
                      className="glass group relative flex h-full w-full flex-col overflow-hidden rounded-2xl p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-cyan/50 sm:p-5"
                      aria-haspopup="dialog"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-holo/15 transition duration-700 group-hover:scale-125 group-hover:border-cyan/30"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent opacity-0 transition group-hover:opacity-100"
                      />
                      <span className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-cyan">MISSION {p.number}</span>
                        <span className="label-mono text-[10px]">{p.category}</span>
                      </span>
                      <span className="mt-3 block font-display text-[1.08rem] font-semibold leading-snug text-silver">{p.title}</span>
                      <span className="mt-2 block text-[13.5px] leading-relaxed text-muted">{p.summary}</span>
                      <span className="mt-3 flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="rounded-md bg-space-700/60 px-2 py-0.5 font-mono text-[10.5px] text-holo">
                            {t}
                          </span>
                        ))}
                      </span>
                      <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[11px] tracking-[0.14em] text-silver uppercase">
                        View case study
                        <ArrowUpRight className="h-4 w-4 text-cyan transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-muted/80">
                Case studies describe my own work as an Odoo Developer. Diagrams use synthetic data; no confidential employer information is
                shown.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="oss"
              initial={reducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                {OPEN_SOURCE_PROJECTS.map((p, i) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setOssIndex(i)}
                      aria-haspopup="dialog"
                      className="glass group relative flex h-full w-full flex-col overflow-hidden rounded-2xl p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-nebula/60 sm:p-5"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-nebula">
                          <GitHubIcon className="h-3.5 w-3.5" /> REPO · {p.year}
                        </span>
                        <span className="label-mono text-[10px]">{p.category}</span>
                      </span>
                      <span className="mt-3 block font-display text-[1.08rem] font-semibold leading-snug text-silver">{p.title}</span>
                      <span className="mt-2 block text-[13.5px] leading-relaxed text-muted">{p.summary}</span>
                      <span className="mt-3 flex flex-wrap gap-1.5">
                        {p.stack.map((t) => (
                          <span key={t} className="rounded-md bg-space-700/60 px-2 py-0.5 font-mono text-[10.5px] text-holo">
                            {t}
                          </span>
                        ))}
                      </span>
                      <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[11px] tracking-[0.14em] text-silver uppercase">
                        View details
                        <ArrowUpRight className="h-4 w-4 text-nebula transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-muted/80">
                Public repositories from{' '}
                <a
                  href="https://github.com/debreeze20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-cyan/40 underline-offset-2 hover:text-cyan"
                >
                  github.com/debreeze20
                </a>
                : Odoo addons, plus web, mobile and backend projects.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <OpenSourceModal project={ossIndex === null ? null : OPEN_SOURCE_PROJECTS[ossIndex]!} onClose={() => setOssIndex(null)} />
      <CaseStudyModal
        project={project}
        onClose={() => setOpenIndex(null)}
        onPrev={openIndex !== null && openIndex > 0 ? () => setOpenIndex(openIndex - 1) : undefined}
        onNext={openIndex !== null && openIndex < PROJECTS.length - 1 ? () => setOpenIndex(openIndex + 1) : undefined}
      />
    </SlideFrame>
  )
}
