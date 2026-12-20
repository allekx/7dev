import { useMemo } from 'react'
import {
  animationDelayMs,
  buildTulipDots,
  defaultPixelTulipLayout,
  defaultPixelTulipTheme,
  sortDotsForAnimation,
  type PixelTulipTheme,
  type TulipDotSpec,
  type TulipDotTone,
} from '../../data/pixel-tulip-data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PixelTulip.css'

export interface PixelTulipProps {
  spacing?: number
  dotRadius?: number
  rotationDeg?: number
  theme?: Partial<PixelTulipTheme>
  className?: string
}

function resolveColor(theme: PixelTulipTheme, tone: TulipDotTone): string {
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
  extraClass,
}: {
  cx: number
  cy: number
  r: number
  fill: string
  highlight: string
  delayMs: number
  instant: boolean
  extraClass?: string
}) {
  return (
    <g
      className={[
        'pixel-tulip__bead',
        instant ? 'pixel-tulip__bead--instant' : '',
        extraClass,
      ]
        .filter(Boolean)
        .join(' ')}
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

export function PixelTulip({
  spacing = defaultPixelTulipLayout.spacing,
  dotRadius = defaultPixelTulipLayout.dotRadius,
  rotationDeg = defaultPixelTulipLayout.rotationDeg,
  theme: themeOverrides,
  className,
}: PixelTulipProps) {
  const reducedMotion = usePrefersReducedMotion()
  const theme = useMemo(
    () => ({ ...defaultPixelTulipTheme, ...themeOverrides }),
    [themeOverrides],
  )

  const { gridCols, gridRows, pivotGx, pivotGy } = defaultPixelTulipLayout
  const width = gridCols * spacing + spacing
  const height = gridRows * spacing + spacing
  const pivotX = pivotGx * spacing
  const pivotY = pivotGy * spacing

  const sortedDots = useMemo(() => sortDotsForAnimation(buildTulipDots()), [])

  const dotDelays = useMemo(() => {
    const counters: Record<TulipDotSpec['layer'], number> = {
      stem: 0,
      leaf: 0,
      grass: 0,
      petalOutline: 0,
      petalFill: 0,
      bee: 0,
    }
    return sortedDots.map((dot) => {
      const indexInLayer = counters[dot.layer]
      counters[dot.layer] += 1
      return animationDelayMs(dot, indexInLayer)
    })
  }, [sortedDots])

  const gridPoints = useMemo(() => {
    const pts: { gx: number; gy: number }[] = []
    for (let gy = 1; gy < gridRows - 1; gy++) {
      for (let gx = 1; gx < gridCols - 1; gx++) {
        pts.push({ gx, gy })
      }
    }
    return pts
  }, [gridCols, gridRows])

  return (
    <figure
      className={['pixel-tulip', 'pixel-bead-art', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg
        className="pixel-tulip__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Tulipa em bordado digital"
      >
        <g
          transform={`rotate(${rotationDeg} ${pivotX} ${pivotY})`}
          className="pixel-tulip__art"
        >
          {gridPoints.map(({ gx, gy }) => (
            <circle
              key={`g-${gx}-${gy}`}
              className="pixel-tulip__grid-dot"
              cx={gx * spacing}
              cy={gy * spacing}
              r={dotRadius * 0.22}
              fill={theme.grid}
            />
          ))}
          {sortedDots.map((dot, index) => {
            if (dot.layer === 'bee') return null
            return (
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
            )
          })}
          <g className={reducedMotion ? undefined : 'pixel-tulip__bee'}>
            {sortedDots.map((dot, index) =>
              dot.layer === 'bee' ? (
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
              ) : null,
            )}
          </g>
        </g>
      </svg>
    </figure>
  )
}