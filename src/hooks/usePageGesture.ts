import { useEffect, type RefObject } from 'react'

const PAGE_THRESHOLD = 56
const PHOTO_THRESHOLD = 84
const EDGE_RESISTANCE = 0.42

const BLOCK_SELECTOR = 'button, a, video, audio, input, textarea, select, [data-no-swipe]'

function isBlockedTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest(BLOCK_SELECTOR))
}

function startedOnPhoto(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest('img, figure, .photo-gallery'))
}

interface UsePageGestureOptions {
  onNext: () => void
  onPrev: () => void
  canNext: boolean
  canPrev: boolean
  enabled?: boolean
  onDrag: (dx: number, active: boolean) => void
}

export function usePageGesture(
  ref: RefObject<HTMLElement | null>,
  {
    onNext,
    onPrev,
    canNext,
    canPrev,
    enabled = true,
    onDrag,
  }: UsePageGestureOptions,
) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    let pointerId: number | null = null
    let startX = 0
    let startY = 0
    let dx = 0
    let tracking = false
    let horizontal = false
    let onPhoto = false
    let width = 1

    const rubber = (value: number) => {
      const towardNext = value < 0
      if ((towardNext && !canNext) || (!towardNext && !canPrev)) {
        return value * EDGE_RESISTANCE
      }
      return value
    }

    const endGesture = (commit: boolean) => {
      const threshold = onPhoto ? PHOTO_THRESHOLD : PAGE_THRESHOLD
      if (commit && horizontal && Math.abs(dx) >= threshold) {
        if (dx < 0 && canNext) onNext()
        else if (dx > 0 && canPrev) onPrev()
      }
      pointerId = null
      tracking = false
      horizontal = false
      dx = 0
      onDrag(0, false)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (isBlockedTarget(event.target)) return
      pointerId = event.pointerId
      startX = event.clientX
      startY = event.clientY
      dx = 0
      tracking = true
      horizontal = false
      onPhoto = startedOnPhoto(event.target)
      width = el.getBoundingClientRect().width || 1
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!tracking || event.pointerId !== pointerId) return
      const moveX = event.clientX - startX
      const moveY = event.clientY - startY

      if (!horizontal) {
        if (Math.abs(moveX) < 10 && Math.abs(moveY) < 10) return
        if (Math.abs(moveY) > Math.abs(moveX) * 0.85) {
          tracking = false
          onDrag(0, false)
          return
        }
        horizontal = true
        try {
          el.setPointerCapture(event.pointerId)
        } catch {
          /* ignore */
        }
      }

      dx = rubber(moveX)
      const max = width * 0.55
      const clamped = Math.max(-max, Math.min(max, dx))
      onDrag(clamped, true)
    }

    const onPointerUp = (event: PointerEvent) => {
      if (!tracking || event.pointerId !== pointerId) return
      endGesture(true)
    }

    const onPointerCancel = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return
      endGesture(false)
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerCancel)

    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', onPointerCancel)
    }
  }, [ref, onNext, onPrev, canNext, canPrev, enabled, onDrag])
}