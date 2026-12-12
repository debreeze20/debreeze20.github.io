import { ERP_MODULES } from '../../data/odoo'
import type { ErpModule } from '../../types/content'

interface Pos {
  x: number
  y: number
}

const POS: Record<string, Pos> = {
  sales: { x: 280, y: 48 },
  inventory: { x: 280, y: 148 },
  manufacturing: { x: 280, y: 248 },
  accounting: { x: 280, y: 348 },
  payment: { x: 280, y: 448 },
  master: { x: 92, y: 98 },
  planning: { x: 92, y: 248 },
  approval: { x: 468, y: 158 },
  quality: { x: 468, y: 298 },
  reporting: { x: 468, y: 420 },
}

const MAIN_FLOW: [string, string][] = [
  ['sales', 'inventory'],
  ['inventory', 'manufacturing'],
  ['manufacturing', 'accounting'],
  ['accounting', 'payment'],
]

const SUPPORT_LINKS: [string, string][] = [
  ['master', 'sales'],
  ['master', 'inventory'],
  ['planning', 'manufacturing'],
  ['approval', 'sales'],
  ['approval', 'manufacturing'],
  ['quality', 'manufacturing'],
  ['reporting', 'accounting'],
  ['reporting', 'payment'],
]

interface ErpDiagramProps {
  selected: string
  onSelect: (id: string) => void
}

const isLinked = (a: string, b: string, sel: string) => a === sel || b === sel

/** Interactive SVG architecture of how ERP modules connect (illustrative). */
export function ErpDiagram({ selected, onSelect }: ErpDiagramProps) {
  const byId = Object.fromEntries(ERP_MODULES.map((m) => [m.id, m])) as Record<string, ErpModule>

  const curve = (a: Pos, b: Pos) => {
    const mx = (a.x + b.x) / 2
    return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`
  }

  return (
    <svg viewBox="0 0 560 500" className="h-full w-full" role="group" aria-label="Interactive ERP architecture diagram">
      <defs>
        <linearGradient id="flow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#56d9ff" />
          <stop offset="1" stopColor="#956aff" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Coordinate ticks */}
      <g stroke="#8dafff" strokeOpacity="0.12">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={i * 56} y1="0" x2={i * 56} y2="6" />
        ))}
      </g>

      {/* Support connections */}
      {SUPPORT_LINKS.map(([a, b]) => {
        const on = isLinked(a, b, selected)
        return (
          <path
            key={`${a}-${b}`}
            d={curve(POS[a]!, POS[b]!)}
            fill="none"
            stroke={on ? '#56d9ff' : '#8dafff'}
            strokeOpacity={on ? 0.85 : 0.22}
            strokeWidth={on ? 1.6 : 1}
            strokeDasharray="4 6"
            className={on ? 'animate-dash' : ''}
          />
        )
      })}

      {/* Payment gate feedback loop: payment status can gate production release */}
      <path
        d="M194,448 C140,448 140,248 194,248"
        fill="none"
        stroke="#d65bdb"
        strokeOpacity={selected === 'payment' || selected === 'manufacturing' ? 0.8 : 0.25}
        strokeDasharray="2 5"
        className={selected === 'payment' || selected === 'manufacturing' ? 'animate-dash' : ''}
      />
      <text x="132" y="352" textAnchor="middle" className="fill-magenta font-mono text-[9px] tracking-[0.12em]" opacity="0.7" transform="rotate(-90 132 352)">
        PAYMENT GATE
      </text>

      {/* Main flow */}
      {MAIN_FLOW.map(([a, b]) => {
        const pa = POS[a]!
        const pb = POS[b]!
        const on = isLinked(a, b, selected)
        return (
          <g key={`${a}-${b}`}>
            <line x1={pa.x} y1={pa.y + 23} x2={pb.x} y2={pb.y - 24} stroke="url(#flow)" strokeWidth={on ? 2.4 : 1.6} strokeOpacity={on ? 1 : 0.55} />
            <line
              x1={pa.x}
              y1={pa.y + 23}
              x2={pb.x}
              y2={pb.y - 24}
              stroke="#e8eff8"
              strokeWidth="2"
              strokeDasharray="2 22"
              className="animate-dash"
              strokeOpacity="0.8"
            />
            <path d={`M${pb.x - 5},${pb.y - 31} L${pb.x},${pb.y - 25} L${pb.x + 5},${pb.y - 31}`} fill="none" stroke="#56d9ff" strokeWidth="1.5" />
          </g>
        )
      })}

      {/* Nodes */}
      {ERP_MODULES.map((m) => {
        const p = POS[m.id]!
        const core = m.kind === 'core'
        const w = core ? 172 : 164
        const h = core ? 46 : 36
        const on = selected === m.id
        const linked = !on && (byId[selected]?.connectsTo.includes(m.id) || m.connectsTo.includes(selected))
        return (
          <g
            key={m.id}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`${m.label}${core ? '' : ' (supporting process)'}`}
            onClick={() => onSelect(m.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(m.id)
              }
            }}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-cyan [&:focus-visible>rect]:[stroke-width:2.5]"
            transform={`translate(${p.x - w / 2}, ${p.y - h / 2})`}
          >
            {on && <rect width={w} height={h} rx={core ? 12 : 18} fill="#56d9ff" opacity="0.25" filter="url(#glow)" />}
            <rect
              width={w}
              height={h}
              rx={core ? 12 : 18}
              fill={on ? '#12304a' : '#0d1630'}
              stroke={on ? '#56d9ff' : linked ? '#8dafff' : core ? '#8dafff66' : '#956aff55'}
              strokeWidth={on ? 1.8 : 1}
            />
            <text x={core ? 14 : 12} y={h / 2 + 4} className={`font-mono text-[9px] tracking-[0.14em] ${on ? 'fill-cyan' : 'fill-muted'}`}>
              {m.code}
            </text>
            <text
              x={core ? 46 : 42}
              y={h / 2 + 4.5}
              className={`font-display ${core ? 'text-[14px] font-semibold' : 'text-[11.5px] font-medium'} ${on ? 'fill-silver' : 'fill-silver/85'}`}
            >
              {m.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
