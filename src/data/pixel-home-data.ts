export type HomeDotTone =
  | 'wall'
  | 'wallDark'
  | 'roof'
  | 'roofDark'
  | 'roofLight'
  | 'wood'
  | 'glass'
  | 'glassLight'
  | 'heart'
  | 'heartLight'
  | 'boySkin'
  | 'boySkinDark'
  | 'girlSkin'
  | 'hairBoy'
  | 'hairGirl'
  | 'shirt'
  | 'dress'
  | 'pants'
  | 'leaf'
  | 'leafDark'
  | 'grass'
  | 'path'
  | 'gold'
  | 'sparkle'
  | 'plane'

export type HomeDotLayer =
  | 'ground'
  | 'house'
  | 'roof'
  | 'detail'
  | 'people'
  | 'sky'

export interface HomeDotSpec {
  gx: number
  gy: number
  tone: HomeDotTone
  layer: HomeDotLayer
}

export interface PixelHomeTheme {
  wall: string
  wallDark: string
  roof: string
  roofDark: string
  roofLight: string
  wood: string
  glass: string
  glassLight: string
  heart: string
  heartLight: string
  boySkin: string
  boySkinDark: string
  girlSkin: string
  hairBoy: string
  hairGirl: string
  shirt: string
  dress: string
  pants: string
  leaf: string
  leafDark: string
  grass: string
  path: string
  gold: string
  sparkle: string
  plane: string
  grid: string
  highlight: string
}

export const defaultPixelHomeTheme: PixelHomeTheme = {
  wall: '#f4e6d8',
  wallDark: '#e2c8b4',
  roof: '#8a3a4c',
  roofDark: '#5c2434',
  roofLight: '#c45a72',
  wood: '#8a5a3c',
  glass: '#9ec4dc',
  glassLight: '#d4eaf4',
  heart: '#e07a96',
  heartLight: '#f4b3c4',
  boySkin: '#a86b45',
  boySkinDark: '#7a4a2e',
  girlSkin: '#f3d2be',
  hairBoy: '#2c1c16',
  hairGirl: '#4a2a22',
  shirt: '#6b3a44',
  dress: '#e8a0b4',
  pants: '#3d3a48',
  leaf: '#6aaa58',
  leafDark: '#3f7340',
  grass: '#7ab85e',
  path: '#d4c0a0',
  gold: '#e8c878',
  sparkle: '#fff6d8',
  plane: '#5a6578',
  grid: 'rgba(90, 72, 78, 0.12)',
  highlight: 'rgba(255, 255, 255, 0.5)',
}

export const defaultPixelHomeLayout = {
  spacing: 5.05,
  dotRadius: 2.02,
  rotationDeg: 0,
  gridCols: 32,
  gridRows: 32,
  pivotGx: 15,
  pivotGy: 16,
}

function put(
  map: Map<string, HomeDotSpec>,
  gx: number,
  gy: number,
  tone: HomeDotTone,
  layer: HomeDotLayer,
) {
  if (gx < 1 || gx > 30 || gy < 1 || gy > 30) return
  map.set(`${gx},${gy}`, { gx, gy, tone, layer })
}

function fillRect(
  map: Map<string, HomeDotSpec>,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  tone: HomeDotTone,
  layer: HomeDotLayer,
) {
  for (let gy = y0; gy <= y1; gy++) {
    for (let gx = x0; gx <= x1; gx++) {
      put(map, gx, gy, tone, layer)
    }
  }
}

function miniHeart(
  map: Map<string, HomeDotSpec>,
  cx: number,
  cy: number,
  layer: HomeDotLayer,
  fill: HomeDotTone = 'heart',
  light: HomeDotTone = 'heartLight',
) {
  put(map, cx - 1, cy, light, layer)
  put(map, cx + 1, cy, fill, layer)
  put(map, cx - 1, cy + 1, fill, layer)
  put(map, cx, cy + 1, light, layer)
  put(map, cx + 1, cy + 1, fill, layer)
  put(map, cx, cy + 2, fill, layer)
}

