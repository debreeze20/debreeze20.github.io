import { lazy, Suspense, useCallback, useState } from 'react'
import { useIsDesktop } from '../../hooks/useMediaQuery'

const Planet3D = lazy(() => import('./Planet3D'))

const hasWebGL = (() => {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
})()

/** CSS/SVG planet everywhere; upgraded to a lazy Three.js planet on capable desktops. */
export function CelestialBody({ reducedMotion }: { reducedMotion: boolean }) {
  const isDesktop = useIsDesktop()
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const use3D = isDesktop && !reducedMotion && hasWebGL

  return (
    <div className="relative aspect-square w-full">
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready && use3D ? 'opacity-0' : 'opacity-100'}`}>
        <CssPlanet />
      </div>
      {use3D && (
        <Suspense fallback={null}>
          <Planet3D onReady={onReady} />
        </Suspense>
      )}
    </div>
  )
}

function CssPlanet() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="cp-body" cx="38%" cy="34%" r="70%">
          <stop offset="0" stopColor="#8dafff" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#24357a" />
          <stop offset="1" stopColor="#0a1228" />
        </radialGradient>
        <radialGradient id="cp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0.6" stopColor="#56d9ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#56d9ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="150" fill="url(#cp-glow)" />
      <g className="origin-center animate-spin-slower" style={{ transformBox: 'fill-box' }}>
        <ellipse cx="200" cy="200" rx="178" ry="56" fill="none" stroke="#956aff" strokeOpacity="0.4" transform="rotate(-18 200 200)" />
      </g>
      <circle cx="200" cy="200" r="94" fill="url(#cp-body)" />
      <g stroke="#8dafff" strokeOpacity="0.22" fill="none">
        <ellipse cx="200" cy="200" rx="94" ry="30" />
        <ellipse cx="200" cy="200" rx="94" ry="62" />
        <ellipse cx="200" cy="200" rx="30" ry="94" />
        <ellipse cx="200" cy="200" rx="62" ry="94" />
      </g>
      <ellipse cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#56d9ff" strokeOpacity="0.6" transform="rotate(-18 200 200)" />
      <circle cx="342" cy="154" r="5" fill="#56d9ff" className="animate-pulse-soft" />
    </svg>
  )
}
