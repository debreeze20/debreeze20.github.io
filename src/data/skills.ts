import type { SkillCategory } from '../types/content'

/** Categories only. No proficiency percentages: every entry is backed by the resume. */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'erp',
    label: 'ERP',
    code: 'ERP',
    description: 'The core of my daily work: developing on and around Odoo.',
    skills: ['Odoo', 'Odoo ORM', 'Custom Modules', 'MRP', 'Sales', 'Inventory', 'Accounting'],
  },
  {
    id: 'programming',
    label: 'Programming',
    code: 'LANG',
    description: 'Python for Odoo business logic, XML for views and data, JavaScript for UI enhancements and REST APIs.',
    skills: ['Python', 'JavaScript', 'XML'],
  },
  {
    id: 'database',
    label: 'Database',
    code: 'DB',
    description: 'The database behind Odoo, including synchronization with external data sources.',
    skills: ['PostgreSQL'],
  },
  {
    id: 'backend',
    label: 'Backend & Integration',
    code: 'API',
    description: 'Connecting Odoo to the outside world and to scheduled work.',
    skills: ['API Controllers', 'REST API Integration', 'Cron Jobs', 'Database Synchronization'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Reporting',
    code: 'UI',
    description: 'What users actually see: views, reports and interface customization.',
    skills: ['XML Views', 'QWeb', 'Kanban Views', 'Form Views', 'Search Views', 'UI Customization'],
  },
  {
    id: 'security',
    label: 'Security',
    code: 'SEC',
    description: 'Making sure the right people see and change the right records.',
    skills: ['Access Rights', 'Record Rules', 'User Groups', 'Access Control'],
  },
  {
    id: 'practices',
    label: 'Engineering Practices',
    code: 'OPS',
    description: 'Keeping systems healthy over time.',
    skills: ['Debugging', 'Bug Fixing', 'Migration', 'Refactoring', 'Dependency Management', 'Audit Logging'],
  },
]
