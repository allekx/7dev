import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './BookNavigation.css'

const FORWARD_HINT_DELAY_MS = 2000
const IDLE_BEFORE_PULSE_MS = 5000
/** ~3 piscadas (1,35s cada) e pausa até o próximo ciclo de 5s */
const IDLE_PULSE_BURST_MS = 4050

interface BookNavigationProps {
  pageIndex: number
  totalPages: number
  canGoBack: boolean
  canGoForward: boolean
  canPrevChapter: boolean
  canNextChapter: boolean
  showForwardTapHint?: boolean
  onBack: () => void
  onForward: () => void
  onPrevChapter: () => void
  onNextChapter: () => void
}

export function BookNavigation({
  pageIndex,
  totalPages,
  canGoBack,
  canGoForward,
  canPrevChapter,
  canNextChapter,
  showForwardTapHint = false,
  onBack,
  onForward,
  onPrevChapter,
  onNextChapter,
}: BookNavigationProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [hintReady, setHintReady] = useState(false)
  const [hintDismissed, setHintDismissed] = useState(false)
  const [idleForwardPulse, setIdleForwardPulse] = useState(false)
  const progress = ((pageIndex + 1) / totalPages) * 100

  useEffect(() => {
    if (!showForwardTapHint) {
      setHintReady(false)
      setHintDismissed(false)
      return
    }
    setHintDismissed(false)
    setHintReady(false)
    const timer = window.setTimeout(() => setHintReady(true), FORWARD_HINT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [showForwardTapHint, pageIndex])

  useEffect(() => {
    if (!canGoForward || reducedMotion) {
      setIdleForwardPulse(false)
      return
    }

    let waitId = 0
    let burstEndId = 0
    let cancelled = false

    const scheduleCycle = () => {
      if (cancelled) return
      setIdleForwardPulse(false)
      waitId = window.setTimeout(() => {
        if (cancelled) return
        setIdleForwardPulse(true)
        burstEndId = window.setTimeout(() => {
          if (cancelled) return
          setIdleForwardPulse(false)
          scheduleCycle()
        }, IDLE_PULSE_BURST_MS)
      }, IDLE_BEFORE_PULSE_MS)
    }

    scheduleCycle()

    return () => {
      cancelled = true
      window.clearTimeout(waitId)
      window.clearTimeout(burstEndId)
      setIdleForwardPulse(false)
    }
  }, [pageIndex, canGoForward, reducedMotion])

  const handleForward = () => {
    setHintDismissed(true)
    onForward()
  }

  const showHint = showForwardTapHint && hintReady && !hintDismissed && canGoForward
  const forwardPulseClass = showHint
    ? 'book-nav__arrow--hint-pulse'
    : idleForwardPulse
      ? 'book-nav__arrow--idle-pulse'
      : ''

  return (
    <footer className="book-nav">
      <div className="book-nav__turn book-nav__turn--start">
        <button
          type="button"
          className="book-nav__skip"
          onClick={onPrevChapter}
          disabled={!canPrevChapter}
          aria-label="Capítulo anterior"
        >
          ‹‹
        </button>
        <button
          type="button"
          className="book-nav__arrow"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Página anterior"
        >
          <span aria-hidden>‹</span>
        </button>
      </div>

      <div
        className="book-nav__center"
        role="progressbar"
        aria-valuenow={pageIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalPages}
        aria-label={`Página ${pageIndex + 1} de ${totalPages}`}
      >
        <div className="book-nav__track">
          <span className="book-nav__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="book-nav__page" aria-hidden>
          {pageIndex + 1}
          <span className="book-nav__page-sep">/</span>
          {totalPages}
        </span>
      </div>

      <div className="book-nav__turn book-nav__turn--end">
        <div className="book-nav__forward-wrap">
          {showHint ? (
            <span
              className={`book-nav__forward-hint${reducedMotion ? ' book-nav__forward-hint--still' : ''}`}
              aria-hidden
            >
              👆
            </span>
          ) : null}
          <button
            type="button"
            className={[
              'book-nav__arrow',
              'book-nav__arrow--forward',
              forwardPulseClass,
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={handleForward}
            disabled={!canGoForward}
            aria-label="Próxima página"
          >
            <span aria-hidden>›</span>
          </button>
        </div>
        <button
          type="button"
          className="book-nav__skip"
          onClick={onNextChapter}
          disabled={!canNextChapter}
          aria-label="Próximo capítulo"
        >
          ››
        </button>
      </div>
    </footer>
  )
}