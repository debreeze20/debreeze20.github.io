import { createContext, useContext } from 'react'
import type { SectionNavigation } from '../hooks/useSectionNavigation'

export interface AppContextValue extends SectionNavigation {
  /** Registers an open overlay; navigation is disabled while any overlay is open. */
  lock: () => () => void
  reducedMotion: boolean
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppContext.Provider>')
  return ctx
}
