import type { SocialLink } from '../types/content'

const base = import.meta.env.BASE_URL

export const PROFILE = {
  name: 'Desi Shofiana Sari',
  title: 'Odoo Developer',
  headline: 'Building Intelligent Business Systems with Odoo.',
  supportingHeadline:
    'Engineering business workflows, customizing ERP systems, and transforming operational requirements into practical software solutions.',
  homeDescription:
    'Customizing ERP systems, engineering manufacturing workflows, and automating complex business operations.',
  about: [
    'I am an Odoo Developer with hands-on experience developing and customizing ERP solutions across Odoo 13, 16, and 17. My work focuses on manufacturing workflows, Sales and Inventory customization, business process automation, approval systems, reporting, and backend development.',
    'I enjoy understanding how businesses operate and translating complex operational requirements into efficient, reliable, and maintainable software solutions.',
  ],
  location: 'Yogyakarta, Indonesia',
  specialization: 'Odoo ERP Development',
  experienceSince: 'April 2024 — Present',
  tagline: 'An Odoo Developer by profession. A technology explorer by curiosity.',
  finalMessage: 'Engineering business. Exploring beyond.',
  email: 'desishofianasixa07@gmail.com',
  resumeUrl: `${base}resume/Desi-Shofiana-Sari-Resume.pdf`,
  resumeFileName: 'Desi-Shofiana-Sari-Resume.pdf',
  education: {
    degree: 'Bachelor of Computer Science — Informatics Engineering',
    school: 'Dian Nuswantoro University',
    year: '2023',
    gpa: '3.6 / 4.0',
  },
} as const

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/desi-shofiana-sari-8764a91b3/',
    display: 'linkedin.com/in/desi-shofiana-sari-8764a91b3',
  },
  { label: 'GitHub', href: 'https://github.com/debreeze20', display: 'github.com/debreeze20' },
  { label: 'Email', href: `mailto:${PROFILE.email}`, display: PROFILE.email },
]
