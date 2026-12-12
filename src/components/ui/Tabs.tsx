import { useId, useRef, type KeyboardEvent } from 'react'

interface TabsProps<T extends string> {
  items: readonly { id: T; label: string }[]
  value: T
  onChange: (id: T) => void
  label: string
  idPrefix?: string
}

/** Accessible tab list. Arrow keys move between tabs (slide navigation ignores them here). */
export function Tabs<T extends string>({ items, value, onChange, label, idPrefix }: TabsProps<T>) {
  const autoId = useId()
  const prefix = idPrefix ?? autoId
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = items.findIndex((t) => t.id === value)
    let nextIndex = -1
    if (e.key === 'ArrowRight') nextIndex = (i + 1) % items.length
    if (e.key === 'ArrowLeft') nextIndex = (i - 1 + items.length) % items.length
    if (e.key === 'Home') nextIndex = 0
    if (e.key === 'End') nextIndex = items.length - 1
    if (nextIndex < 0) return
    e.preventDefault()
    onChange(items[nextIndex]!.id)
    refs.current[nextIndex]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-1.5">
      {items.map((t, i) => {
        const selected = t.id === value
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            type="button"
            id={`${prefix}-tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`${prefix}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition ${
              selected ? 'border-cyan bg-cyan/15 text-cyan' : 'border-holo/20 text-muted hover:border-holo/50 hover:text-silver'
            }`}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
