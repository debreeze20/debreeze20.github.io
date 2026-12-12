import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS } from '../data/projects'
import { CaseStudyModal } from '../components/projects/CaseStudyModal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { useApp } from '../context/NavigationContext'

export function ProjectsSection({ active }: { active: boolean }) {
  const { reducedMotion } = useApp()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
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

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {PROJECTS.map((p, i) => (
          <motion.li
            key={p.id}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: active ? 0.1 + i * 0.06 : 0 }}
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
        Case studies describe my own work as an Odoo Developer. Diagrams use synthetic data; no confidential employer information is shown.
      </p>

      <CaseStudyModal
        project={project}
        onClose={() => setOpenIndex(null)}
        onPrev={openIndex !== null && openIndex > 0 ? () => setOpenIndex(openIndex - 1) : undefined}
        onNext={openIndex !== null && openIndex < PROJECTS.length - 1 ? () => setOpenIndex(openIndex + 1) : undefined}
      />
    </SlideFrame>
  )
}
