import type { OpenSourceProject } from '../types/content'

/**
 * Public repositories on github.com/debreeze20. Descriptions are based on what
 * the code in each repository actually contains.
 */
export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    id: 'odoo-retail-module',
    title: 'Odoo 16 Retail Store Module',
    category: 'Odoo addon',
    year: '2024',
    summary: 'A custom Odoo 16 addon modelling a small store: products, customers and members, sales, purchasing, suppliers and staff.',
    highlights: [
      'Custom models for products and categories, customers, members, suppliers and staff departments',
      'Sales and purchasing with Draft → Confirm → Done / Cancel workflow states',
      'Computed totals, automatic reference sequences and a QR code generated from each sales reference',
      'Form, tree and menu views in XML, plus access rights',
    ],
    stack: ['Odoo 16', 'Python', 'XML', 'PostgreSQL'],
    repo: 'https://github.com/debreeze20/odoo-shofidoodex',
  },
  {
    id: 'odoo-event-management',
    title: 'Event Management for Odoo 16',
    category: 'Odoo addon',
    year: '2024',
    summary: 'An Odoo 16 module for running events: venues, staff roles, customers and ticket sales, with printable reports.',
    highlights: [
      'Event lifecycle states: Draft, On Progress, End Progress, Cancel',
      'Validation that blocks events scheduled in the past, and reference sequences',
      'Sales staff, accounting staff and office roles as separate views',
      'QWeb PDF sales ticket report, plus Excel export support (report_xlsx)',
    ],
    stack: ['Odoo 16', 'Python', 'XML', 'QWeb'],
    repo: 'https://github.com/debreeze20/EventManagement-Odoo',
  },
  {
    id: 'odoo-hr-employee',
    title: 'Odoo HR Employee Extension',
    category: 'Odoo addon',
    year: '2024',
    summary: 'Extends the standard Odoo Employee model with fields used by Indonesian HR teams.',
    highlights: [
      'Inherits hr.employee instead of replacing it',
      'Adds BPJS Kesehatan / Ketenagakerjaan numbers, blood type, rhesus and medical notes',
      'Custom employee views and a responsive web client',
    ],
    stack: ['Odoo', 'Python', 'XML'],
    repo: 'https://github.com/debreeze20/odoo_custom-hr_employee',
  },
  {
    id: 'pos-mobile',
    title: 'Point of Sale Mobile App',
    category: 'Mobile + REST API',
    year: '2025',
    summary: 'A cross-platform point-of-sale app with its own REST backend for products, transactions and sales reports.',
    highlights: [
      'Mobile front end built with Expo (React Native) and TypeScript',
      'Express.js backend with MySQL and bcrypt-hashed login',
      'Endpoints for products, categories, units, transactions, settings and sales reports',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Express.js', 'MySQL'],
    repo: 'https://github.com/debreeze20/aplikasipos',
  },
  {
    id: 'car-rental',
    title: 'Car Rental Web App',
    category: 'Web application',
    year: '2023',
    summary: 'A Laravel web application for managing car rentals from booking to return.',
    highlights: [
      'User registration and login',
      'Car management and availability check when booking by date',
      'Returns recorded by licence plate, with the rental fee calculated',
    ],
    stack: ['Laravel', 'PHP', 'MySQL'],
    repo: 'https://github.com/debreeze20/rental-app',
  },
  {
    id: 'notes-api',
    title: 'Notes REST API',
    category: 'Backend',
    year: '2022',
    summary: 'A RESTful notes API built in early 2022 while learning backend development with Node.js.',
    highlights: ['Create, read, update and delete notes through REST endpoints', 'Built with Hapi.js and Node.js'],
    stack: ['JavaScript', 'Node.js', 'Hapi.js'],
    repo: 'https://github.com/debreeze20/notes-app-back-end',
  },
]
