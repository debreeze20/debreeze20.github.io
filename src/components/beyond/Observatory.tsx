import type { Interest } from '../../types/content'

interface ObservatoryProps {
  interests: Interest[]
  selected: string
  onSelect: (id: string) => void
  reducedMotion: boolean
}

const ORBIT_R = [0, 82, 130, 178]
const ORBIT_SPEED = [0, 90, 140, 200]

const CONSTELLATION: [number, number][] = [
  [36, 60], [70, 38], [104, 56], [122, 94], [96, 120],
]
const CONSTELLATION_2: [number, number][] = [
  [330, 352], [362, 330], [392, 344], [380, 380],
]

/** A small orrery: interests orbit a central star. Decorative motion only. */
export function Observatory({ interests, selected, onSelect, reducedMotion }: ObservatoryProps) {
  const c = 210
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" role="group" aria-label="Orbit visualization of personal interests">
      <defs>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#8dafff" />
          <stop offset="1" stopColor="#8dafff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {[CONSTELLATION, CONSTELLATION_2].map((pts, k) => (
        <g key={k} opacity="0.5">
          <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#8dafff" strokeOpacity="0.35" strokeWidth="0.8" />
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill="#e8eff8" className="animate-twinkle" style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
        </g>
      ))}

      {ORBIT_R.slice(1).map((r, i) => (
        <circle key={r} cx={c} cy={c} r={r} fill="none" stroke="#8dafff" strokeOpacity={0.16 - i * 0.03} strokeDasharray={i === 1 ? '2 6' : undefined} />
      ))}
      <g stroke="#8dafff" strokeOpacity="0.15">
        <line x1={c} y1="10" x2={c} y2="24" />
        <line x1={c} y1="396" x2={c} y2="410" />
        <line x1="10" y1={c} x2="24" y2={c} />
        <line x1="396" y1={c} x2="410" y2={c} />
      </g>
      <text x="14" y="410" className="fill-muted font-mono text-[8px] tracking-[0.15em]" opacity="0.7">
        OBSERVATORY · FIELD 06
      </text>

      <circle cx={c} cy={c} r="40" fill="url(#sun)" opacity="0.55" />
      <circle cx={c} cy={c} r="9" fill="#e8eff8" />

      {interests.map((it) => {
        const r = ORBIT_R[it.orbit]!
        const on = it.id === selected
        const rad = (it.angle * Math.PI) / 180
        const x = c + r * Math.cos(rad)
        const y = c + r * Math.sin(rad)
        return (
          <g
            key={it.id}
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: `${c}px ${c}px`,
                    animation: `spin ${ORBIT_SPEED[it.orbit]}s linear infinite`,
                  }
            }
          >
            <g
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={it.title}
              onClick={() => onSelect(it.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(it.id)
                }
              }}
              className="cursor-pointer outline-none [&:focus-visible>circle:nth-of-type(2)]:stroke-cyan [&:focus-visible>circle:nth-of-type(2)]:[stroke-width:3]"
            >
              <circle cx={x} cy={y} r={it.size + 12} fill="transparent" />
              <circle cx={x} cy={y} r={it.size + 7} fill="none" stroke={it.color} strokeOpacity={on ? 0.9 : 0.25} strokeDasharray={on ? '3 4' : undefined} />
              <circle cx={x} cy={y} r={it.size} fill={it.color} fillOpacity={on ? 0.95 : 0.55} />
              <circle cx={x - it.size * 0.3} cy={y - it.size * 0.3} r={it.size * 0.35} fill="#fff" fillOpacity="0.25" />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
