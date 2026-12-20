export type CoupleDotTone =
  | 'boySkin'
  | 'boySkinDark'
  | 'girlSkin'
  | 'girlSkinLight'
  | 'hairBoy'
  | 'hairGirl'
  | 'eye'
  | 'blush'
  | 'shirt'
  | 'shirtDark'
  | 'dress'
  | 'dressDark'
  | 'pants'
  | 'shoe'
  | 'leaf'
  | 'leafDark'
  | 'sparkle'
  | 'rose'

export type CoupleDotLayer = 'ground' | 'body' | 'head' | 'hands' | 'accent'

export interface CoupleDotSpec {
  gx: number
  gy: number
  tone: CoupleDotTone
  layer: CoupleDotLayer
}

export interface PixelCoupleTheme {
  boySkin: string
  boySkinDark: string
  girlSkin: string
  girlSkinLight: string
  hairBoy: string
  hairGirl: string
  eye: string
  blush: string
  shirt: string
  shirtDark: string
  dress: string
  dressDark: string
  pants: string
  shoe: string
  leaf: string
  leafDark: string
  sparkle: string
  rose: string
  grid: string
  highlight: string
}

export const defaultPixelCoupleTheme: PixelCoupleTheme = {
  boySkin: '#a86b45',
  boySkinDark: '#7a4a2e',
  girlSkin: '#f3d2be',
  girlSkinLight: '#fbe6d8',
  hairBoy: '#2c1c16',
  hairGirl: '#4a2a22',
  eye: '#2a1814',
  blush: '#e89aaa',
  shirt: '#6b3a44',
  shirtDark: '#4a2830',
  dress: '#e8a0b4',
  dressDark: '#c46e88',
  pants: '#3d3a48',
  shoe: '#2a2420',
  leaf: '#6aaa58',
  leafDark: '#3f7340',
  sparkle: '#f7ead0',
  rose: '#e07a96',
  grid: 'rgba(90, 72, 78, 0.12)',
  highlight: 'rgba(255, 255, 255, 0.45)',
}

export const defaultPixelCoupleLayout = {
  spacing: 5.05,
  dotRadius: 2.02,
  rotationDeg: 0,
  gridCols: 32,
  gridRows: 32,
  pivotGx: 15,
  pivotGy: 16,
}

type Toned = [number, number, CoupleDotTone]

const ground: Toned[] = [
  [6, 26, 'leafDark'],
  [7, 26, 'leaf'],
  [8, 27, 'leaf'],
  [9, 27, 'leafDark'],
  [10, 27, 'leaf'],
  [11, 26, 'leaf'],
  [18, 26, 'leaf'],
  [19, 27, 'leafDark'],
  [20, 27, 'leaf'],
  [21, 27, 'leaf'],
  [22, 26, 'leafDark'],
  [23, 26, 'leaf'],
  [5, 25, 'leaf'],
  [24, 25, 'leafDark'],
]

const boyBody: Toned[] = [
  [9, 13, 'boySkin'],
  [8, 14, 'shirt'],
  [9, 14, 'shirt'],
  [10, 14, 'shirt'],
  [7, 15, 'shirtDark'],
  [8, 15, 'shirt'],
  [9, 15, 'shirt'],
  [10, 15, 'shirt'],
  [11, 15, 'shirt'],
  [7, 16, 'shirtDark'],
  [8, 16, 'shirt'],
  [9, 16, 'shirt'],
  [10, 16, 'shirt'],
  [8, 17, 'shirtDark'],
  [9, 17, 'shirt'],
  [10, 17, 'shirtDark'],
  [8, 18, 'pants'],
  [10, 18, 'pants'],
  [8, 19, 'pants'],
  [10, 19, 'pants'],
  [8, 20, 'pants'],
  [10, 20, 'pants'],
  [8, 21, 'pants'],
  [10, 21, 'pants'],
  [8, 22, 'pants'],
  [10, 22, 'pants'],
  [8, 23, 'shoe'],
  [9, 23, 'shoe'],
  [10, 23, 'shoe'],
  [11, 23, 'shoe'],
  [6, 16, 'boySkinDark'],
  [5, 16, 'boySkin'],
  [5, 17, 'boySkinDark'],
]

