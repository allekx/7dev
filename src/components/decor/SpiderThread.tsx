import './SpiderThread.css'

/** Referência discreta ao primeiro beijo — linha, não estética de herói */
export function SpiderThread() {
  return (
    <svg
      className="spider-thread"
      viewBox="0 0 200 36"
      aria-hidden
    >
      <path
        d="M8 28 C 40 4, 80 32, 100 18 C 120 4, 160 30, 192 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <circle cx="8" cy="28" r="2.2" fill="currentColor" opacity="0.7" />
      <circle cx="192" cy="10" r="2.2" fill="currentColor" opacity="0.7" />
    </svg>
  )
}