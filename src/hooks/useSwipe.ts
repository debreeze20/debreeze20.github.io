import { useEffect, type RefObject } from 'react'

interface SwipeOptions {
  onNext: () => void
  onPrev: () => void
  locked: boolean
}

const SWIPE_DISTANCE = 60
const WHEEL_THRESHOLD = 40
const WHEEL_COOLDOWN = 1250

/** Finds the nearest vertically scrollable ancestor that can still scroll in the given direction. */
function canScroll(el: Element | null, deltaY: number, stop: Element): boolean {
  let node: Element | null = el
  while (node && node !== stop) {
    const style = window.getComputedStyle(node)
    if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true
      if (deltaY < 0 && node.scrollTop > 0) return true
    }
    node = node.parentElement
  }
  return false
}

/**
 * Touch swipe (mobile / tablet) and mouse-wheel / trackpad gestures mapped to
 * section navigation. Vertical scrolling inside a section is respected first.
 */
export function useSwipe(ref: RefObject<HTMLElement | null>, { onNext, onPrev, locked }: SwipeOptions) {
  useEffect(() => {
    const el = ref.current
    if (!el || locked) return

    let startX = 0
    let startY = 0
    let tracking = false
    let lastWheel = 0
    let wheelAccum = 0

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      const target = e.target as HTMLElement
      if (target.closest('[data-no-swipe]')) return
      tracking = true
      startX = e.touches[0]!.clientX
      startY = e.touches[0]!.clientY
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return
      tracking = false
      const t = e.changedTouches[0]
      if (!t) return
      const dx = t.clientX - startX
      const dy = t.clientY - startY
      if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) onNext()
        else onPrev()
      }
    }
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      const delta = horizontal ? e.deltaX : e.deltaY
      if (!horizontal && canScroll(e.target as Element, e.deltaY, el)) return
      const now = performance.now()
      if (now - lastWheel < WHEEL_COOLDOWN) {
        wheelAccum = 0
        return
      }
      wheelAccum += delta
      if (Math.abs(wheelAccum) < WHEEL_THRESHOLD) return
      lastWheel = now
      if (wheelAccum > 0) onNext()
      else onPrev()
      wheelAccum = 0
    }

    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('wheel', onWheel)
    }
  }, [ref, onNext, onPrev, locked])
}
