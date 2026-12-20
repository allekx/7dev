import { useMemo } from 'react'
import {
  buildCoupleDots,
  coupleAnimationDelayMs,
  defaultPixelCoupleLayout,
  defaultPixelCoupleTheme,
  sortCoupleDots,
  type CoupleDotSpec,
  type CoupleDotTone,
  type PixelCoupleTheme,
} from '../../data/pixel-couple-data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PixelCouple.css'

export interface PixelCoupleProps {
  spacing?: number
  dotRadius?: number
  rotationDeg?: number
  theme?: Partial<PixelCoupleTheme>
  className?: string
}

function resolveColor(theme: PixelCoupleTheme, tone: CoupleDotTone): string {
  return theme[tone]
}

function BeadDot({
  cx,
  cy,
  r,
  fill,
  highlight,
  delayMs,
  instant,
}: {
  cx: number
  cy: number
  r: number
  fill: string
  highlight: string
  delayMs: number
  instant: boolean
}) {
  return (
    <g
      className={`pixel-couple__bead${instant ? ' pixel-couple__bead--instant' : ''}`}
      style={instant ? undefined : { animationDelay: `${delayMs}ms` }}
    >
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <circle
        cx={cx - r * 0.28}
        cy={cy - r * 0.32}
        r={r * 0.28}
        fill={highlight}
      />
    </g>
  )
}

export function PixelCouple({
  spacing = defaultPixelCoupleLayout.spacing,
  dotRadius = defaultPixelCoupleLayout.dotRadius,
  rotationDeg = defaultPixelCoupleLayout.rotationDeg,
  theme: themeOverrides,
  className,
}: PixelCoupleProps) {
  const reducedMotion = usePrefersReducedMotion()
  const theme = useMemo(
    () => ({ ...defaultPixelCoupleTheme, ...themeOverrides }),
    [themeOverrides],
  )

  const { gridCols, gridRows, pivotGx, pivotGy } = defaultPixelCoupleLayout
  const width = gridCols * spacing + spacing
  const height = gridRows * spacing + spacing

  const sortedDots = useMemo(() => sortCoupleDots(buildCoupleDots()), [])

  const dotDelays = useMemo(() => {
    const counters: Record<CoupleDotSpec['layer'], number> = {
      ground: 0,
      body: 0,
      head: 0,
      hands: 0,
      accent: 0,
    }
    return sortedDots.map((dot) => {
      const indexInLayer = counters[dot.layer]
      counters[dot.layer] += 1
      return coupleAnimationDelayMs(dot, indexInLayer)
    })
  }, [sortedDots])

  const gridPoints = useMemo(() => {
    const pts: { gx: number; gy: number }[] = []
    for (let gy = 2; gy < gridRows - 2; gy++) {
      for (let gx = 1; gx < gridCols - 1; gx++) {
        pts.push({ gx, gy })
      }
    }
    return pts
  }, [gridCols, gridRows])

  return (
    <figure
      className={['pixel-couple', 'pixel-bead-art', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg
        className="pixel-couple__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Casal de mãos dadas em bordado digital"
      >
        <g
          transform={`rotate(${rotationDeg} ${pivotGx * spacing} ${pivotGy * spacing})`}
        >
          {gridPoints.map(({ gx, gy }) => (
            <circle
              key={`g-${gx}-${gy}`}
              className="pixel-couple__grid-dot"
              cx={gx * spacing}
              cy={gy * spacing}
              r={dotRadius * 0.22}
              fill={theme.grid}
            />
          ))}
          {sortedDots.map((dot, index) => (
            <BeadDot
              key={`${dot.layer}-${dot.gx}-${dot.gy}-${index}`}
              cx={dot.gx * spacing}
              cy={dot.gy * spacing}
              r={dotRadius}
              fill={resolveColor(theme, dot.tone)}
              highlight={theme.highlight}
              delayMs={dotDelays[index]}
              instant={reducedMotion}
            />
          ))}
        </g>
      </svg>
    </figure>
  )
}