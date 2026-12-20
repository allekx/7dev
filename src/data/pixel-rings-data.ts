export type RingDotTone =
  | 'gold'
  | 'goldMid'
  | 'goldLight'
  | 'goldDark'
  | 'crystal'
  | 'crystalDeep'
  | 'rose'
  | 'leaf'
  | 'leafDark'
  | 'sparkle'

export type RingDotLayer = 'vine' | 'ringBack' | 'ringFront' | 'crystal' | 'accent' | 'sparkle'

export interface RingDotSpec {
  gx: number
  gy: number
  tone: RingDotTone
  layer: RingDotLayer
}

export interface PixelRingsTheme {
  gold: string
  goldMid: string
  goldLight: string
  goldDark: string
  crystal: string
  crystalDeep: string
  rose: string
  leaf: string
  leafDark: string
  sparkle: string
  grid: string
  highlight: string
}

export const defaultPixelRingsTheme: PixelRingsTheme = {
  gold: '#d8b45c',
  goldMid: '#c49a42',
  goldLight: '#f4e2a4',
  goldDark: '#8a6828',
  crystal: '#eef6ff',
  crystalDeep: '#8eb4dc',
  rose: '#e07a96',
  leaf: '#6aaa58',
  leafDark: '#3f7340',
  sparkle: '#fff6d8',
  grid: 'rgba(90, 72, 78, 0.12)',
  highlight: 'rgba(255, 255, 255, 0.58)',
}

export const defaultPixelRingsLayout = {
  spacing: 5.05,
  dotRadius: 2.02,
  rotationDeg: 0,
  gridCols: 32,
  gridRows: 32,
  pivotGx: 15,
  pivotGy: 16,
}

type Toned = [number, number, RingDotTone]

function bandTone(gx: number, gy: number, cx: number, cy: number): RingDotTone {
  const nx = gx - cx
  const ny = gy - cy
  if (nx + ny < -3) return 'goldLight'
  if (nx + ny > 3) return 'goldDark'
  if (ny < -1) return 'goldLight'
  if (ny > 2) return 'goldMid'
  return 'gold'
}

function ringBand(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
): { gx: number; gy: number; tone: RingDotTone }[] {
  const dots: { gx: number; gy: number; tone: RingDotTone }[] = []
  const r0 = Math.floor(cy - outer)
  const r1 = Math.ceil(cy + outer)
  const c0 = Math.floor(cx - outer)
  const c1 = Math.ceil(cx + outer)
  for (let gy = r0; gy <= r1; gy++) {
    for (let gx = c0; gx <= c1; gx++) {
      const d = Math.hypot(gx - cx, gy - cy)
      if (d >= inner && d <= outer + 0.12) {
        dots.push({ gx, gy, tone: bandTone(gx, gy, cx, cy) })
      }
    }
  }
  return dots
}

/** Aliança lisa à esquerda. */
const LEFT = { cx: 11, cy: 16, inner: 3.15, outer: 5.05 }
/** Aliança com cristal à direita, um pouco mais alta. */
const RIGHT = { cx: 19, cy: 15, inner: 3.15, outer: 5.05 }

const crystal: Toned[] = [
  [19, 6, 'sparkle'],
  [18, 7, 'crystalDeep'],
  [19, 7, 'crystal'],
  [20, 7, 'crystalDeep'],
  [17, 8, 'crystalDeep'],
  [18, 8, 'crystal'],
  [19, 8, 'sparkle'],
  [20, 8, 'crystal'],
  [21, 8, 'crystalDeep'],
  [18, 9, 'crystalDeep'],
  [19, 9, 'crystal'],
  [20, 9, 'crystalDeep'],
  [19, 10, 'goldLight'],
  [18, 10, 'gold'],
  [20, 10, 'gold'],
]

const vine: Toned[] = [
  [5, 22, 'leafDark'],
  [6, 23, 'leaf'],
  [7, 23, 'leaf'],
  [8, 24, 'leafDark'],
  [9, 24, 'leaf'],
  [10, 25, 'leaf'],
  [11, 25, 'leafDark'],
  [12, 25, 'leaf'],
  [13, 26, 'leaf'],
  [14, 26, 'leafDark'],
  [15, 25, 'leaf'],
  [16, 25, 'leaf'],
  [17, 24, 'leafDark'],
  [18, 24, 'leaf'],
  [19, 23, 'leaf'],
  [20, 23, 'leafDark'],
  [21, 22, 'leaf'],
  [4, 21, 'leaf'],
  [4, 23, 'leafDark'],
  [7, 22, 'leaf'],
  [21, 24, 'leaf'],
  [22, 21, 'leafDark'],
  [23, 22, 'leaf'],
]

