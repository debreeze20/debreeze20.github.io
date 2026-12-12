import { Bot, ChevronLeft, ChevronRight, User } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ProjectCaseStudy } from '../../types/content'
import { Modal } from '../ui/Modal'
import { WorkflowDiagram } from './WorkflowDiagram'

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
}

function Block({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-holo/15 pt-5">
      <h4 className="label-mono flex items-center gap-2">
        <span className="text-cyan">{String(n).padStart(2, '0')}</span> {title}
      </h4>
      <div className="mt-3 text-[15px] leading-relaxed text-silver/90">{children}</div>
    </section>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5">
    {items.map((i) => (
      <li key={i} className="flex gap-2.5">
        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
)

export function CaseStudyModal({ project, onClose, onPrev, onNext }: CaseStudyModalProps) {
  return (
    <Modal open={project !== null} onClose={onClose} labelledBy="case-study-title">
      {project && (
        <article
          key={project.id}
          ref={(el) => el?.parentElement?.scrollTo({ top: 0 })}
          className="px-5 pb-10 pt-6 sm:px-8 lg:px-12 lg:pt-10">
          <header className="pr-12">
            <p className="label-mono">
              <span className="text-cyan">Mission {project.number}</span> · {project.category}
            </p>
            <h3 id="case-study-title" className="mt-2 font-display text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold leading-tight text-silver">
              {project.title}
            </h3>
            <p className="mt-2 max-w-3xl text-muted">{project.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </header>

          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-x-10">
            <Block n={1} title="Overview">
              <p>{project.overview}</p>
            </Block>
            <Block n={2} title="Business problem">
              <p>{project.problem}</p>
            </Block>
            <Block n={3} title="Objectives">
              <List items={project.objectives} />
            </Block>
            <Block n={4} title="Technical approach">
              <List items={project.approach} />
            </Block>
            <div className="lg:col-span-2">
              <Block n={5} title="Workflow diagram">
                <WorkflowDiagram steps={project.workflow} />
              </Block>
            </div>
            <Block n={6} title="My contribution">
              <List items={project.contributionDetails} />
              <p className="mt-4 flex gap-2.5 rounded-xl border border-holo/20 bg-space-900/60 p-3 text-[13px] text-muted">
                {project.aiAssisted ? <Bot className="mt-0.5 h-4 w-4 shrink-0 text-holo" /> : <User className="mt-0.5 h-4 w-4 shrink-0 text-holo" />}
                <span>{project.contributionNote}</span>
              </p>
            </Block>
            <Block n={7} title="Technology stack">
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="label-mono mt-4 text-[10px]">Technical scope</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.technicalScope.map((t) => (
                  <li key={t} className="tag border-nebula/30">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
            <div className="lg:col-span-2">
              <Block n={8} title="Outcome">
                <List items={project.outcome} />
                <p className="mt-3 text-[12px] text-muted/80">
                  Outcomes are described qualitatively. No performance figures are published, and no proprietary code, screenshots or
                  customer data are shown.
                </p>
              </Block>
            </div>
          </div>

          <nav className="mt-10 flex items-center justify-between gap-3 border-t border-holo/15 pt-5" aria-label="Case study navigation">
            <button type="button" className="btn-ghost" onClick={onPrev} disabled={!onPrev} hidden={!onPrev}>
              <ChevronLeft className="h-4 w-4" /> Previous mission
            </button>
            <span />
            <button type="button" className="btn-ghost" onClick={onNext} disabled={!onNext} hidden={!onNext}>
              Next mission <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        </article>
      )}
    </Modal>
  )
}
