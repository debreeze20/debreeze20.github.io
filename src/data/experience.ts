import type { Experience } from '../types/content'

export const EXPERIENCE: Experience[] = [
  {
    id: 'flexypack',
    company: 'Flexy Pack.com',
    role: 'Odoo Developer',
    employment: 'Full-time',
    period: 'April 2024 — Present',
    periodShort: 'Apr 2024 — Present',
    location: 'Yogyakarta, Indonesia',
    summary:
      'Developing and customizing Odoo across sales, manufacturing, approval, finance, master data and security.',
    groups: [
      {
        title: 'Sales & Inventory',
        items: [
          'Customized Sales Orders and Quotations',
          'Variant search',
          'Address handling',
          'Delivery Order and Invoice integration',
        ],
      },
      {
        title: 'Manufacturing',
        items: [
          'Production workflows',
          'Design and proofing orders',
          'Production gates',
          'Order consolidation',
          'Flexographic print scheduling',
        ],
      },
      {
        title: 'Approval & Proofing',
        items: ['Customer design approval', 'Proofing workflows', 'Payment and approval checks'],
      },
      {
        title: 'Invoice & Payment',
        items: ['Payment status accuracy', 'Completion tracking', 'Payment returns and notes'],
      },
      {
        title: 'Master Data & Quality',
        items: ['Product variant management', 'Postal-code hierarchy', 'Import wizards', 'Optical Density calibration'],
      },
      {
        title: 'Security & HR',
        items: ['Access rights', 'Record rules', 'Design-file permissions', 'Payroll automation'],
      },
      {
        title: 'Technical',
        items: ['Custom modules', 'API controllers', 'Cron jobs', 'QWeb reports', 'UI views', 'Debugging', 'Migration'],
      },
      {
        title: 'Additional Development Practices',
        items: [
          'AI-assisted development using Claude (Anthropic)',
          'QA support for development tickets on dev environments',
          'Jira workflow integration via Atlassian MCP',
        ],
      },
    ],
  },
  {
    id: 'doodex',
    company: 'PT. Doodex',
    role: 'Junior Odoo Developer',
    period: 'February 2024 — March 2024',
    periodShort: 'Feb — Mar 2024',
    location: 'Yogyakarta, Indonesia',
    summary: 'Built Odoo 16 addon modules.',
    groups: [
      {
        title: 'Responsibilities',
        items: ['Odoo 16 addon development', 'Custom views', 'Smart buttons', 'Computed fields', 'Workflow states', 'Access rights'],
      },
    ],
  },
  {
    id: 'bangkit',
    company: 'Bangkit Academy',
    role: 'Cloud Computing Cohort',
    period: 'February 2022 — August 2022',
    periodShort: 'Feb — Aug 2022',
    summary: 'Built JavaScript REST API backends deployed on Google Cloud.',
    groups: [
      {
        title: 'Responsibilities',
        items: ['JavaScript REST API backend development', 'Google Cloud Compute Engine', 'Cloud Run', 'Google Kubernetes Engine'],
      },
    ],
  },
]
