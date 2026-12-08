import './ClosingSurprise.css'

export function ClosingSurprise() {
  return (
    <div className="closing-surprise" aria-hidden>
      <svg viewBox="0 0 180 36" className="closing-surprise__stars">
        <circle cx="18" cy="20" r="1.1" fill="currentColor" />
        <circle cx="48" cy="10" r="1.6" fill="currentColor" />
        <circle cx="90" cy="18" r="1.2" fill="currentColor" />
        <circle cx="128" cy="8" r="1.5" fill="currentColor" />
        <circle cx="162" cy="22" r="1.1" fill="currentColor" />
        <path
          d="M18 20 L48 10 L90 18 L128 8 L162 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.4"
          opacity="0.55"
        />
      </svg>
    </div>
  )
}