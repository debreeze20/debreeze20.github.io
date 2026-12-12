import type { ReactNode } from 'react'

interface SectionHeaderProps {
  number: string
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  id: string
}

/** Heading block for each slide. The h2 receives focus when its slide becomes active. */
export function SectionHeader({ number, eyebrow, title, subtitle, id }: SectionHeaderProps) {
  return (
    <header className="mb-5 lg:mb-8">
      <p className="label-mono flex items-center gap-3">
        <span className="text-cyan">{number}</span>
        <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
        {eyebrow}
      </p>
      <h2
        id={id}
        tabIndex={-1}
        className="mt-3 font-display text-[clamp(1.75rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight text-silver outline-none"
      >
        {title}
      </h2>
      {subtitle && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted lg:text-base">{subtitle}</p>}
    </header>
  )
}