export function buildHomeDots(): HomeDotSpec[] {
  const map = new Map<string, HomeDotSpec>()

  /* Ground + path — the life they are building */
  for (let gx = 2; gx <= 29; gx++) {
    put(map, gx, 26, gx % 3 === 0 ? 'leafDark' : 'grass', 'ground')
    put(map, gx, 27, gx % 2 === 0 ? 'grass' : 'leaf', 'ground')
  }
  put(map, 14, 26, 'path', 'ground')
  put(map, 15, 26, 'path', 'ground')
  put(map, 16, 26, 'path', 'ground')
  put(map, 17, 26, 'path', 'ground')
  put(map, 15, 27, 'path', 'ground')
  put(map, 16, 27, 'path', 'ground')
  put(map, 14, 28, 'path', 'ground')
  put(map, 17, 28, 'path', 'ground')
  put(map, 15, 28, 'path', 'ground')
  put(map, 16, 29, 'path', 'ground')

  /* Tree — growing together */
  put(map, 5, 23, 'wood', 'ground')
  put(map, 5, 24, 'wood', 'ground')
  put(map, 5, 25, 'wood', 'ground')
  put(map, 4, 20, 'leafDark', 'ground')
  put(map, 5, 20, 'leaf', 'ground')
  put(map, 6, 20, 'leaf', 'ground')
  put(map, 3, 21, 'leaf', 'ground')
  put(map, 4, 21, 'leaf', 'ground')
  put(map, 5, 21, 'leafDark', 'ground')
  put(map, 6, 21, 'leaf', 'ground')
  put(map, 7, 21, 'leaf', 'ground')
  put(map, 4, 22, 'leaf', 'ground')
  put(map, 5, 22, 'leafDark', 'ground')
  put(map, 6, 22, 'leaf', 'ground')

  /* House body */
  fillRect(map, 10, 15, 21, 25, 'wall', 'house')
  for (let gx = 10; gx <= 21; gx++) {
    put(map, gx, 25, 'wallDark', 'house')
  }
  for (let gy = 15; gy <= 25; gy++) {
    put(map, 10, gy, 'wallDark', 'house')
    put(map, 21, gy, 'wallDark', 'house')
  }

  /* Roof triangle */
  for (let gy = 9; gy <= 14; gy++) {
    const half = gy - 8
    const x0 = 16 - half
    const x1 = 15 + half
    for (let gx = x0; gx <= x1; gx++) {
      const edge = gx === x0 || gx === x1
      const light = gy <= 10 || gx - x0 < 2
      put(
        map,
        gx,
        gy,
        edge ? 'roofDark' : light ? 'roofLight' : 'roof',
        'roof',
      )
    }
  }
  fillRect(map, 9, 14, 22, 14, 'roofDark', 'roof')

  /* Chimney */
  fillRect(map, 19, 10, 21, 13, 'wallDark', 'detail')
  put(map, 19, 10, 'roofDark', 'detail')
  put(map, 20, 10, 'roof', 'detail')
  put(map, 21, 10, 'roofDark', 'detail')

  /* Heart-shaped smoke — dreams rising from home */
  miniHeart(map, 20, 6, 'sky', 'heartLight', 'heart')
  put(map, 22, 5, 'sparkle', 'sky')
  put(map, 18, 5, 'sparkle', 'sky')

  /* Gable heart window */
  put(map, 15, 12, 'heartLight', 'detail')
  put(map, 16, 12, 'heart', 'detail')
  put(map, 14, 13, 'heart', 'detail')
  put(map, 15, 13, 'glassLight', 'detail')
  put(map, 16, 13, 'glass', 'detail')
  put(map, 17, 13, 'heart', 'detail')
  put(map, 15, 14, 'heart', 'detail')
  put(map, 16, 14, 'heart', 'detail')

  /* Side windows — two lives, one house */
  fillRect(map, 12, 17, 13, 19, 'glass', 'detail')
  put(map, 12, 17, 'glassLight', 'detail')
  put(map, 13, 18, 'glassLight', 'detail')
  fillRect(map, 18, 17, 19, 19, 'glass', 'detail')
  put(map, 18, 17, 'glassLight', 'detail')
  put(map, 19, 18, 'glassLight', 'detail')

  /* Door */
  fillRect(map, 14, 21, 17, 25, 'wood', 'detail')
  put(map, 14, 21, 'gold', 'detail')
  put(map, 15, 21, 'gold', 'detail')
  put(map, 16, 21, 'gold', 'detail')
  put(map, 17, 21, 'gold', 'detail')
  put(map, 17, 23, 'gold', 'detail')

  /* Couple at the door — choosing to build it together */
  put(map, 14, 22, 'hairBoy', 'people')
  put(map, 14, 23, 'boySkin', 'people')
  put(map, 14, 24, 'shirt', 'people')
  put(map, 14, 25, 'pants', 'people')
  put(map, 15, 24, 'boySkinDark', 'people')

  put(map, 17, 22, 'hairGirl', 'people')
  put(map, 17, 23, 'girlSkin', 'people')
  put(map, 17, 24, 'dress', 'people')
  put(map, 17, 25, 'dress', 'people')
  put(map, 16, 24, 'girlSkin', 'people')

  /* Hands held in the doorway */
  put(map, 15, 24, 'boySkinDark', 'people')
  put(map, 16, 24, 'girlSkin', 'people')
  put(map, 15, 25, 'heart', 'people')
  put(map, 16, 25, 'heartLight', 'people')

  /* Paper plane + heart trail — travels still ahead */
  put(map, 3, 4, 'plane', 'sky')
  put(map, 4, 4, 'plane', 'sky')
  put(map, 5, 4, 'plane', 'sky')
  put(map, 6, 4, 'plane', 'sky')
  put(map, 7, 4, 'sparkle', 'sky')
  put(map, 4, 3, 'plane', 'sky')
  put(map, 5, 5, 'plane', 'sky')
  put(map, 8, 3, 'sparkle', 'sky')
  put(map, 9, 5, 'sparkle', 'sky')
  miniHeart(map, 11, 3, 'sky')
  put(map, 14, 4, 'gold', 'sky')
  put(map, 16, 2, 'sparkle', 'sky')
  put(map, 24, 3, 'sparkle', 'sky')
  put(map, 26, 5, 'gold', 'sky')
  put(map, 28, 3, 'sparkle', 'sky')
  put(map, 23, 8, 'sparkle', 'sky')
  put(map, 8, 8, 'gold', 'sky')
  put(map, 27, 18, 'sparkle', 'sky')
  put(map, 3, 12, 'sparkle', 'sky')

  return [...map.values()]
}

export function homeAnimationDelayMs(
  dot: HomeDotSpec,
  indexInLayer: number,
): number {
  if (dot.layer === 'ground') return 60 + indexInLayer * 16
  if (dot.layer === 'house') return 520 + indexInLayer * 12
  if (dot.layer === 'roof') return 1100 + indexInLayer * 16
  if (dot.layer === 'detail') return 1750 + indexInLayer * 22
  if (dot.layer === 'people') return 2500 + indexInLayer * 40
  return 2900 + indexInLayer * 32
}

export function sortHomeDots(dots: HomeDotSpec[]): HomeDotSpec[] {
  const order: HomeDotLayer[] = [
    'ground',
    'house',
    'roof',
    'detail',
    'people',
    'sky',
  ]
  return order.flatMap((layer) =>
    dots
      .filter((d) => d.layer === layer)
      .sort((a, b) => a.gy - b.gy || a.gx - b.gx),
  )
}
