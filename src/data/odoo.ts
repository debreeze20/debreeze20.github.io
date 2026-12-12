import type { ErpModule } from '../types/content'

export const ODOO_EXPERTISE = [
  {
    id: 'framework',
    label: 'Framework',
    items: [
      'Odoo 13',
      'Odoo 16',
      'Odoo 17',
      'Odoo ORM',
      'Models and Fields',
      'Custom Addon Development',
      'XML Views',
      'QWeb Reports',
      'Wizards',
      'Scheduled Actions',
      'Cron Jobs',
    ],
  },
  {
    id: 'modules',
    label: 'Business Modules',
    items: ['Sales', 'Inventory / Warehouse', 'Manufacturing / MRP', 'Accounting / Invoice', 'Payment'],
  },
  {
    id: 'capabilities',
    label: 'Engineering Capabilities',
    items: [
      'Workflow Automation',
      'Business Logic Development',
      'API Controllers',
      'External API Integration',
      'Custom UI Enhancements',
      'Access Rights',
      'Record Rules',
      'User Groups',
      'Database Operations',
      'Debugging and Migration',
    ],
  },
] as const

/**
 * Illustrative ERP architecture. Not every business follows this exact chain:
 * make-to-stock, make-to-order and service flows connect the modules differently.
 */
export const ERP_MODULES: ErpModule[] = [
  {
    id: 'sales',
    label: 'Sales',
    code: 'SAL',
    kind: 'core',
    role: 'Captures demand: quotations, sales orders, pricing, product variants and customer addresses.',
    inPractice:
      'Customized Sales Orders and Quotations with variant search, address handling, and Delivery Order / Invoice integration.',
    connectsTo: ['inventory', 'approval', 'master'],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    code: 'INV',
    kind: 'core',
    role: 'Reserves and moves stock, and creates delivery orders once goods are ready to leave the warehouse.',
    inPractice: 'Connected sales flows to Delivery Orders so fulfilment follows what was sold.',
    connectsTo: ['manufacturing', 'accounting'],
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    code: 'MRP',
    kind: 'core',
    role: 'Turns demand into production: production orders, work stages and release conditions.',
    inPractice:
      'Built production, design and proofing order workflows with production gates, order consolidation and flexographic print scheduling.',
    connectsTo: ['inventory', 'planning', 'quality', 'approval'],
  },
  {
    id: 'accounting',
    label: 'Accounting',
    code: 'ACC',
    kind: 'core',
    role: 'Issues invoices and keeps the financial record of what was delivered and billed.',
    inPractice: 'Added finance checklist controls, billing-only invoice access and audit logging.',
    connectsTo: ['payment', 'reporting'],
  },
  {
    id: 'payment',
    label: 'Payment',
    code: 'PAY',
    kind: 'core',
    role: 'Records and reconciles customer payments against invoices.',
    inPractice:
      'Improved payment status accuracy, completion tracking, payment returns and notes. Payment checks also act as a gate before production.',
    connectsTo: ['manufacturing', 'reporting'],
  },
  {
    id: 'approval',
    label: 'Approval Workflows',
    code: 'APV',
    kind: 'support',
    role: 'Controls who can move a record to the next state, and under which conditions.',
    inPractice: 'Customer design and proofing approval with payment and approval checks before production.',
    connectsTo: ['sales', 'manufacturing'],
  },
  {
    id: 'planning',
    label: 'Production Planning',
    code: 'PLN',
    kind: 'support',
    role: 'Decides what is produced, how much and when.',
    inPractice: 'Automated daily production plan quantity sync from an external data engineering database, with a change audit log.',
    connectsTo: ['manufacturing'],
  },
  {
    id: 'quality',
    label: 'Quality Control',
    code: 'QC',
    kind: 'support',
    role: 'Checks that production meets specification.',
    inPractice: 'Built Optical Density calibration tooling for print quality.',
    connectsTo: ['manufacturing'],
  },
  {
    id: 'master',
    label: 'Master Data',
    code: 'MDM',
    kind: 'support',
    role: 'Products, variants, partners and addresses that every other module depends on.',
    inPractice: 'Built product variant management, a postal-code hierarchy and import wizards.',
    connectsTo: ['sales', 'inventory'],
  },
  {
    id: 'reporting',
    label: 'Reporting',
    code: 'RPT',
    kind: 'support',
    role: 'Turns operational records into documents and views people can act on.',
    inPractice: 'Developed QWeb reports and custom UI views.',
    connectsTo: ['accounting', 'payment'],
  },
]
