import type { ChapterPage } from '../types/book'

export type DoodleCorner = 'tl' | 'tr' | 'bl' | 'br'

export type DoodleSize = 'sm' | 'md' | 'lg'

export interface PageDoodle {
  src: string
  corner: DoodleCorner
  size: DoodleSize
  rotate?: number
}

/** Ícones fofos — arquivos em public/images/decor/ */
export const doodleAssets = {
  tulips: '/images/decor/spider-kitty-tulips.png',
  kissScene: '/images/decor/spider-kiss-scene.png',
  kissPose: '/images/decor/spider-kitty-pose.png',
  couple: '/images/decor/spider-couple.png',
} as const

const byPageId: Record<string, PageDoodle[]> = {
  'c1-texto': [{ src: doodleAssets.couple, corner: 'bl', size: 'sm', rotate: -6 }],
  'c1-album': [{ src: doodleAssets.tulips, corner: 'tr', size: 'md', rotate: 4 }],
  'c2-texto': [{ src: doodleAssets.kissPose, corner: 'tr', size: 'sm', rotate: 8 }],
  'c2-foto': [{ src: doodleAssets.couple, corner: 'bl', size: 'md', rotate: -4 }],
  'c3-texto': [
    { src: doodleAssets.kissScene, corner: 'tr', size: 'lg', rotate: 3 },
    { src: doodleAssets.kissPose, corner: 'bl', size: 'sm', rotate: -10 },
  ],
  'c3-memoria': [{ src: doodleAssets.tulips, corner: 'br', size: 'md', rotate: -5 }],
  'c4-texto': [{ src: doodleAssets.tulips, corner: 'tr', size: 'sm', rotate: 5 }],
  'c4-pedido': [{ src: doodleAssets.couple, corner: 'bl', size: 'md', rotate: -7 }],
  'c4-video': [{ src: doodleAssets.kissPose, corner: 'tl', size: 'sm', rotate: -8 }],
  'c5-colagem': [{ src: doodleAssets.couple, corner: 'tr', size: 'sm', rotate: 6 }],
  'c5-album': [{ src: doodleAssets.tulips, corner: 'bl', size: 'md', rotate: -3 }],
  'c5-videos': [{ src: doodleAssets.kissScene, corner: 'br', size: 'sm', rotate: 4 }],
  'c6-texto': [{ src: doodleAssets.kissPose, corner: 'bl', size: 'sm', rotate: -6 }],
  'c6-foto': [{ src: doodleAssets.couple, corner: 'tr', size: 'md', rotate: 5 }],
  'c7-texto': [{ src: doodleAssets.tulips, corner: 'tr', size: 'sm', rotate: 4 }],
  'c7-planos': [{ src: doodleAssets.couple, corner: 'bl', size: 'md', rotate: -5 }],
  'c8-texto': [
    { src: doodleAssets.kissScene, corner: 'tr', size: 'lg', rotate: 2 },
    { src: doodleAssets.tulips, corner: 'bl', size: 'sm', rotate: -8 },
  ],
  'c8-final': [
    { src: doodleAssets.kissPose, corner: 'tr', size: 'md', rotate: 6 },
    { src: doodleAssets.couple, corner: 'bl', size: 'sm', rotate: -4 },
  ],
}

export function getPageDoodles(page: Pick<ChapterPage, 'id'>): PageDoodle[] {
  return byPageId[page.id] ?? []
}