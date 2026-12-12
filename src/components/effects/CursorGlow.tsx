import { useEffect, useRef } from 'react'

/** Subtle cursor light on desktop pointers only. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!raf)
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`
          el.style.opacity = '1'
          raf = 0
        })
    }
    const onLeave = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[400px] w-[400px] rounded-full opacity-0 transition-opacity duration-500"
      style={{ background: 'radial-gradient(circle, rgb(86 217 255 / 0.07), transparent 65%)' }}
    />
  )
}
