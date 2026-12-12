export type SectionId = 'home' | 'odoo' | 'projects' | 'experience' | 'arsenal' | 'beyond' | 'contact'

export interface SectionMeta {
  id: SectionId
  number: string
  label: string
  shortLabel: string
  coordinate: string
}

export interface SocialLink {
  label: 'LinkedIn' | 'GitHub' | 'Email'
  href: string
  display: string
}

export interface ProjectCaseStudy {
  id: string
  number: string
  title: string
  category: string
  summary: string
  businessContext: string
  contribution: string
  technicalScope: string[]
  technologies: string[]
  overview: string
  problem: string
  objectives: string[]
  approach: string[]
  workflow: WorkflowStep[]
  contributionDetails: string[]
  contributionNote: string
  outcome: string[]
  aiAssisted: boolean
}

export interface WorkflowStep {
  label: string
  detail: string
  kind?: 'state' | 'gate' | 'system' | 'log'
}

export interface ExperienceGroup {
  title: string
  items: string[]
}

export interface Experience {
  id: string
  company: string
  role: string
  employment?: string
  period: string
  periodShort: string
  location?: string
  summary: string
  groups: ExperienceGroup[]
}

export interface SkillCategory {
  id: string
  label: string
  code: string
  description: string
  skills: string[]
}

export interface Interest {
  id: string
  title: string
  code: string
  summary: string
  reflection: string
  color: string
  orbit: number
  angle: number
  size: number
}

export interface ErpModule {
  id: string
  label: string
  code: string
  kind: 'core' | 'support'
  role: string
  inPractice: string
  connectsTo: string[]
}

export interface OpenSourceProject {
  id: string
  title: string
  category: string
  year: string
  summary: string
  highlights: string[]
  stack: string[]
  repo: string
}
