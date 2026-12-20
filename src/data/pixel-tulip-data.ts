export type TulipDotTone =
  | 'petalFill'
  | 'petalMid'
  | 'petalLight'
  | 'petalOutline'
  | 'stemMid'
  | 'stemDark'
  | 'stemLight'
  | 'grass'
  | 'grassDark'
  | 'beeYellow'
  | 'beeStripe'
  | 'beeWing'

export type TulipDotLayer =
  | 'stem'
  | 'leaf'
  | 'grass'
  | 'petalOutline'
  | 'petalFill'
  | 'bee'

export interface TulipDotSpec {
  gx: number
  gy: number
  tone: TulipDotTone
  layer: TulipDotLayer
}

export interface PixelTulipTheme {
  petalFill: string
  petalMid: string
  petalLight: string
  petalOutline: string
  stemMid: string
  stemDark: string
  stemLight: string
  grass: string
  grassDark: string
  beeYellow: string
  beeStripe: string
  beeWing: string
  grid: string
  highlight: string
}

export const defaultPixelTulipTheme: PixelTulipTheme = {
  petalFill: '#f4a0b8',
  petalMid: '#e07a9a',
  petalLight: '#f8c4d4',
  petalOutline: '#c42e68',
  stemMid: '#6aaa58',
  stemDark: '#3f7340',
  stemLight: '#9ed06e',
  grass: '#6b9e52',
  grassDark: '#3d6b38',
  beeYellow: '#f0c14a',
  beeStripe: '#3a2e28',
  beeWing: '#d8e8ef',
  grid: 'rgba(90, 72, 78, 0.13)',
  highlight: 'rgba(255, 255, 255, 0.52)',
}

export const defaultPixelTulipLayout = {
  spacing: 5.05,
  dotRadius: 2.02,
  rotationDeg: 16,
  gridCols: 32,
  gridRows: 34,
  pivotGx: 15,
  pivotGy: 17,
}

type Coord = [number, number]
type Toned = [number, number, TulipDotTone]

const petalOutline: Coord[] = [
  [14, 2],
  [13, 3],
  [14, 3],
  [15, 3],
  [12, 4],
  [16, 4],
  [11, 5],
  [17, 5],
  [10, 6],
  [18, 6],
  [9, 7],
  [19, 7],
  [8, 8],
  [20, 8],
  [8, 9],
  [20, 9],
  [8, 10],
  [20, 10],
  [9, 11],
  [19, 11],
  [10, 12],
  [18, 12],
  [11, 13],
  [12, 13],
  [16, 13],
  [17, 13],
  [13, 14],
  [14, 14],
  [15, 14],
]

const petalFill: Toned[] = [
  [14, 4, 'petalLight'],
  [13, 5, 'petalLight'],
  [14, 5, 'petalFill'],
  [15, 5, 'petalLight'],
  [12, 6, 'petalLight'],
  [13, 6, 'petalFill'],
  [14, 6, 'petalFill'],
  [15, 6, 'petalFill'],
  [16, 6, 'petalLight'],
  [11, 7, 'petalLight'],
  [12, 7, 'petalFill'],
  [13, 7, 'petalFill'],
  [14, 7, 'petalFill'],
  [15, 7, 'petalFill'],
  [16, 7, 'petalFill'],
  [17, 7, 'petalLight'],
  [9, 8, 'petalLight'],
  [10, 8, 'petalFill'],
  [11, 8, 'petalFill'],
  [12, 8, 'petalFill'],
  [13, 8, 'petalFill'],
  [14, 8, 'petalMid'],
  [15, 8, 'petalFill'],
  [16, 8, 'petalFill'],
  [17, 8, 'petalFill'],
  [18, 8, 'petalFill'],
  [19, 8, 'petalLight'],
  [9, 9, 'petalFill'],
  [10, 9, 'petalFill'],
  [11, 9, 'petalFill'],
  [12, 9, 'petalFill'],
  [13, 9, 'petalMid'],
  [14, 9, 'petalMid'],
  [15, 9, 'petalMid'],
  [16, 9, 'petalFill'],
  [17, 9, 'petalFill'],
  [18, 9, 'petalFill'],
  [19, 9, 'petalFill'],
  [9, 10, 'petalFill'],
  [10, 10, 'petalFill'],
  [11, 10, 'petalFill'],
  [12, 10, 'petalFill'],
  [13, 10, 'petalMid'],
  [14, 10, 'petalMid'],
  [15, 10, 'petalMid'],
  [16, 10, 'petalFill'],
  [17, 10, 'petalFill'],
  [18, 10, 'petalFill'],
  [19, 10, 'petalFill'],
  [10, 11, 'petalFill'],
  [11, 11, 'petalFill'],
  [12, 11, 'petalFill'],
  [13, 11, 'petalMid'],
  [14, 11, 'petalMid'],
  [15, 11, 'petalMid'],
  [16, 11, 'petalFill'],
  [17, 11, 'petalFill'],
  [18, 11, 'petalFill'],
  [11, 12, 'petalFill'],
  [12, 12, 'petalFill'],
  [13, 12, 'petalMid'],
  [14, 12, 'petalMid'],
  [15, 12, 'petalMid'],
  [16, 12, 'petalFill'],
  [17, 12, 'petalFill'],
  [13, 13, 'petalMid'],
  [14, 13, 'petalMid'],
  [15, 13, 'petalMid'],
]

