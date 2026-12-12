import { motion } from 'motion/react'
import { Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { PROFILE, SOCIAL_LINKS } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons'
import { SlideFrame } from '../components/ui/SlideFrame'
import { useApp } from '../context/NavigationContext'

const LINES = ['> open channel --to desi.shofiana.sari', '> handshake ··· OK', '> channel ready', '> awaiting transmission_']

export function ContactSection({ active }: { active: boolean }) {
  const { reducedMotion } = useApp()
  const [copied, setCopied] = useState(false)
  const linkedin = SOCIAL_LINKS.find((l) => l.label === 'LinkedIn')!
  const github = SOCIAL_LINKS.find((l) => l.label === 'GitHub')!

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const rows = [
    { key: 'EMAIL', value: PROFILE.email, href: `mailto:${PROFILE.email}`, Icon: Mail, external: false },
    { key: 'LINKEDIN', value: linkedin.display, href: linkedin.href, Icon: LinkedInIcon, external: true },
    { key: 'GITHUB', value: github.display, href: github.href, Icon: GitHubIcon, external: true },
    { key: 'LOCATION', value: PROFILE.location, Icon: MapPin },
  ]

  return (
    <SlideFrame>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <p className="label-mono flex items-center gap-3">
            <span className="text-cyan">07</span>
            <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
            Transmission
          </p>
          <h2
            id="contact-title"
            tabIndex={-1}
            className="mt-3 font-display text-[clamp(2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-tight text-silver outline-none"
          >
            Let&apos;s build something <span className="text-gradient">meaningful.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
            Interested in Odoo development, ERP engineering, or building better business systems? Let&apos;s connect.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Send className="h-4 w-4" /> Send email
            </a>
            <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} className="btn-ghost">
              <Download className="h-4 w-4" /> Download resume
            </a>
          </div>
        </div>

        <div className="glass overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-holo/15 bg-space-900/60 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-magenta/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-nebula/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
            <span className="ml-3 font-mono text-[11px] tracking-[0.12em] text-muted">transmission-terminal — uplink</span>
          </div>
          <div className="p-4 font-mono text-[12.5px] sm:p-5">
            <div className="text-muted" aria-hidden="true">
              {LINES.map((l, i) => (
                <motion.p
                  key={l}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={active || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: active ? 0.2 + i * 0.25 : 0 }}
                  className={i === LINES.length - 1 ? 'text-cyan' : ''}
                >
                  {l}
                </motion.p>
              ))}
            </div>

            <dl className="mt-4 divide-y divide-holo/10 border-y border-holo/10">
              {rows.map(({ key, value, href, Icon, external }) => (
                <div key={key} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                  <dt className="flex w-24 items-center gap-2 text-[10.5px] tracking-[0.16em] text-muted">
                    <Icon className="h-3.5 w-3.5 text-holo" /> {key}
                  </dt>
                  <dd className="min-w-0 flex-1 break-all text-silver">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="underline decoration-cyan/30 underline-offset-4 transition hover:text-cyan hover:decoration-cyan"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                  {key === 'EMAIL' && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="flex items-center gap-1.5 rounded-md border border-holo/20 px-2 py-1 text-[10.5px] tracking-[0.12em] text-muted transition hover:border-cyan hover:text-cyan"
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-cyan" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'COPIED' : 'COPY'}
                    </button>
                  )}
                </div>
              ))}
            </dl>
            <p className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-10 flex flex-col items-center gap-2 text-center lg:mt-14">
        <p className="font-display text-lg font-medium text-silver/90 sm:text-xl">{PROFILE.finalMessage}</p>
        <p className="label-mono text-[10px]">
          © {new Date().getFullYear()} {PROFILE.name} · Odoo Developer · {PROFILE.location}
        </p>
      </footer>
    </SlideFrame>
  )
}
