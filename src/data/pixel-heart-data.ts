export type HeartDotTone =
  | 'fill'
  | 'mid'
  | 'light'
  | 'outline'
  | 'gold'
  | 'leaf'
  | 'leafDark'
  | 'sparkle'

export type HeartDotLayer = 'vine' | 'outline' | 'fill' | 'accent' | 'sparkle'

export interface HeartDotSpec {
  gx: number
  gy: number
  tone: HeartDotTone
  layer: HeartDotLayer
}

export interface PixelHeartTheme {
  fill: string
  mid: string
  light: string
  outline: string
  gold: string
  leaf: string
  leafDark: string
  sparkle: string
  grid: string
  highlight: string
}

export const defaultPixelHeartTheme: PixelHeartTheme = {
  fill: '#e07a96',
  mid: '#c44d6e',
  light: '#f4b3c4',
  outline: '#8a2f48',
  gold: '#c4a06a',
  leaf: '#6aaa58',
  leafDark: '#3f7340',
  sparkle: '#f0d9a8',
  grid: 'rgba(90, 72, 78, 0.12)',
  highlight: 'rgba(255, 255, 255, 0.5)',
}

export const defaultPixelHeartLayout = {
  spacing: 5.05,
  dotRadius: 2.02,
  rotationDeg: -8,
  gridCols: 32,
  gridRows: 32,
  pivotGx: 15,
  pivotGy: 16,
}

type Coord = [number, number]
type Toned = [number, number, HeartDotTone]

const outline: Coord[] = [
  [9, 6],
  [10, 6],
  [11, 6],
  [17, 6],
  [18, 6],
  [19, 6],
  [8, 7],
  [12, 7],
  [16, 7],
  [20, 7],
  [7, 8],
  [13, 8],
  [15, 8],
  [21, 8],
  [7, 9],
  [14, 9],
  [21, 9],
  [7, 10],
  [21, 10],
  [8, 11],
  [20, 11],
  [9, 12],
  [19, 12],
  [10, 13],
  [18, 13],
  [11, 14],
  [17, 14],
  [12, 15],
  [16, 15],
  [13, 16],
  [15, 16],
  [14, 17],
]

const fill: Toned[] = [
  [9, 7, 'light'],
  [10, 7, 'light'],
  [11, 7, 'fill'],
  [17, 7, 'fill'],
  [18, 7, 'light'],
  [19, 7, 'light'],
  [8, 8, 'light'],
  [9, 8, 'fill'],
  [10, 8, 'fill'],
  [11, 8, 'fill'],
  [12, 8, 'fill'],
  [16, 8, 'fill'],
  [17, 8, 'fill'],
  [18, 8, 'fill'],
  [19, 8, 'fill'],
  [20, 8, 'light'],
  [8, 9, 'fill'],
  [9, 9, 'fill'],
  [10, 9, 'fill'],
  [11, 9, 'mid'],
  [12, 9, 'fill'],
  [13, 9, 'fill'],
  [15, 9, 'fill'],
  [16, 9, 'fill'],
  [17, 9, 'fill'],
  [18, 9, 'fill'],
  [19, 9, 'fill'],
  [20, 9, 'fill'],
  [8, 10, 'fill'],
  [9, 10, 'fill'],
  [10, 10, 'mid'],
  [11, 10, 'mid'],
  [12, 10, 'fill'],
  [13, 10, 'fill'],
  [14, 10, 'fill'],
  [15, 10, 'fill'],
  [16, 10, 'fill'],
  [17, 10, 'fill'],
  [18, 10, 'fill'],
  [19, 10, 'fill'],
  [20, 10, 'fill'],
  [9, 11, 'fill'],
  [10, 11, 'fill'],
  [11, 11, 'mid'],
  [12, 11, 'mid'],
  [13, 11, 'fill'],
  [14, 11, 'fill'],
  [15, 11, 'fill'],
  [16, 11, 'fill'],
  [17, 11, 'fill'],
  [18, 11, 'fill'],
  [19, 11, 'fill'],
  [10, 12, 'fill'],
  [11, 12, 'fill'],
  [12, 12, 'mid'],
  [13, 12, 'mid'],
  [14, 12, 'fill'],
  [15, 12, 'fill'],
  [16, 12, 'fill'],
  [17, 12, 'fill'],
  [18, 12, 'fill'],
  [11, 13, 'fill'],
  [12, 13, 'fill'],
  [13, 13, 'mid'],
  [14, 13, 'mid'],
  [15, 13, 'fill'],
  [16, 13, 'fill'],
  [17, 13, 'fill'],
  [12, 14, 'fill'],
  [13, 14, 'mid'],
  [14, 14, 'mid'],
  [15, 14, 'fill'],
  [16, 14, 'fill'],
  [13, 15, 'fill'],
  [14, 15, 'mid'],
  [15, 15, 'fill'],
  [14, 16, 'fill'],
]

