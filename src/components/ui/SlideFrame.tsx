import type { ReactNode } from 'react'

/**
 * Inner layout of a full-screen slide. Content is centred on large screens; on
 * small screens it may scroll vertically *inside* the slide so nothing is cut off.
 */
export function SlideFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div data-section-body className="section-scroll h-full w-full">
      <div
        className={`mx-auto flex min-h-full w-full max-w-7xl flex-col justify-center px-5 pb-32 pt-24 sm:px-8 lg:px-12 lg:pb-28 lg:pt-24 ${className}`}
      >
        {children}
      </div>
    </div>
  )
}