const stem: Toned[] = [
  [13, 15, 'stemDark'],
  [14, 15, 'stemMid'],
  [15, 15, 'stemMid'],
  [13, 16, 'stemDark'],
  [14, 16, 'stemMid'],
  [15, 16, 'stemLight'],
  [13, 17, 'stemDark'],
  [14, 17, 'stemMid'],
  [15, 17, 'stemMid'],
  [13, 18, 'stemDark'],
  [14, 18, 'stemMid'],
  [15, 18, 'stemMid'],
  [13, 19, 'stemDark'],
  [14, 19, 'stemMid'],
  [15, 19, 'stemLight'],
  [13, 20, 'stemDark'],
  [14, 20, 'stemMid'],
  [15, 20, 'stemMid'],
  [13, 21, 'stemDark'],
  [14, 21, 'stemMid'],
  [15, 21, 'stemMid'],
  [13, 22, 'stemDark'],
  [14, 22, 'stemMid'],
  [15, 22, 'stemLight'],
  [13, 23, 'stemDark'],
  [14, 23, 'stemMid'],
  [15, 23, 'stemMid'],
  [13, 24, 'stemDark'],
  [14, 24, 'stemMid'],
  [15, 24, 'stemMid'],
  [13, 25, 'stemDark'],
  [14, 25, 'stemMid'],
  [15, 25, 'stemLight'],
  [13, 26, 'stemDark'],
  [14, 26, 'stemMid'],
  [15, 26, 'stemMid'],
  [13, 27, 'stemDark'],
  [14, 27, 'stemMid'],
  [15, 27, 'stemMid'],
  [13, 28, 'stemDark'],
  [14, 28, 'stemMid'],
  [15, 28, 'stemDark'],
  [13, 29, 'stemDark'],
  [14, 29, 'stemDark'],
  [15, 29, 'stemDark'],
]

const leftLeaf: Toned[] = [
  [10, 21, 'stemLight'],
  [11, 21, 'stemMid'],
  [9, 22, 'stemLight'],
  [10, 22, 'stemMid'],
  [11, 22, 'stemMid'],
  [12, 22, 'stemMid'],
  [8, 23, 'stemLight'],
  [9, 23, 'stemMid'],
  [10, 23, 'stemMid'],
  [11, 23, 'stemMid'],
  [12, 23, 'stemDark'],
  [7, 24, 'stemMid'],
  [8, 24, 'stemMid'],
  [9, 24, 'stemMid'],
  [10, 24, 'stemDark'],
  [11, 24, 'stemDark'],
  [7, 25, 'stemMid'],
  [8, 25, 'stemMid'],
  [9, 25, 'stemDark'],
  [10, 25, 'stemDark'],
  [8, 26, 'stemDark'],
  [9, 26, 'stemDark'],
]

const rightLeaf: Toned[] = [
  [16, 18, 'stemLight'],
  [17, 18, 'stemMid'],
  [16, 19, 'stemMid'],
  [17, 19, 'stemMid'],
  [18, 19, 'stemLight'],
  [17, 20, 'stemMid'],
  [18, 20, 'stemMid'],
  [19, 20, 'stemDark'],
  [18, 21, 'stemMid'],
  [19, 21, 'stemMid'],
  [20, 21, 'stemDark'],
  [19, 22, 'stemDark'],
  [20, 22, 'stemDark'],
]