const vine: Toned[] = [
  [6, 18, 'leafDark'],
  [7, 19, 'leaf'],
  [8, 20, 'leaf'],
  [9, 20, 'leafDark'],
  [10, 21, 'leaf'],
  [11, 21, 'leaf'],
  [12, 22, 'leafDark'],
  [13, 22, 'leaf'],
  [14, 23, 'leaf'],
  [15, 22, 'leafDark'],
  [16, 22, 'leaf'],
  [17, 21, 'leaf'],
  [18, 21, 'leafDark'],
  [19, 20, 'leaf'],
  [20, 20, 'leaf'],
  [21, 19, 'leafDark'],
  [22, 18, 'leaf'],
  [5, 17, 'leaf'],
  [5, 19, 'leafDark'],
  [8, 19, 'leaf'],
  [11, 20, 'leafDark'],
  [17, 20, 'leaf'],
  [20, 19, 'leafDark'],
  [23, 17, 'leaf'],
  [23, 19, 'leafDark'],
]

const miniHearts: Toned[] = [
  [4, 9, 'outline'],
  [5, 8, 'fill'],
  [6, 9, 'outline'],
  [5, 9, 'light'],
  [5, 10, 'mid'],
  [22, 12, 'outline'],
  [23, 11, 'fill'],
  [24, 12, 'outline'],
  [23, 12, 'light'],
  [23, 13, 'mid'],
  [3, 21, 'gold'],
  [4, 20, 'gold'],
  [4, 21, 'light'],
  [4, 22, 'gold'],
  [5, 21, 'gold'],
]

const sparkles: Toned[] = [
  [14, 3, 'sparkle'],
  [13, 4, 'gold'],
  [15, 4, 'gold'],
  [14, 5, 'sparkle'],
  [2, 12, 'sparkle'],
  [3, 12, 'gold'],
  [2, 13, 'gold'],
  [25, 7, 'sparkle'],
  [26, 7, 'gold'],
  [25, 8, 'gold'],
  [26, 22, 'sparkle'],
  [25, 23, 'gold'],
  [27, 23, 'gold'],
  [26, 24, 'sparkle'],
  [14, 25, 'sparkle'],
  [13, 26, 'gold'],
  [15, 26, 'gold'],
]

function push(
  dots: HeartDotSpec[],
  coords: Toned[] | Coord[],
  layer: HeartDotLayer,
  fallback?: HeartDotTone,
) {
  for (const item of coords) {
    if (item.length === 3) {
      const [gx, gy, tone] = item
      dots.push({ gx, gy, tone, layer })
    } else {
      const [gx, gy] = item
      dots.push({ gx, gy, tone: fallback ?? 'outline', layer })
    }
  }
}

export function buildHeartDots(): HeartDotSpec[] {
  const dots: HeartDotSpec[] = []
  push(dots, vine, 'vine')
  push(dots, outline, 'outline', 'outline')
  push(dots, fill, 'fill')
  push(dots, miniHearts, 'accent')
  push(dots, sparkles, 'sparkle')
  return dots
}

export function heartAnimationDelayMs(dot: HeartDotSpec, indexInLayer: number): number {
  if (dot.layer === 'vine') return 80 + indexInLayer * 28
  if (dot.layer === 'outline') return 700 + indexInLayer * 28
  if (dot.layer === 'fill') return 1500 + dot.gy * 18 + indexInLayer * 12
  if (dot.layer === 'accent') return 2800 + indexInLayer * 40
  return 3300 + indexInLayer * 36
}

export function sortHeartDots(dots: HeartDotSpec[]): HeartDotSpec[] {
  const vine = dots.filter((d) => d.layer === 'vine')
  const outline = dots.filter((d) => d.layer === 'outline').sort((a, b) => a.gy - b.gy)
  const fill = dots.filter((d) => d.layer === 'fill').sort((a, b) => a.gy - b.gy || a.gx - b.gx)
  const accent = dots.filter((d) => d.layer === 'accent')
  const sparkle = dots.filter((d) => d.layer === 'sparkle')
  return [...vine, ...outline, ...fill, ...accent, ...sparkle]
}