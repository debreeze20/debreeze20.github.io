const PALETTES = [
  ['#3b2f8f', '#0d4a6b'],
  ['#0d4a6b', '#1a2f6b'],
  ['#4a2a7a', '#123a66'],
  ['#1a3a6b', '#3d2470'],
  ['#0f4560', '#2a2a78'],
  ['#5a2370', '#1b2f70'],
  ['#163f6e', '#4a2777'],
]

/**
 * Soft nebula clouds whose tint shifts per section. Uses radial gradients and
 * opacity cross-fades only (no CSS blur filter), so it stays cheap during jumps.
 */
export function Nebula({ section }: { section: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0 transition-transform duration-[1600ms] ease-in-out"
        style={{ transform: `translate3d(${section * -1.2}vw, 0, 0)` }}
      >
        {PALETTES.map(([a, b], i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
            style={{ opacity: i === section ? 1 : 0 }}
          >
            <div
              className="absolute -left-[25vw] -top-[35vh] h-[110vh] w-[90vw] opacity-60"
              style={{ background: `radial-gradient(closest-side, ${a}, transparent)` }}
            />
            <div
              className="absolute -bottom-[40vh] -right-[20vw] h-[115vh] w-[85vw] opacity-55"
              style={{ background: `radial-gradient(closest-side, ${b}, transparent)` }}
            />
          </div>
        ))}
      </div>
      <div className="grid-overlay absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_8_20/0.75)_100%)]" />
    </div>
  )
}
