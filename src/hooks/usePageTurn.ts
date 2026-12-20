import { useEffect, useRef, useState, type RefObject } from 'react'

const BLOCK_SELECTOR = 'video, button, a, input, textarea, .video-slot'
const MEDIA_SELECTOR = 'img, .photo-gallery__item, .photo-gallery__reserved'

const TAP_SLOP = 10
const PAGE_THRESHOLD_RATIO = 0.18
const MIN_THRESHOLD = 56
const MEDIA_THRESHOLD = 88

interface UsePageTurnOptions {
  onNext: () => void
  onPrev: () => void
  canNext: boolean
  canPrev: boolean
  enabled?: boolean
  /** Atualização do arraste — use transform direto no DOM (evita re-render por frame). */
  onDrag?: (offsetX: number) => void
}

export function usePageTurn(
  ref: RefObject<HTMLElement | null>,
  {
    onNext,
    onPrev,
    canNext,
    canPrev,
    enabled = true,
    onDrag,
  }: UsePageTurnOptions,
) {
  const [dragging, setDragging] = useState(false)

  const onNextRef = useRef(onNext)
  const onPrevRef = useRef(onPrev)
  const canNextRef = useRef(canNext)
  const canPrevRef = useRef(canPrev)
  const onDragRef = useRef(onDrag)

  onNextRef.current = onNext
  onPrevRef.current = onPrev
  canNextRef.current = canNext
  canPrevRef.current = canPrev
  onDragRef.current = onDrag

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    let startX = 0
    let startY = 0
    let tracking = false
    let fromMedia = false
    let axis: 'undecided' | 'x' | 'y' = 'undecided'
    let pointerId: number | null = null
    let rafId = 0
    let pendingX = 0

    const flushDrag = () => {
      rafId = 0
      onDragRef.current?.(pendingX)
    }

    const scheduleDrag = (x: number) => {
      pendingX = x
      if (!rafId) rafId = window.requestAnimationFrame(flushDrag)
    }

    const reset = () => {
      tracking = false
      axis = 'undecided'
      fromMedia = false
      pointerId = null
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      pendingX = 0
      onDragRef.current?.(0)
      setDragging(false)
      el.classList.remove('book-shell__viewport--lock')
    }

    const blocked = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest(BLOCK_SELECTOR))

    const onMedia = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest(MEDIA_SELECTOR))

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (blocked(event.target)) return

      startX = event.clientX
      startY = event.clientY
      tracking = true
      fromMedia = onMedia(event.target)
      axis = 'undecided'
      pointerId = event.pointerId
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!tracking || event.pointerId !== pointerId) return

      const dx = event.clientX - startX
      const dy = event.clientY - startY

      if (axis === 'undecided') {
        if (Math.hypot(dx, dy) < TAP_SLOP) return
        axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y'
        if (axis === 'y') {
          tracking = false
          return
        }
        el.classList.add('book-shell__viewport--lock')
        setDragging(true)
        try {
          el.setPointerCapture(event.pointerId)
        } catch {
          /* capture is optional */
        }
      }

      if (axis !== 'x') return
      event.preventDefault()

      let x = dx
      if (dx < 0 && !canNextRef.current) x = dx * 0.18
      if (dx > 0 && !canPrevRef.current) x = dx * 0.18

      scheduleDrag(x)
    }

    const onPointerUp = (event: PointerEvent) => {
      if (!tracking || event.pointerId !== pointerId) return

      const dx = event.clientX - startX
      const width = el.clientWidth || 320
      const base = Math.max(MIN_THRESHOLD, width * PAGE_THRESHOLD_RATIO)
      const threshold = fromMedia ? Math.max(MEDIA_THRESHOLD, base) : base

      const goingNext = dx < -threshold && canNextRef.current
      const goingPrev = dx > threshold && canPrevRef.current

      reset()

      if (goingNext) onNextRef.current()
      else if (goingPrev) onPrevRef.current()
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove, { passive: false })
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', reset)

    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', reset)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [enabled, ref])

  return { dragging }
}