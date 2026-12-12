import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SECTIONS } from '../../data/sections'
import { useApp } from '../../context/NavigationContext'

/** Bottom controls: previous / next, numbered indicators and a navigation hint. */
export function SlideControls() {
  const { index, total, goTo, next, prev } = useApp()
  const current = SECTIONS[index]!
  const prevSection = SECTIONS[index - 1]
  const nextSection = SECTIONS[index + 1]

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:pb-5">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-space-900 via-space-900/85 to-transparent lg:h-24 lg:from-space-900/80 lg:via-space-900/40" />
      <div className="pointer-events-auto mx-auto flex w-fit items-center gap-2 rounded-full glass px-2 py-1.5 sm:gap-3">
        <button
          type="button"
          onClick={prev}
          disabled={!prevSection}
          className="flex h-10 w-10 items-center justify-center rounded-full text-silver transition hover:bg-cyan/10 disabled:opacity-30"
          aria-label={prevSection ? `Previous section: ${prevSection.label}` : 'No previous section'}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <ol className="flex items-center gap-1.5" aria-label="Section indicators">
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to section ${s.number}: ${s.label}`}
                aria-current={i === index ? 'step' : undefined}
                className="group flex h-8 items-center justify-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? 'w-7 bg-cyan shadow-[0_0_10px_#56d9ff]' : 'w-1.5 bg-holo/40 group-hover:bg-holo'
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>

        <span className="hidden min-w-[9.5rem] font-mono text-[11px] tracking-[0.12em] text-muted uppercase sm:block">
          <span className="text-cyan">{current.number}</span>
          <span className="opacity-50"> / {String(total).padStart(2, '0')} </span>
          {current.shortLabel}
        </span>

        <button
          type="button"
          onClick={next}
          disabled={!nextSection}
          className="flex h-10 items-center justify-center gap-1 rounded-full bg-cyan/10 pl-3 pr-2 text-cyan transition hover:bg-cyan/20 disabled:opacity-30"
          aria-label={nextSection ? `Next section: ${nextSection.label}` : 'No next section'}
        >
          <span className="hidden font-mono text-[11px] tracking-[0.12em] uppercase md:inline">
            {nextSection ? nextSection.shortLabel : 'End'}
          </span>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-2 hidden text-center font-mono text-[10px] tracking-[0.18em] text-muted/70 uppercase lg:block" aria-hidden="true">
        Use ← → keys, scroll, or click to navigate
      </p>
      <p className="mt-1.5 text-center font-mono text-[10px] tracking-[0.18em] text-muted/70 uppercase lg:hidden" aria-hidden="true">
        Swipe or tap arrows to navigate
      </p>
    </div>
  )
}
