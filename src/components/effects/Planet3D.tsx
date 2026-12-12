import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  RingGeometry,
  Scene,
  SphereGeometry,
  WebGLRenderer,
  DoubleSide,
} from 'three'

/**
 * Slowly rotating holographic planet. Loaded lazily, desktop only, so Three.js
 * never blocks the first paint and is not shipped to visitors who don't need it.
 */
export default function Planet3D({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.7, 7.6)
    camera.lookAt(0, 0, 0)

    const planet = new Group()
    planet.rotation.z = -0.32
    scene.add(planet)

    const core = new Mesh(new SphereGeometry(1.58, 48, 48), new MeshBasicMaterial({ color: new Color('#0c1630') }))
    planet.add(core)

    const shell = new LineSegments(
      new EdgesGeometry(new IcosahedronGeometry(1.62, 3)),
      new LineBasicMaterial({ color: new Color('#8dafff'), transparent: true, opacity: 0.32 }),
    )
    planet.add(shell)

    // Surface "data points".
    const pts: number[] = []
    for (let i = 0; i < 420; i++) {
      const u = Math.random() * 2 - 1
      const th = Math.random() * Math.PI * 2
      const r = 1.66
      const s = Math.sqrt(1 - u * u)
      pts.push(r * s * Math.cos(th), r * u, r * s * Math.sin(th))
    }
    const pointGeo = new BufferGeometry()
    pointGeo.setAttribute('position', new Float32BufferAttribute(pts, 3))
    const surface = new Points(
      pointGeo,
      new PointsMaterial({ color: new Color('#56d9ff'), size: 0.028, transparent: true, opacity: 0.85, blending: AdditiveBlending }),
    )
    planet.add(surface)

    const atmosphere = new Mesh(
      new SphereGeometry(1.85, 48, 48),
      new MeshBasicMaterial({ color: new Color('#56d9ff'), transparent: true, opacity: 0.05, blending: AdditiveBlending }),
    )
    planet.add(atmosphere)

    const rings = new Group()
    rings.rotation.x = Math.PI / 2.25
    planet.add(rings)
    const ringSpecs: [number, number, string, number][] = [
      [2.35, 2.37, '#56d9ff', 0.55],
      [2.6, 2.61, '#8dafff', 0.3],
      [2.95, 2.965, '#956aff', 0.35],
    ]
    for (const [inner, outer, color, opacity] of ringSpecs) {
      rings.add(
        new Mesh(
          new RingGeometry(inner, outer, 160),
          new MeshBasicMaterial({ color: new Color(color), transparent: true, opacity, side: DoubleSide }),
        ),
      )
    }

    const moonPivot = new Group()
    rings.add(moonPivot)
    const moon = new Mesh(new SphereGeometry(0.09, 16, 16), new MeshBasicMaterial({ color: new Color('#956aff') }))
    moon.position.set(2.95, 0, 0)
    moonPivot.add(moon)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let raf = 0
    let running = true
    let px = 0
    let py = 0
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5
      py = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const tick = () => {
      if (!running) return
      shell.rotation.y += 0.0016
      surface.rotation.y += 0.0016
      core.rotation.y += 0.0016
      moonPivot.rotation.z += 0.006
      planet.rotation.x += (py * 0.25 - planet.rotation.x) * 0.03
      planet.rotation.y += (px * 0.35 - planet.rotation.y) * 0.03
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    tick()
    onReady?.()

    const io = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting)
      if (visible && !running) {
        running = true
        tick()
      } else if (!visible) {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(host)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      scene.traverse((obj) => {
        const o = obj as Mesh
        o.geometry?.dispose()
        const m = o.material as MeshBasicMaterial | MeshBasicMaterial[] | undefined
        if (Array.isArray(m)) m.forEach((x) => x.dispose())
        else m?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onReady])

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />
}
