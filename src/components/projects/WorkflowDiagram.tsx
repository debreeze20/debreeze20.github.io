import { ChevronRight } from 'lucide-react'
import type { WorkflowStep } from '../../types/content'

const KIND_STYLE: Record<NonNullable<WorkflowStep['kind']>, { border: string; label: string; dot: string }> = {
  state: { border: 'border-holo/35', label: 'STATE', dot: 'bg-holo' },
  gate: { border: 'border-magenta/50', label: 'GATE', dot: 'bg-magenta' },
  system: { border: 'border-cyan/45', label: 'SYSTEM', dot: 'bg-cyan' },
  log: { border: 'border-nebula/50', label: 'LOG', dot: 'bg-nebula' },
}

/** Illustrative workflow built from synthetic states (no real business data). */
export function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div>
      <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-stretch">
        {steps.map((step, i) => {
          const k = KIND_STYLE[step.kind ?? 'state']
          return (
            <li key={step.label} className="flex items-center gap-2 md:contents">
              <div className={`relative flex-1 rounded-xl border ${k.border} bg-space-900/70 px-3 py-2.5 md:min-w-[8.5rem] md:flex-none`}>
                <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${k.dot}`} />
                  {String(i + 1).padStart(2, '0')} · {k.label}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-silver">{step.label}</p>
                <p className="text-xs text-muted">{step.detail}</p>
              </div>
              {i < steps.length - 1 && (
                <ChevronRight className="hidden h-4 w-4 shrink-0 self-center text-cyan/70 md:block" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-muted/80">
        {Object.entries(KIND_STYLE).map(([key, v]) => (
          <span key={key} className="flex items-center gap-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} /> {v.label}
          </span>
        ))}
        <span>· Synthetic, illustrative states</span>
      </p>
    </div>
  )
}
