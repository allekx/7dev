import { useMemo } from 'react'
import {
  buildRingDots,
  defaultPixelRingsLayout,
  defaultPixelRingsTheme,
  ringsAnimationDelayMs,
  sortRingDots,
  type PixelRingsTheme,
  type RingDotSpec,
  type RingDotTone,
} from '../../data/pixel-rings-data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PixelRings.css'

export interface PixelRingsProps {
  spacing?: number
  dotRadius?: number
  rotationDeg?: number
  theme?: Partial<PixelRingsTheme>
  className?: string
}

function resolveColor(theme: PixelRingsTheme, tone: RingDotTone): string {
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
      className={`pixel-rings__bead${instant ? ' pixel-rings__bead--instant' : ''}`}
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

export function PixelRings({
  spacing = defaultPixelRingsLayout.spacing,
  dotRadius = defaultPixelRingsLayout.dotRadius,
  rotationDeg = defaultPixelRingsLayout.rotationDeg,
  theme: themeOverrides,
  className,
}: PixelRingsProps) {
  const reducedMotion = usePrefersReducedMotion()
  const theme = useMemo(
    () => ({ ...defaultPixelRingsTheme, ...themeOverrides }),
    [themeOverrides],
  )

  const { gridCols, gridRows, pivotGx, pivotGy } = defaultPixelRingsLayout
  const width = gridCols * spacing + spacing
  const height = gridRows * spacing + spacing

  const sortedDots = useMemo(() => sortRingDots(buildRingDots()), [])

  const dotDelays = useMemo(() => {
    const counters: Record<RingDotSpec['layer'], number> = {
      vine: 0,
      ringBack: 0,
      ringFront: 0,
      crystal: 0,
      accent: 0,
      sparkle: 0,
    }
    return sortedDots.map((dot) => {
      const indexInLayer = counters[dot.layer]
      counters[dot.layer] += 1
      return ringsAnimationDelayMs(dot, indexInLayer)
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
      className={['pixel-rings', 'pixel-bead-art', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg
        className="pixel-rings__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Alianças em bordado digital"
      >
        <g
          transform={`rotate(${rotationDeg} ${pivotGx * spacing} ${pivotGy * spacing})`}
        >
          {gridPoints.map(({ gx, gy }) => (
            <circle
              key={`g-${gx}-${gy}`}
              className="pixel-rings__grid-dot"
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