const grass: Toned[] = [
  [3, 27, 'grass'],
  [2, 28, 'grassDark'],
  [3, 28, 'grass'],
  [4, 28, 'grass'],
  [2, 29, 'grassDark'],
  [3, 29, 'grass'],
  [4, 29, 'grassDark'],
  [5, 29, 'grass'],
  [3, 30, 'grassDark'],
  [4, 30, 'grass'],
  [5, 30, 'grassDark'],
  [6, 30, 'grass'],
  [5, 31, 'grassDark'],
  [6, 31, 'grass'],
  [7, 31, 'grassDark'],
  [4, 31, 'grass'],
  [22, 27, 'grass'],
  [23, 27, 'stemLight'],
  [21, 28, 'grass'],
  [22, 28, 'grass'],
  [23, 28, 'grassDark'],
  [24, 28, 'grass'],
  [21, 29, 'grassDark'],
  [22, 29, 'grass'],
  [23, 29, 'grass'],
  [24, 29, 'grassDark'],
  [25, 29, 'grass'],
  [22, 30, 'grassDark'],
  [23, 30, 'grass'],
  [24, 30, 'grassDark'],
  [25, 30, 'grass'],
  [23, 31, 'grass'],
  [24, 31, 'grassDark'],
  [26, 30, 'grass'],
  [8, 30, 'grass'],
  [9, 31, 'grassDark'],
  [10, 31, 'grass'],
  [17, 30, 'grass'],
  [18, 31, 'grassDark'],
  [19, 31, 'grass'],
  [20, 30, 'grassDark'],
]

const bee: Toned[] = [
  [24, 5, 'beeWing'],
  [26, 5, 'beeWing'],
  [23, 6, 'beeYellow'],
  [24, 6, 'beeStripe'],
  [25, 6, 'beeYellow'],
  [26, 6, 'beeWing'],
  [23, 7, 'beeYellow'],
  [24, 7, 'beeStripe'],
  [25, 7, 'beeYellow'],
  [22, 7, 'beeStripe'],
]

function push(
  dots: TulipDotSpec[],
  coords: Toned[] | Coord[],
  layer: TulipDotLayer,
  fallbackTone?: TulipDotTone,
) {
  for (const item of coords) {
    if (item.length === 3) {
      const [gx, gy, tone] = item
      dots.push({ gx, gy, tone, layer })
    } else {
      const [gx, gy] = item
      dots.push({ gx, gy, tone: fallbackTone ?? 'petalOutline', layer })
    }
  }
}

export function buildTulipDots(): TulipDotSpec[] {
  const dots: TulipDotSpec[] = []
  push(dots, stem, 'stem')
  push(dots, leftLeaf, 'leaf')
  push(dots, rightLeaf, 'leaf')
  push(dots, grass, 'grass')
  push(dots, petalOutline, 'petalOutline', 'petalOutline')
  push(dots, petalFill, 'petalFill')
  push(dots, bee, 'bee')
  return dots
}

export function animationDelayMs(dot: TulipDotSpec, indexInLayer: number): number {
  if (dot.layer === 'stem') {
    return 60 + (29 - dot.gy) * 32
  }
  if (dot.layer === 'leaf') {
    return 720 + indexInLayer * 36
  }
  if (dot.layer === 'grass') {
    return 1100 + indexInLayer * 22
  }
  if (dot.layer === 'petalOutline') {
    return 1680 + indexInLayer * 30
  }
  if (dot.layer === 'petalFill') {
    return 2300 + dot.gy * 22 + indexInLayer * 14
  }
  return 3400 + indexInLayer * 48
}

export function sortDotsForAnimation(dots: TulipDotSpec[]): TulipDotSpec[] {
  const stemDots = dots.filter((d) => d.layer === 'stem').sort((a, b) => b.gy - a.gy)
  const leaf = dots.filter((d) => d.layer === 'leaf')
  const grassDots = dots.filter((d) => d.layer === 'grass').sort((a, b) => b.gy - a.gy)
  const outline = dots.filter((d) => d.layer === 'petalOutline').sort((a, b) => a.gy - b.gy)
  const fill = dots
    .filter((d) => d.layer === 'petalFill')
    .sort((a, b) => a.gy - b.gy || a.gx - b.gx)
  const beeDots = dots.filter((d) => d.layer === 'bee')
  return [...stemDots, ...leaf, ...grassDots, ...outline, ...fill, ...beeDots]
}