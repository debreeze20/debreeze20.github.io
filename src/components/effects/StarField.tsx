import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  depth: number
  phase: number
  hue: number
}

interface StarFieldProps {
  /** Active section index, used for a subtle parallax drift between slides. */
  section: number
  reducedMotion: boolean
}

const COLORS = ['232,239,248', '141,175,255', '86,217,255', '149,106,255']

/** Lightweight 2D-canvas star field with twinkle and parallax. No WebGL needed. */
export function StarField({ section, reducedMotion }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const targetRef = useRef(section)
  targetRef.current = section
  const redrawRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let stars: Star[] = []
    let width = 0
    let height = 0
    let raf = 0
    let offset = targetRef.current
    let lastTarget = targetRef.current
    let warpStart = -1e9
    const WARP_MS = 1150
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const build = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Fewer stars on small screens.
      const density = width < 640 ? 9000 : width < 1024 ? 6500 : 4200
      const count = Math.round((width * height) / density)
      stars = Array.from({ length: count }, () => {
        const depth = Math.random()
        return {
          x: Math.random() * (width + 400),
          y: Math.random() * height,
          r: 0.3 + depth * 1.2,
          depth,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random() < 0.82 ? 0 : 1 + Math.floor(Math.random() * 3),
        }
      })
    }

    const draw = (t: number) => {
      // A section change triggers a "warp jump": stars stretch into hyperspace streaks.
      if (targetRef.current !== lastTarget) {
        lastTarget = targetRef.current
        if (!reducedMotion) warpStart = t
      }
      const p = (t - warpStart) / WARP_MS
      const warp = p >= 0 && p <= 1 ? Math.pow(Math.sin(Math.PI * p), 1.6) : 0
      offset += (targetRef.current - offset) * (warp > 0 ? 0.035 : 0.06)
      ctx.clearRect(0, 0, width, height)
      const span = width + 400
      const cx = width / 2
      const cy = height / 2
      const maxR = Math.hypot(cx, cy)
      ctx.lineCap = 'round'
      for (const s of stars) {
        const shift = offset * (12 + s.depth * 48)
        let x = (s.x - shift) % span
        if (x < 0) x += span
        x -= 200
        let y = s.y
        const tw = reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.0012 * (0.4 + s.depth) + s.phase)
        const alpha = (0.25 + s.depth * 0.6) * tw
        if (warp > 0.01) {
          const dx = x - cx
          const dy = y - cy
          const dist = Math.hypot(dx, dy) || 1
          const push = 1 + warp * (0.25 + s.depth * 0.9)
          x = cx + dx * push
          y = cy + dy * push
          const len = warp * (30 + s.depth * 220) * (0.35 + dist / maxR)
          ctx.beginPath()
          ctx.strokeStyle = `rgba(${s.hue === 0 ? '141,175,255' : COLORS[s.hue]},${Math.min(1, alpha + warp * 0.5)})`
          ctx.lineWidth = s.r * (1 + warp)
          ctx.moveTo(x, y)
          ctx.lineTo(x - (dx / dist) * len, y - (dy / dist) * len)
          ctx.stroke()
          continue
        }
        ctx.beginPath()
        ctx.fillStyle = `rgba(${COLORS[s.hue]},${alpha})`
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    build()
    redrawRef.current = () => {
      offset = targetRef.current
      draw(0)
    }
    if (reducedMotion) {
      offset = targetRef.current
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const onResize = () => {
      build()
      if (reducedMotion) draw(0)
    }
    const onVisibility = () => {
      if (reducedMotion) return
      if (document.hidden) cancelAnimationFrame(raf)
      else raf = requestAnimationFrame(loop)
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  // Static mode: redraw once when the section changes.
  useEffect(() => {
    if (!reducedMotion) return
    redrawRef.current?.()
  }, [section, reducedMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
