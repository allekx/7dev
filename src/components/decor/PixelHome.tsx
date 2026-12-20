import { useMemo } from 'react'
import {
  buildHomeDots,
  defaultPixelHomeLayout,
  defaultPixelHomeTheme,
  homeAnimationDelayMs,
  sortHomeDots,
  type HomeDotSpec,
  type HomeDotTone,
  type PixelHomeTheme,
} from '../../data/pixel-home-data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PixelHome.css'

export interface PixelHomeProps {
  spacing?: number
  dotRadius?: number
  rotationDeg?: number
  theme?: Partial<PixelHomeTheme>
  className?: string
}

function resolveColor(theme: PixelHomeTheme, tone: HomeDotTone): string {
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
      className={`pixel-home__bead${instant ? ' pixel-home__bead--instant' : ''}`}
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

export function PixelHome({
  spacing = defaultPixelHomeLayout.spacing,
  dotRadius = defaultPixelHomeLayout.dotRadius,
  rotationDeg = defaultPixelHomeLayout.rotationDeg,
  theme: themeOverrides,
  className,
}: PixelHomeProps) {
  const reducedMotion = usePrefersReducedMotion()
  const theme = useMemo(
    () => ({ ...defaultPixelHomeTheme, ...themeOverrides }),
    [themeOverrides],
  )

  const { gridCols, gridRows, pivotGx, pivotGy } = defaultPixelHomeLayout
  const width = gridCols * spacing + spacing
  const height = gridRows * spacing + spacing
  const pivotX = pivotGx * spacing
  const pivotY = pivotGy * spacing

  const sortedDots = useMemo(() => sortHomeDots(buildHomeDots()), [])

  const dotDelays = useMemo(() => {
    const counters: Record<HomeDotSpec['layer'], number> = {
      ground: 0,
      house: 0,
      roof: 0,
      detail: 0,
      people: 0,
      sky: 0,
    }
    return sortedDots.map((dot) => {
      const indexInLayer = counters[dot.layer]
      counters[dot.layer] += 1
      return homeAnimationDelayMs(dot, indexInLayer)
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
      className={['pixel-home', 'pixel-bead-art', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg
        className="pixel-home__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Casinha com o casal na porta, em bordado digital"
      >
        <g transform={`rotate(${rotationDeg} ${pivotX} ${pivotY})`}>
          {gridPoints.map(({ gx, gy }) => (
            <circle
              key={`g-${gx}-${gy}`}
              className="pixel-home__grid-dot"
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
