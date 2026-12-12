import { MotionConfig, motion, type Variants } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { SECTIONS } from './data/sections'
import { AppContext, type AppContextValue } from './context/NavigationContext'
import { useSectionNavigation } from './hooks/useSectionNavigation'
import { useSwipe } from './hooks/useSwipe'
import { useFinePointer, usePrefersReducedMotion } from './hooks/useMediaQuery'
import { StarField } from './components/effects/StarField'
import { Nebula } from './components/effects/Nebula'
import { CursorGlow } from './components/effects/CursorGlow'
import { IntroLoader } from './components/effects/IntroLoader'
import { WarpTransit } from './components/effects/WarpTransit'
import { TopNav } from './components/nav/TopNav'
import { SlideControls } from './components/nav/SlideControls'
import { OrbitalNav } from './components/nav/OrbitalNav'
import { HomeSection } from './sections/HomeSection'
import { OdooSection } from './sections/OdooSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { SkillsSection } from './sections/SkillsSection'
import { BeyondSection } from './sections/BeyondSection'
import { ContactSection } from './sections/ContactSection'
import type { SectionId } from './types/content'

const SECTION_COMPONENTS: Record<SectionId, ComponentType<{ active: boolean }>> = {
  home: HomeSection,
  odoo: OdooSection,
  projects: ProjectsSection,
  experience: ExperienceSection,
  arsenal: SkillsSection,
  beyond: BeyondSection,
  contact: ContactSection,
}

const TITLE_IDS: Record<SectionId, string> = {
  home: 'home-title',
  odoo: 'odoo-title',
  projects: 'projects-title',
  experience: 'experience-title',
  arsenal: 'arsenal-title',
  beyond: 'beyond-title',
  contact: 'contact-title',
}

/**
 * "Stations" in space. The camera flies forward through the current station
 * (it scales past the viewer) and the next one approaches from the distance.
 * Going back reverses the flight. Only transforms and opacity are animated.
 */
const EASE_OUT = [0.16, 1, 0.3, 1] as const
const EASE_IN = [0.7, 0, 0.84, 0] as const
const STATION_VARIANTS: Variants = {
  active: {
    opacity: 1,
    scale: 1,
    x: '0vw',
    rotateY: 0,
    visibility: 'visible',
    transition: { delay: 0.38, duration: 0.95, ease: EASE_OUT, opacity: { delay: 0.38, duration: 0.5 } },
  },
  passed: {
    opacity: 0,
    scale: 2.1,
    x: '-22vw',
    rotateY: 14,
    transition: { duration: 0.55, ease: EASE_IN },
    transitionEnd: { visibility: 'hidden' },
  },
  ahead: {
    opacity: 0,
    scale: 0.3,
    x: '22vw',
    rotateY: -14,
    transition: { duration: 0.55, ease: EASE_IN },
    transitionEnd: { visibility: 'hidden' },
  },
}
const REDUCED_VARIANTS: Variants = {
  active: { opacity: 1, visibility: 'visible', transition: { duration: 0 } },
  passed: { opacity: 0, transitionEnd: { visibility: 'hidden' }, transition: { duration: 0 } },
  ahead: { opacity: 0, transitionEnd: { visibility: 'hidden' }, transition: { duration: 0 } },
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const finePointer = useFinePointer()
  const [locks, setLocks] = useState(0)
  const locked = locks > 0
  const nav = useSectionNavigation(locked)
  const viewportRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  const lock = useCallback(() => {
    setLocks((n) => n + 1)
    let released = false
    return () => {
      if (released) return
      released = true
      setLocks((n) => n - 1)
    }
  }, [])

  useSwipe(viewportRef, { onNext: nav.next, onPrev: nav.prev, locked })

  // Move focus to the new slide's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    const section = SECTIONS[nav.index]!
    document.title = nav.index === 0 ? 'Desi Shofiana Sari — Odoo Developer' : `${section.label} — Desi Shofiana Sari`
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const t = window.setTimeout(() => document.getElementById(TITLE_IDS[section.id])?.focus({ preventScroll: true }), reducedMotion ? 0 : 900)
    return () => clearTimeout(t)
  }, [nav.index, reducedMotion])

  const ctx = useMemo<AppContextValue>(() => ({ ...nav, lock, reducedMotion }), [nav, lock, reducedMotion])

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={ctx}>
        <a
          href={`#${SECTIONS[1]!.id}`}
          onClick={(e) => {
            e.preventDefault()
            nav.goTo(1)
          }}
          className="sr-only z-[70] rounded-md bg-cyan px-3 py-2 text-space-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to Odoo Engineering
        </a>

        <IntroLoader reducedMotion={reducedMotion} />
        <Nebula section={nav.index} />
        <StarField section={nav.index} reducedMotion={reducedMotion} />
        <WarpTransit index={nav.index} direction={nav.direction} reducedMotion={reducedMotion} />
        {finePointer && !reducedMotion && <CursorGlow />}

        <TopNav />

        <main ref={viewportRef} className="fixed inset-0 z-10 overflow-hidden" aria-roledescription="carousel" aria-label="Portfolio sections">
          <div className="relative h-full w-full" style={{ perspective: '1400px' }}>
            {SECTIONS.map((s, i) => {
              const Component = SECTION_COMPONENTS[s.id]
              const active = i === nav.index
              const state = active ? 'active' : i < nav.index ? 'passed' : 'ahead'
              return (
                <motion.section
                  key={s.id}
                  id={`section-${s.id}`}
                  aria-labelledby={TITLE_IDS[s.id]}
                  aria-roledescription="slide"
                  inert={!active}
                  className="absolute inset-0 h-full w-full overflow-hidden will-change-transform"
                  initial={false}
                  animate={state}
                  variants={reducedMotion ? REDUCED_VARIANTS : STATION_VARIANTS}
                  style={{ transformStyle: 'preserve-3d', zIndex: active ? 2 : 1 }}
                >
                  <Component active={active} />
                </motion.section>
              )
            })}
          </div>
        </main>

        <SlideControls />
        <OrbitalNav />
      </AppContext.Provider>
    </MotionConfig>
  )
}
