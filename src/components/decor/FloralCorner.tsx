type Corner = 'tl' | 'tr' | 'bl' | 'br'

interface FloralCornerProps {
  corner: Corner
  className?: string
}

/** Detalhe floral discreto — cantos da página */
export function FloralCorner({ corner, className = '' }: FloralCornerProps) {
  return (
    <svg
      className={`floral-corner floral-corner--${corner} ${className}`}
      viewBox="0 0 48 48"
      aria-hidden
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        d="M8 40c6-8 12-14 20-16M12 36c4 2 8 2 12 0M36 12c-6 8-12 14-20 16"
      />
      <circle cx="28" cy="20" r="2.5" fill="currentColor" opacity="0.35" />
      <circle cx="22" cy="26" r="1.8" fill="currentColor" opacity="0.25" />
    </svg>
  )
}