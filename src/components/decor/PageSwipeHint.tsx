import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PageSwipeHint.css'

const HINT_DELAY_MS = 3000

export function PageSwipeHint() {
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), HINT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      className={`page-swipe-hint${reducedMotion ? ' page-swipe-hint--still' : ''}`}
      role="presentation"
      aria-hidden
    >
      <span className="page-swipe-hint__finger">👆</span>
      <span className="sr-only">Arraste para o lado para virar a página</span>
    </div>
  )
}