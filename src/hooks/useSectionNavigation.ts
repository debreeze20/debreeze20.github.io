import { useCallback, useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../data/sections'
import type { SectionId } from '../types/content'

const indexFromHash = (): number => {
  const id = window.location.hash.replace('#', '')
  const i = SECTIONS.findIndex((s) => s.id === id)
  return i >= 0 ? i : 0
}

export interface SectionNavigation {
  index: number
  direction: 1 | -1
  goTo: (target: number | SectionId) => void
  next: () => void
  prev: () => void
  total: number
}

/**
 * Controlled horizontal navigation: one active section index, kept in sync with
 * the URL hash (Browser History API) so back / forward and deep links work.
 */
export function useSectionNavigation(locked: boolean): SectionNavigation {
  const [index, setIndex] = useState(indexFromHash)
  const [direction, setDirection] = useState<1 | -1>(1)
  const indexRef = useRef(index)
  const lockedRef = useRef(locked)
  lockedRef.current = locked

  const goTo = useCallback((target: number | SectionId) => {
    const i = typeof target === 'number' ? target : SECTIONS.findIndex((s) => s.id === target)
    if (i < 0 || i >= SECTIONS.length || i === indexRef.current) return
    setDirection(i > indexRef.current ? 1 : -1)
    indexRef.current = i
    setIndex(i)
    const hash = `#${SECTIONS[i]!.id}`
    if (window.location.hash !== hash) window.history.pushState({ section: i }, '', hash)
  }, [])

  const next = useCallback(() => goTo(Math.min(indexRef.current + 1, SECTIONS.length - 1)), [goTo])
  const prev = useCallback(() => goTo(Math.max(indexRef.current - 1, 0)), [goTo])

  // Back / forward buttons.
  useEffect(() => {
    if (!window.location.hash) window.history.replaceState({ section: 0 }, '', `#${SECTIONS[indexRef.current]!.id}`)
    const onPop = () => {
      const i = indexFromHash()
      setDirection(i > indexRef.current ? 1 : -1)
      indexRef.current = i
      setIndex(i)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Keyboard: Arrow Left / Right, Home / End, PageUp / PageDown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lockedRef.current || e.altKey || e.ctrlKey || e.metaKey) return
      const t = e.target instanceof HTMLElement ? e.target : null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (t?.closest('[role="tablist"], [data-own-arrows]')) return
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          prev()
          break
        case 'Home':
          if (t?.closest('[data-section-body]')) return
          goTo(0)
          break
        case 'End':
          if (t?.closest('[data-section-body]')) return
          goTo(SECTIONS.length - 1)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goTo, next, prev])

  return { index, direction, goTo, next, prev, total: SECTIONS.length }
}