const miniHearts: Toned[] = [
  [4, 11, 'rose'],
  [5, 10, 'rose'],
  [5, 11, 'goldLight'],
  [5, 12, 'rose'],
  [6, 11, 'rose'],
  [25, 18, 'rose'],
  [26, 17, 'rose'],
  [26, 18, 'goldLight'],
  [26, 19, 'rose'],
  [27, 18, 'rose'],
]

const sparkles: Toned[] = [
  [19, 4, 'sparkle'],
  [18, 5, 'goldLight'],
  [20, 5, 'goldLight'],
  [8, 7, 'sparkle'],
  [9, 7, 'goldLight'],
  [8, 8, 'goldLight'],
  [24, 8, 'sparkle'],
  [25, 8, 'goldLight'],
  [24, 9, 'goldLight'],
  [27, 13, 'sparkle'],
  [3, 17, 'sparkle'],
  [2, 18, 'goldLight'],
  [14, 28, 'sparkle'],
  [13, 29, 'goldLight'],
  [15, 29, 'goldLight'],
]

function keyOf(gx: number, gy: number) {
  return `${gx},${gy}`
}

function push(dots: RingDotSpec[], coords: Toned[], layer: RingDotLayer) {
  for (const [gx, gy, tone] of coords) {
    dots.push({ gx, gy, tone, layer })
  }
}

export function buildRingDots(): RingDotSpec[] {
  const dots: RingDotSpec[] = []
  push(dots, vine, 'vine')

  const left = ringBand(LEFT.cx, LEFT.cy, LEFT.inner, LEFT.outer)
  const right = ringBand(RIGHT.cx, RIGHT.cy, RIGHT.inner, RIGHT.outer)
  const rightKeys = new Set(right.map((d) => keyOf(d.gx, d.gy)))

  for (const d of left) {
    const overlaps = rightKeys.has(keyOf(d.gx, d.gy))
    const inFront = overlaps && d.gy >= LEFT.cy
    if (overlaps && !inFront) continue
    dots.push({
      ...d,
      layer: inFront ? 'ringFront' : 'ringBack',
    })
  }

  for (const d of right) {
    const overlapsLeft =
      Math.hypot(d.gx - LEFT.cx, d.gy - LEFT.cy) <= LEFT.outer + 0.12 &&
      Math.hypot(d.gx - LEFT.cx, d.gy - LEFT.cy) >= LEFT.inner
    const hideBehind = overlapsLeft && d.gy >= LEFT.cy
    if (hideBehind) continue
    dots.push({ ...d, layer: 'ringFront' })
  }

  push(dots, crystal, 'crystal')
  push(dots, miniHearts, 'accent')
  push(dots, sparkles, 'sparkle')
  return dots
}

export function ringsAnimationDelayMs(dot: RingDotSpec, indexInLayer: number): number {
  if (dot.layer === 'vine') return 80 + indexInLayer * 26
  if (dot.layer === 'ringBack') return 650 + indexInLayer * 18
  if (dot.layer === 'ringFront') return 1300 + indexInLayer * 16
  if (dot.layer === 'crystal') return 2100 + indexInLayer * 42
  if (dot.layer === 'accent') return 2700 + indexInLayer * 36
  return 3100 + indexInLayer * 32
}

export function sortRingDots(dots: RingDotSpec[]): RingDotSpec[] {
  const vine = dots.filter((d) => d.layer === 'vine')
  const back = dots.filter((d) => d.layer === 'ringBack').sort((a, b) => a.gy - b.gy)
  const front = dots.filter((d) => d.layer === 'ringFront').sort((a, b) => a.gy - b.gy)
  const crystalDots = dots.filter((d) => d.layer === 'crystal').sort((a, b) => a.gy - b.gy)
  const accent = dots.filter((d) => d.layer === 'accent')
  const sparkle = dots.filter((d) => d.layer === 'sparkle')
  return [...vine, ...back, ...front, ...crystalDots, ...accent, ...sparkle]
}