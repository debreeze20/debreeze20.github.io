import { Mail } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const ICONS = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon, Email: Mail }

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((link) => {
        const Icon = ICONS[link.label]
        const external = link.label !== 'Email'
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-2 rounded-full border border-holo/20 bg-space-800/50 px-3 py-2 text-muted transition hover:border-cyan/60 hover:text-silver"
              aria-label={external ? `${link.label} (opens in a new tab)` : `Email ${link.display}`}
            >
              <Icon className="h-4 w-4" />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase">{link.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