const girlBody: Toned[] = [
  [20, 13, 'girlSkin'],
  [18, 14, 'dress'],
  [19, 14, 'dress'],
  [20, 14, 'dress'],
  [21, 14, 'dress'],
  [17, 15, 'dressDark'],
  [18, 15, 'dress'],
  [19, 15, 'dress'],
  [20, 15, 'dress'],
  [21, 15, 'dress'],
  [22, 15, 'dress'],
  [17, 16, 'dressDark'],
  [18, 16, 'dress'],
  [19, 16, 'dress'],
  [20, 16, 'dress'],
  [21, 16, 'dress'],
  [22, 16, 'dressDark'],
  [17, 17, 'dressDark'],
  [18, 17, 'dress'],
  [19, 17, 'dress'],
  [20, 17, 'dress'],
  [21, 17, 'dress'],
  [22, 17, 'dressDark'],
  [18, 18, 'dressDark'],
  [19, 18, 'dress'],
  [20, 18, 'dress'],
  [21, 18, 'dressDark'],
  [18, 19, 'girlSkin'],
  [21, 19, 'girlSkin'],
  [18, 20, 'girlSkin'],
  [21, 20, 'girlSkin'],
  [18, 21, 'girlSkinLight'],
  [21, 21, 'girlSkin'],
  [18, 22, 'shoe'],
  [19, 22, 'shoe'],
  [20, 22, 'shoe'],
  [21, 22, 'shoe'],
  [23, 16, 'girlSkinLight'],
  [24, 16, 'girlSkin'],
  [24, 17, 'girlSkinLight'],
]

const boyHead: Toned[] = [
  [8, 6, 'hairBoy'],
  [9, 6, 'hairBoy'],
  [10, 6, 'hairBoy'],
  [11, 6, 'hairBoy'],
  [7, 7, 'hairBoy'],
  [8, 7, 'hairBoy'],
  [9, 7, 'hairBoy'],
  [10, 7, 'hairBoy'],
  [11, 7, 'hairBoy'],
  [12, 7, 'hairBoy'],
  [7, 8, 'hairBoy'],
  [8, 8, 'boySkinDark'],
  [9, 8, 'boySkin'],
  [10, 8, 'boySkin'],
  [11, 8, 'boySkin'],
  [12, 8, 'hairBoy'],
  [7, 9, 'hairBoy'],
  [8, 9, 'boySkin'],
  [9, 9, 'eye'],
  [10, 9, 'boySkin'],
  [11, 9, 'eye'],
  [12, 9, 'hairBoy'],
  [8, 10, 'boySkinDark'],
  [9, 10, 'boySkin'],
  [10, 10, 'boySkin'],
  [11, 10, 'blush'],
  [8, 11, 'boySkinDark'],
  [9, 11, 'boySkin'],
  [10, 11, 'boySkin'],
  [11, 11, 'boySkin'],
  [9, 12, 'boySkinDark'],
  [10, 12, 'boySkin'],
]

