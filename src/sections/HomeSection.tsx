import { motion } from 'motion/react'
import { ArrowRight, Download } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { useApp } from '../context/NavigationContext'
import { CelestialBody } from '../components/effects/CelestialBody'
import { SocialLinks } from '../components/ui/SocialLinks'
import { SlideFrame } from '../components/ui/SlideFrame'

const META = [
  { k: 'Location', v: PROFILE.location },
  { k: 'Specialization', v: PROFILE.specialization },
  { k: 'Experience', v: PROFILE.experienceSince },
]

export function HomeSection({ active }: { active: boolean }) {
  const { goTo, reducedMotion } = useApp()
  const fade = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: active ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
          transition: { duration: 0.7, delay: delay + 0.45, ease: [0.2, 0.7, 0.2, 1] as const },
        }

  return (
    <SlideFrame>
      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p {...fade(0.05)} className="label-mono flex items-center gap-3">
            <span className="text-cyan">01</span>
            <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
            Identity · Personnel file
          </motion.p>

          <motion.h1
            id="home-title"
            tabIndex={-1}
            {...fade(0.12)}
            className="mt-4 font-display text-[clamp(2.4rem,7.2vw,6rem)] font-semibold leading-[0.92] tracking-[-0.02em] text-silver outline-none"
          >
            Desi Shofiana
            <br />
            Sari
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-4 flex items-center gap-3">
            <span className="rounded-md border border-cyan/50 bg-cyan/10 px-3 py-1.5 font-mono text-sm font-medium tracking-[0.28em] text-cyan shadow-[0_0_30px_-8px_#56d9ff] sm:text-base">
              ODOO DEVELOPER
            </span>
          </motion.p>

          <motion.p {...fade(0.28)} className="mt-6 max-w-xl font-display text-[clamp(1.25rem,2.3vw,1.9rem)] font-medium leading-snug text-gradient">
            {PROFILE.headline}
          </motion.p>
          <motion.p {...fade(0.34)} className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {PROFILE.homeDescription}
          </motion.p>

          <motion.dl {...fade(0.4)} className="mt-6 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-3">
            {META.map((m) => (
              <div key={m.k} className="border-l border-holo/25 pl-3">
                <dt className="label-mono text-[10px]">{m.k}</dt>
                <dd className="mt-0.5 font-mono text-[12px] uppercase tracking-[0.06em] text-silver">{m.v}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div {...fade(0.48)} className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary" onClick={() => goTo('projects')}>
              Explore my work <ArrowRight className="h-4 w-4" />
            </button>
            <a className="btn-ghost" href={PROFILE.resumeUrl} download={PROFILE.resumeFileName}>
              <Download className="h-4 w-4" /> Download resume
            </a>
          </motion.div>

          <motion.div {...fade(0.56)} className="mt-6">
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          className="relative order-1 mx-auto w-[min(62vw,280px)] sm:w-[min(50vw,360px)] lg:order-2 lg:w-full lg:max-w-[560px]"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={active || reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <CelestialBody reducedMotion={reducedMotion} />
          <span className="label-mono absolute left-0 top-[8%] hidden lg:block">
            <span className="text-cyan">◎</span> OBJ-001 · ERP CORE
          </span>
          <span className="label-mono absolute bottom-[10%] right-0 hidden lg:block">LAT −7.79° · LON 110.36°</span>
        </motion.div>
      </div>
    </SlideFrame>
  )
}
