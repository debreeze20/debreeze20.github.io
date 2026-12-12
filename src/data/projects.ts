import type { ProjectCaseStudy } from '../types/content'

/**
 * Case studies describe my own work at Flexy Pack.com as listed in my resume.
 * Workflow diagrams use synthetic, illustrative states. No proprietary code,
 * screenshots, customer names or internal figures are published here.
 */
const ROLE_NOTE =
  'Developed in my role as Odoo Developer at Flexy Pack.com. Business requirements, review and final acceptance involved the wider company team; the implementation described here is my contribution.'
const AI_NOTE =
  'Developed in my role as Odoo Developer at Flexy Pack.com using AI-assisted development (Claude by Anthropic). Business requirements, review and final acceptance involved the wider company team; the implementation described here is my contribution.'

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'manufacturing-workflow',
    number: '01',
    title: 'Manufacturing Workflow Engineering',
    category: 'Manufacturing / MRP',
    summary: 'Customized manufacturing workflows for production, design and proofing orders.',
    businessContext:
      'Manufacturing operations require coordinated production workflows, design orders, proofing orders, and production scheduling.',
    contribution: 'Developed customized manufacturing workflows for production, design, and proofing orders.',
    technicalScope: [
      'Production workflow customization',
      'Production gates',
      'Order consolidation',
      'Flexographic print scheduling',
      'Manufacturing business logic',
    ],
    technologies: ['Odoo', 'Python', 'PostgreSQL', 'XML'],
    overview:
      'A set of customized Odoo manufacturing workflows that connect production, design and proofing work, so that a printed product moves through the right steps in the right order.',
    problem:
      'Printed production is not a single step. Artwork has to be designed and proofed, related orders may need to be produced together, and print runs must be scheduled. Standard manufacturing flows do not capture all of these dependencies on their own.',
    objectives: [
      'Represent production, design and proofing orders as connected workflows.',
      'Prevent work from moving forward before its prerequisites are met.',
      'Allow related orders to be consolidated for production.',
      'Support scheduling of flexographic print work.',
    ],
    approach: [
      'Extended Odoo manufacturing models with custom states and fields using the ORM.',
      'Implemented production gates as server-side checks on state transitions.',
      'Added consolidation logic for grouping compatible orders.',
      'Built XML views so users can follow and act on each stage.',
    ],
    workflow: [
      { label: 'Sales Order', detail: 'Confirmed demand', kind: 'state' },
      { label: 'Design Order', detail: 'Artwork prepared', kind: 'state' },
      { label: 'Proofing Order', detail: 'Proof reviewed', kind: 'state' },
      { label: 'Production Gate', detail: 'Prerequisites checked', kind: 'gate' },
      { label: 'Consolidation', detail: 'Compatible orders grouped', kind: 'system' },
      { label: 'Print Scheduling', detail: 'Flexographic run planned', kind: 'state' },
    ],
    contributionDetails: [
      'Designed and implemented the custom workflow states and transitions.',
      'Wrote the production gate and order consolidation business logic.',
      'Built the related XML views for daily use.',
    ],
    contributionNote: ROLE_NOTE,
    outcome: [
      'Production, design and proofing work now follow one connected, explicit workflow inside Odoo.',
      'Gate conditions are enforced by the system rather than tracked by hand.',
    ],
    aiAssisted: false,
  },
  {
    id: 'design-proofing-approval',
    number: '02',
    title: 'Customer Design & Proofing Approval',
    category: 'Approval Workflow',
    summary: 'A customer design and proofing approval workflow with payment and approval checks.',
    businessContext:
      'Customer design approval and payment verification must be completed before production can proceed.',
    contribution: 'Developed a customer design and proofing approval workflow with payment and approval checks.',
    technicalScope: [
      'Approval states',
      'Payment verification',
      'Proofing workflow',
      'Production release conditions',
      'Custom business logic',
    ],
    technologies: ['Odoo', 'Python', 'XML', 'PostgreSQL'],
    overview:
      'An approval workflow that records when a customer has approved a design proof, checks the payment condition, and only then lets the order be released to production.',
    problem:
      'Producing an order before the customer has approved the design, or before the agreed payment condition is met, is costly to reverse. The approval and payment status needs to be visible and enforced in one place.',
    objectives: [
      'Track design and proof approval as explicit states.',
      'Check payment and approval conditions before production.',
      'Make the current approval status clear to the people who need it.',
    ],
    approach: [
      'Modelled approval states and transitions on the relevant Odoo records.',
      'Added server-side validation for payment and approval checks.',
      'Defined production release conditions that depend on both checks.',
      'Exposed status and actions through customized form and list views.',
    ],
    workflow: [
      { label: 'Design Draft', detail: 'Artwork submitted', kind: 'state' },
      { label: 'Proof Sent', detail: 'Customer reviews proof', kind: 'state' },
      { label: 'Approved / Revise', detail: 'Customer decision recorded', kind: 'gate' },
      { label: 'Payment Check', detail: 'Payment condition verified', kind: 'gate' },
      { label: 'Release', detail: 'Order allowed into production', kind: 'state' },
    ],
    contributionDetails: [
      'Implemented the approval states, checks and release conditions.',
      'Wrote the business logic that ties approval and payment status together.',
      'Built the views users work with.',
    ],
    contributionNote: ROLE_NOTE,
    outcome: [
      'Production release depends on recorded approval and payment conditions instead of manual confirmation.',
      'Approval status is visible on the record itself.',
    ],
    aiAssisted: false,
  },
  {
    id: 'production-lifecycle',
    number: '03',
    title: 'Production Order Lifecycle Automation',
    category: 'Manufacturing / Lifecycle',
    summary: 'Re-engineered the production order lifecycle with payment gates, release flow and order splitting.',
    businessContext: 'Production orders require structured lifecycle management and controlled release processes.',
    contribution: 'Re-engineered the production order lifecycle.',
    technicalScope: ['Payment gates', 'Production release flow', 'Order splitting', 'Additional workflow stages', 'Lifecycle customization'],
    technologies: ['Odoo', 'Python', 'PostgreSQL'],
    overview:
      'A redesign of how a production order moves from creation to completion: which stages exist, what must be true before each step, and how an order can be split.',
    problem:
      'As operations grow, a simple production lifecycle stops matching reality. Orders need payment-dependent release, extra stages, and sometimes need to be split into smaller production orders.',
    objectives: [
      'Introduce a payment gate before release.',
      'Define a controlled release flow.',
      'Support splitting an order into multiple production orders.',
      'Add new lifecycle stages where the process requires them.',
    ],
    approach: [
      'Mapped the existing lifecycle and the required stages.',
      'Implemented new states and transition rules in Python on the Odoo models.',
      'Added order splitting logic that keeps related records consistent.',
      'Used AI-assisted development (Claude) to speed up implementation and review.',
    ],
    workflow: [
      { label: 'Draft', detail: 'Production order created', kind: 'state' },
      { label: 'Payment Gate', detail: 'Payment condition checked', kind: 'gate' },
      { label: 'Release', detail: 'Controlled release to floor', kind: 'state' },
      { label: 'Split (optional)', detail: 'Order divided when needed', kind: 'system' },
      { label: 'In Production', detail: 'New intermediate stages', kind: 'state' },
      { label: 'Done', detail: 'Lifecycle complete', kind: 'state' },
    ],
    contributionDetails: [
      'Re-engineered the lifecycle stages and transition rules.',
      'Implemented the payment gate, release flow and order splitting.',
    ],
    contributionNote: AI_NOTE,
    outcome: [
      'The production lifecycle now has explicit stages and release rules that match the process.',
      'Orders can be split without leaving related records out of sync.',
    ],
    aiAssisted: true,
  },
  {
    id: 'planning-sync',
    number: '04',
    title: 'Production Planning Synchronization',
    category: 'Integration / Automation',
    summary: 'Automated daily production plan quantity sync from an external data engineering database.',
    businessContext:
      'Production planning quantities need to remain synchronized with an external data engineering database.',
    contribution: 'Automated daily production plan quantity synchronization.',
    technicalScope: ['Scheduled synchronization', 'External database integration', 'Quantity updates', 'Change audit logging'],
    technologies: ['Python', 'Odoo', 'PostgreSQL', 'Cron Jobs'],
    overview:
      'A scheduled job that reads production plan quantities from an external data engineering database and updates them in Odoo, keeping a log of every change.',
    problem:
      'When planning quantities live in two systems, manual updates drift and nobody can easily tell what changed and when.',
    objectives: [
      'Keep Odoo production plan quantities in sync automatically.',
      'Run on a predictable daily schedule.',
      'Record every quantity change for traceability.',
    ],
    approach: [
      'Implemented a scheduled action (cron job) in Odoo.',
      'Read source quantities from the external PostgreSQL database.',
      'Compared and updated only the records whose quantity changed.',
      'Wrote each change to an audit log model with before and after values.',
    ],
    workflow: [
      { label: 'Daily Cron', detail: 'Scheduled action triggers', kind: 'system' },
      { label: 'External DB', detail: 'Read plan quantities', kind: 'system' },
      { label: 'Compare', detail: 'Detect changed quantities', kind: 'gate' },
      { label: 'Update Odoo', detail: 'Write new quantities', kind: 'state' },
      { label: 'Audit Log', detail: 'Before / after recorded', kind: 'log' },
    ],
    contributionDetails: ['Built the scheduled synchronization and the change audit log.'],
    contributionNote: AI_NOTE,
    outcome: [
      'Production plan quantities are updated daily without manual entry.',
      'Every change can be traced through the audit log.',
    ],
    aiAssisted: true,
  },
  {
    id: 'finance-controls',
    number: '05',
    title: 'Finance & Invoice Controls',
    category: 'Accounting / Security',
    summary: 'Finance checklist controls, billing-only invoice access, payment status and audit logging.',
    businessContext:
      'Financial processes require better access control, checklist validation, payment tracking, and auditability.',
    contribution: 'Implemented finance checklist controls and invoice-related improvements.',
    technicalScope: [
      'Billing-only invoice access',
      'Finance checklist controls',
      'Payment status improvements',
      'Audit logging',
      'Completion tracking',
      'Payment return and notes',
    ],
    technologies: ['Odoo', 'Python', 'PostgreSQL', 'Access Control'],
    overview:
      'A group of improvements around invoices and payments: who can access invoices, which checks finance must complete, how payment status is shown, and how changes are logged.',
    problem:
      'Finance teams need accurate payment status, clear checklists, and confidence that only the right people can see or change invoices, with a record of what happened.',
    objectives: [
      'Restrict invoice access for billing-only users.',
      'Add checklist controls to finance steps.',
      'Improve payment status accuracy and completion tracking.',
      'Support payment returns and notes.',
      'Log relevant changes for audit.',
    ],
    approach: [
      'Defined user groups, access rights and record rules for billing-only access.',
      'Added checklist fields and validation on finance records.',
      'Reworked payment status computation and completion tracking.',
      'Added audit logging for finance-relevant changes.',
    ],
    workflow: [
      { label: 'Invoice', detail: 'Billing-only access applies', kind: 'state' },
      { label: 'Finance Checklist', detail: 'Required checks completed', kind: 'gate' },
      { label: 'Payment Status', detail: 'Accurate paid / partial state', kind: 'state' },
      { label: 'Return / Notes', detail: 'Exceptions recorded', kind: 'state' },
      { label: 'Audit Log', detail: 'Changes traceable', kind: 'log' },
    ],
    contributionDetails: [
      'Implemented the finance checklist controls and audit logging (AI-assisted).',
      'Implemented billing-only invoice access (AI-assisted).',
      'Improved payment status accuracy, completion tracking, payment returns and notes.',
    ],
    contributionNote: AI_NOTE,
    outcome: [
      'Finance steps follow an explicit checklist, and access to invoices follows defined roles.',
      'Payment-related changes leave an audit trail.',
    ],
    aiAssisted: true,
  },
  {
    id: 'master-data-quality',
    number: '06',
    title: 'Master Data & Quality Systems',
    category: 'Master Data / Quality',
    summary: 'Product variant management, import wizards, postal-code hierarchy and Optical Density calibration.',
    businessContext: 'Master data and quality processes require structured management and specialized tools.',
    contribution: 'Developed and customized several master data and quality-related features.',
    technicalScope: ['Product variant management', 'Import wizards', 'Postal-code hierarchy', 'Optical Density calibration'],
    technologies: ['Odoo', 'Python', 'XML', 'PostgreSQL'],
    overview:
      'Tools that keep foundational data clean (products, variants, addresses) and support print quality work through Optical Density calibration.',
    problem:
      'Every module depends on correct master data. Large product catalogues and address data are hard to maintain by hand, and print quality needs its own specialized records.',
    objectives: [
      'Make product variants easier to manage.',
      'Provide import wizards for bulk data.',
      'Structure addresses with a postal-code hierarchy.',
      'Support Optical Density calibration records.',
    ],
    approach: [
      'Built wizards (transient models) for guided data import.',
      'Modelled a hierarchical postal-code structure for addresses.',
      'Customized product variant management views and logic.',
      'Created models and views for Optical Density calibration.',
    ],
    workflow: [
      { label: 'Import Wizard', detail: 'Bulk data uploaded', kind: 'system' },
      { label: 'Validation', detail: 'Rows checked', kind: 'gate' },
      { label: 'Variants / Addresses', detail: 'Structured master data', kind: 'state' },
      { label: 'Used by Sales & MRP', detail: 'Consistent references', kind: 'state' },
      { label: 'OD Calibration', detail: 'Quality records kept', kind: 'log' },
    ],
    contributionDetails: [
      'Built product variant management, the postal-code hierarchy and import wizards.',
      'Built Optical Density calibration features.',
    ],
    contributionNote: ROLE_NOTE,
    outcome: [
      'Master data can be maintained in bulk through guided imports.',
      'Addresses and variants follow a consistent structure that other modules rely on.',
    ],
    aiAssisted: false,
  },
]