const girlHead: Toned[] = [
  [18, 5, 'hairGirl'],
  [19, 5, 'hairGirl'],
  [20, 5, 'hairGirl'],
  [21, 5, 'hairGirl'],
  [22, 5, 'hairGirl'],
  [17, 6, 'hairGirl'],
  [18, 6, 'hairGirl'],
  [19, 6, 'hairGirl'],
  [20, 6, 'hairGirl'],
  [21, 6, 'hairGirl'],
  [22, 6, 'hairGirl'],
  [23, 6, 'hairGirl'],
  [17, 7, 'hairGirl'],
  [18, 7, 'hairGirl'],
  [19, 7, 'girlSkinLight'],
  [20, 7, 'girlSkin'],
  [21, 7, 'girlSkin'],
  [22, 7, 'hairGirl'],
  [23, 7, 'hairGirl'],
  [17, 8, 'hairGirl'],
  [18, 8, 'girlSkinLight'],
  [19, 8, 'girlSkin'],
  [20, 8, 'girlSkin'],
  [21, 8, 'girlSkin'],
  [22, 8, 'girlSkin'],
  [23, 8, 'hairGirl'],
  [17, 9, 'hairGirl'],
  [18, 9, 'girlSkin'],
  [19, 9, 'eye'],
  [20, 9, 'girlSkin'],
  [21, 9, 'eye'],
  [22, 9, 'blush'],
  [23, 9, 'hairGirl'],
  [18, 10, 'girlSkinLight'],
  [19, 10, 'girlSkin'],
  [20, 10, 'girlSkin'],
  [21, 10, 'girlSkin'],
  [22, 10, 'girlSkin'],
  [17, 11, 'hairGirl'],
  [18, 11, 'girlSkin'],
  [19, 11, 'girlSkin'],
  [20, 11, 'girlSkin'],
  [21, 11, 'girlSkin'],
  [22, 11, 'hairGirl'],
  [17, 12, 'hairGirl'],
  [19, 12, 'girlSkinLight'],
  [20, 12, 'girlSkin'],
  [22, 12, 'hairGirl'],
  [16, 10, 'hairGirl'],
  [16, 11, 'hairGirl'],
  [23, 11, 'hairGirl'],
  [24, 10, 'hairGirl'],
]

const hands: Toned[] = [
  [11, 16, 'shirt'],
  [12, 16, 'boySkinDark'],
  [13, 16, 'boySkin'],
  [14, 16, 'boySkin'],
  [15, 16, 'boySkin'],
  [15, 15, 'girlSkin'],
  [16, 16, 'girlSkinLight'],
  [17, 16, 'dress'],
  [14, 15, 'boySkinDark'],
  [16, 15, 'girlSkin'],
]

const accents: Toned[] = [
  [14, 8, 'sparkle'],
  [15, 7, 'sparkle'],
  [16, 8, 'sparkle'],
  [3, 12, 'rose'],
  [4, 11, 'rose'],
  [4, 12, 'sparkle'],
  [4, 13, 'rose'],
  [5, 12, 'rose'],
  [26, 13, 'rose'],
  [27, 12, 'rose'],
  [27, 13, 'sparkle'],
  [27, 14, 'rose'],
  [28, 13, 'rose'],
  [15, 4, 'sparkle'],
  [2, 20, 'sparkle'],
  [29, 20, 'sparkle'],
]

function push(dots: CoupleDotSpec[], coords: Toned[], layer: CoupleDotLayer) {
  for (const [gx, gy, tone] of coords) {
    dots.push({ gx, gy, tone, layer })
  }
}

export function buildCoupleDots(): CoupleDotSpec[] {
  const dots: CoupleDotSpec[] = []
  push(dots, ground, 'ground')
  push(dots, boyBody, 'body')
  push(dots, girlBody, 'body')
  push(dots, boyHead, 'head')
  push(dots, girlHead, 'head')
  push(dots, hands, 'hands')
  push(dots, accents, 'accent')
  return dots
}

export function coupleAnimationDelayMs(dot: CoupleDotSpec, indexInLayer: number): number {
  if (dot.layer === 'ground') return 60 + indexInLayer * 28
  if (dot.layer === 'body') return 500 + indexInLayer * 14
  if (dot.layer === 'head') return 1400 + indexInLayer * 16
  if (dot.layer === 'hands') return 2400 + indexInLayer * 40
  return 2900 + indexInLayer * 32
}

export function sortCoupleDots(dots: CoupleDotSpec[]): CoupleDotSpec[] {
  const groundDots = dots.filter((d) => d.layer === 'ground')
  const body = dots.filter((d) => d.layer === 'body').sort((a, b) => b.gy - a.gy)
  const head = dots.filter((d) => d.layer === 'head').sort((a, b) => a.gy - b.gy)
  const handsDots = dots.filter((d) => d.layer === 'hands')
  const accent = dots.filter((d) => d.layer === 'accent')
  return [...groundDots, ...body, ...head, ...handsDots, ...accent]
}