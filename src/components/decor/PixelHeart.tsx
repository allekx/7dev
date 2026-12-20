import { useMemo } from 'react'
import {
  buildHeartDots,
  defaultPixelHeartLayout,
  defaultPixelHeartTheme,
  heartAnimationDelayMs,
  sortHeartDots,
  type HeartDotSpec,
  type HeartDotTone,
  type PixelHeartTheme,
} from '../../data/pixel-heart-data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PixelHeart.css'

export interface PixelHeartProps {
  spacing?: number
  dotRadius?: number
  rotationDeg?: number
  theme?: Partial<PixelHeartTheme>
  className?: string
  pulse?: boolean
}

function resolveColor(theme: PixelHeartTheme, tone: HeartDotTone): string {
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
      className={`pixel-heart__bead${instant ? ' pixel-heart__bead--instant' : ''}`}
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

export function PixelHeart({
  spacing = defaultPixelHeartLayout.spacing,
  dotRadius = defaultPixelHeartLayout.dotRadius,
  rotationDeg = defaultPixelHeartLayout.rotationDeg,
  theme: themeOverrides,
  className,
  pulse = false,
}: PixelHeartProps) {
  const reducedMotion = usePrefersReducedMotion()
  const theme = useMemo(
    () => ({ ...defaultPixelHeartTheme, ...themeOverrides }),
    [themeOverrides],
  )

  const { gridCols, gridRows, pivotGx, pivotGy } = defaultPixelHeartLayout
  const width = gridCols * spacing + spacing
  const height = gridRows * spacing + spacing
  const pivotX = pivotGx * spacing
  const pivotY = pivotGy * spacing

  const sortedDots = useMemo(() => sortHeartDots(buildHeartDots()), [])

  const dotDelays = useMemo(() => {
    const counters: Record<HeartDotSpec['layer'], number> = {
      vine: 0,
      outline: 0,
      fill: 0,
      accent: 0,
      sparkle: 0,
    }
    return sortedDots.map((dot) => {
      const indexInLayer = counters[dot.layer]
      counters[dot.layer] += 1
      return heartAnimationDelayMs(dot, indexInLayer)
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
      className={[
        'pixel-heart',
        'pixel-bead-art',
        pulse && !reducedMotion ? 'pixel-heart--pulse' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg
        className="pixel-heart__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Coração em bordado digital"
      >
        <g transform={`rotate(${rotationDeg} ${pivotX} ${pivotY})`}>
          {gridPoints.map(({ gx, gy }) => (
            <circle
              key={`g-${gx}-${gy}`}
              className="pixel-heart__grid-dot"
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