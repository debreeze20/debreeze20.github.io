import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ERP_MODULES, ODOO_EXPERTISE } from '../data/odoo'
import { ErpDiagram } from '../components/odoo/ErpDiagram'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SlideFrame } from '../components/ui/SlideFrame'
import { Tabs } from '../components/ui/Tabs'
import { useApp } from '../context/NavigationContext'

type ExpertiseId = (typeof ODOO_EXPERTISE)[number]['id']

export function OdooSection() {
  const { reducedMotion } = useApp()
  const [tab, setTab] = useState<ExpertiseId>('framework')
  const [selected, setSelected] = useState('manufacturing')
  const group = ODOO_EXPERTISE.find((g) => g.id === tab)!
  const module = ERP_MODULES.find((m) => m.id === selected)!

  return (
    <SlideFrame>
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-4">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHeader
            id="odoo-title"
            number="02"
            eyebrow="Core discipline"
            title="Odoo Engineering"
            subtitle="Customizing ERP. Automating Operations. Connecting Business Processes."
          />
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
            Hands-on development across <span className="text-silver">Odoo 13, 16 and 17</span>: custom addons, business logic in
            Python, XML views and QWeb reports, scheduled jobs, API controllers and security rules, built around real manufacturing,
            sales, inventory and finance processes.
          </p>

          <div className="glass mt-5 rounded-2xl p-4 sm:p-5">
            <Tabs
              label="Odoo expertise"
              idPrefix="odoo-exp"
              items={ODOO_EXPERTISE.map((g) => ({ id: g.id, label: g.label }))}
              value={tab}
              onChange={setTab}
            />
            <div id="odoo-exp-panel" role="tabpanel" aria-labelledby={`odoo-exp-tab-${tab}`} className="mt-4 min-h-[5.5rem]">
              <AnimatePresence mode="wait">
                <motion.ul
                  key={tab}
                  className="flex flex-wrap gap-2"
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      <span className="h-1 w-1 rounded-full bg-cyan" />
                      {item}
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="glass relative rounded-2xl p-3 sm:p-4">
            <div className="flex items-center justify-between px-1 pb-2">
              <p className="label-mono">
                <span className="text-cyan">◉</span> ERP control map
              </p>
              <p className="label-mono hidden sm:block">Select a module</p>
            </div>
            <div className="hidden aspect-[560/500] max-h-[56vh] w-full sm:block lg:max-h-[64vh] lg:mx-auto" data-own-arrows>
              <ErpDiagram selected={selected} onSelect={setSelected} />
            </div>
            {/* Compact list for small screens */}
            <ul className="grid grid-cols-2 gap-2 sm:hidden">
              {ERP_MODULES.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(m.id)}
                    aria-pressed={selected === m.id}
                    className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                      selected === m.id ? 'border-cyan bg-cyan/10' : m.kind === 'core' ? 'border-holo/30' : 'border-nebula/25'
                    }`}
                  >
                    <span className="font-mono text-[9px] tracking-[0.12em] text-muted">{m.code}</span>
                    <span className="text-[13px] font-medium leading-tight text-silver">{m.label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 px-1 text-[11px] leading-relaxed text-muted/80">
              Illustrative architecture. Real implementations vary: make-to-stock, make-to-order and service flows connect these
              modules differently.
            </p>
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={module.id}
              aria-live="polite"
              className="glass rounded-2xl p-4 sm:p-5"
              initial={reducedMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-xs tracking-[0.16em] text-cyan">{module.code}</span>
                <h3 className="font-display text-lg font-semibold text-silver">{module.label}</h3>
                <span className="label-mono text-[10px]">{module.kind === 'core' ? 'Core module' : 'Supporting process'}</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="label-mono text-[10px]">Role in the ERP</p>
                  <p className="mt-1 text-sm leading-relaxed text-silver/90">{module.role}</p>
                </div>
                <div>
                  <p className="label-mono text-[10px] text-cyan/80">In my work</p>
                  <p className="mt-1 text-sm leading-relaxed text-silver/90">{module.inPractice}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SlideFrame>
  )
}
