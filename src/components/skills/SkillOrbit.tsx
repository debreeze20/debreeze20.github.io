import type { SkillCategory } from '../../types/content'

interface SkillOrbitProps {
  categories: SkillCategory[]
  selected: string
  onSelect: (id: string) => void
}

/** Categories orbiting the Odoo core. Selecting one reveals its connected skills. */
export function SkillOrbit({ categories, selected, onSelect }: SkillOrbitProps) {
  const cx = 220
  const cy = 220
  const r = 160
  return (
    <svg viewBox="-70 0 580 440" overflow="visible" className="h-full w-full" role="group" aria-label="Technical skill categories">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#8dafff" strokeOpacity="0.18" />
      <circle cx={cx} cy={cy} r={r - 52} fill="none" stroke="#956aff" strokeOpacity="0.18" strokeDasharray="3 6" className="origin-center animate-spin-slower" style={{ transformBox: 'fill-box' }} />
      <circle cx={cx} cy={cy} r={r + 34} fill="none" stroke="#56d9ff" strokeOpacity="0.08" />

      {categories.map((c, i) => {
        const a = (i / categories.length) * Math.PI * 2 - Math.PI / 2
        const x = cx + r * Math.cos(a)
        const y = cy + r * Math.sin(a)
        const on = c.id === selected
        return (
          <line key={`l-${c.id}`} x1={cx} y1={cy} x2={x} y2={y} stroke={on ? '#56d9ff' : '#8dafff'} strokeOpacity={on ? 0.9 : 0.15} strokeDasharray={on ? '4 5' : undefined} className={on ? 'animate-dash' : ''} />
        )
      })}

      <circle cx={cx} cy={cy} r="58" fill="#0d1630" stroke="#56d9ff" strokeOpacity="0.6" />
      <circle cx={cx} cy={cy} r="66" fill="none" stroke="#56d9ff" strokeOpacity="0.15" />
      <text x={cx} y={cy - 4} textAnchor="middle" className="fill-cyan font-mono text-[10px] tracking-[0.2em]">
        CORE
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" className="fill-silver font-display text-[15px] font-semibold">
        Odoo
      </text>

      {categories.map((c, i) => {
        const a = (i / categories.length) * Math.PI * 2 - Math.PI / 2
        const x = cx + r * Math.cos(a)
        const y = cy + r * Math.sin(a)
        const on = c.id === selected
        const cos = Math.cos(a)
        const sin = Math.sin(a)
        const side = Math.abs(cos) > 0.3
        const anchor = !side ? 'middle' : cos > 0 ? 'start' : 'end'
        const lx = !side ? x : x + (cos > 0 ? 28 : -28)
        const ly = !side ? (sin < 0 ? y - 30 : y + 40) : y + (sin > 0.5 ? 18 : 4)
        return (
          <g
            key={c.id}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`${c.label}: ${c.skills.length} skills`}
            onClick={() => onSelect(c.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(c.id)
              }
            }}
            className="cursor-pointer outline-none [&:focus-visible>circle:nth-of-type(2)]:stroke-cyan [&:focus-visible>circle:nth-of-type(2)]:[stroke-width:3]"
          >
            <circle cx={x} cy={y} r="30" fill="transparent" />
            <circle cx={x} cy={y} r={on ? 22 : 18} fill={on ? '#12304a' : '#0d1630'} stroke={on ? '#56d9ff' : '#8dafff'} strokeOpacity={on ? 1 : 0.45} strokeWidth={on ? 2 : 1} />
            <text x={x} y={y + 3.5} textAnchor="middle" className={`font-mono text-[9px] tracking-[0.08em] ${on ? 'fill-cyan' : 'fill-muted'}`}>
              {c.code}
            </text>
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              className={`font-display text-[12.5px] ${on ? 'fill-silver font-semibold' : 'fill-muted'}`}
            >
              {c.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
