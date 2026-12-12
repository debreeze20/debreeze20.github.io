import { motion } from 'motion/react'
import { SECTIONS } from '../../data/sections'
import { useApp } from '../../context/NavigationContext'

/** Fixed top bar: identity mark + numbered section names (desktop) / current section (mobile). */
export function TopNav() {
  const { index, goTo } = useApp()
  const current = SECTIONS[index]!
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-space-900 via-space-900/80 to-transparent lg:from-space-900/70 lg:via-space-900/30" />
      <div className="pointer-events-auto mx-auto flex items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 lg:px-10 lg:pt-5">
        <button
          type="button"
          onClick={() => goTo(0)}
          className="flex items-center gap-3 rounded-full py-1 pr-2 text-left"
          aria-label="Desi Shofiana Sari, go to Home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-cyan/40">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_12px_#56d9ff]" />
            <span className="absolute inset-[-5px] rounded-full border border-dashed border-holo/25 animate-spin-slow" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-wide text-silver">DESI S. SARI</span>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-cyan">ODOO DEVELOPER</span>
          </span>
        </button>

        <nav aria-label="Sections" className="hidden xl:block">
          <ol className="glass flex items-center gap-1 rounded-full p-1">
            {SECTIONS.map((s, i) => {
              const active = i === index
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      goTo(i)
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors ${
                      active ? 'text-space-900' : 'text-muted hover:text-silver'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-cyan"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative opacity-70">{s.number}</span>
                    <span className="relative">{s.shortLabel}</span>
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <p className="label-mono hidden text-right sm:block xl:hidden" aria-live="polite">
          <span className="text-cyan">{current.number}</span> / 07 · {current.label}
        </p>
        <p className="label-mono hidden text-right 2xl:block">{current.coordinate}</p>
      </div>
    </header>
  )
}
