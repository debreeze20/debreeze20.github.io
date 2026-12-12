import type { SectionMeta } from '../types/content'

export const SECTIONS: SectionMeta[] = [
  { id: 'home', number: '01', label: 'Home / Identity', shortLabel: 'Home', coordinate: 'RA 00h 00m · DEC +00°' },
  { id: 'odoo', number: '02', label: 'Odoo Engineering', shortLabel: 'Odoo', coordinate: 'RA 02h 14m · DEC +12°' },
  { id: 'projects', number: '03', label: 'Project Archive', shortLabel: 'Projects', coordinate: 'RA 05h 35m · DEC −05°' },
  { id: 'experience', number: '04', label: 'Professional Experience', shortLabel: 'Experience', coordinate: 'RA 09h 47m · DEC +21°' },
  { id: 'arsenal', number: '05', label: 'Technical Arsenal', shortLabel: 'Arsenal', coordinate: 'RA 13h 25m · DEC −11°' },
  { id: 'beyond', number: '06', label: 'Beyond Engineering', shortLabel: 'Beyond', coordinate: 'RA 18h 36m · DEC +38°' },
  { id: 'contact', number: '07', label: 'Transmission / Contact', shortLabel: 'Contact', coordinate: 'RA 23h 59m · DEC +90°' },
]
