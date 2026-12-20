export type PageLayout =
  | 'letter'
  | 'album'
  | 'intimate'
  | 'carousel'
  | 'featured'
  | 'proposal'
  | 'collage'
  | 'calm'
  | 'future'
  | 'closing'

export type PhotoSize = 'hero' | 'small' | 'polaroid' | 'wide'

export interface PhotoOverlay {
  slot?: string
  src?: string
  alt: string
  corner?: 'left' | 'right'
}

export interface PhotoItem {
  type: 'photo'
  /** Chave em src/data/media-manifest.ts */
  slot?: string
  /** Vazio = reserva visual para foto real */
  src?: string
  alt: string
  caption?: string
  size?: PhotoSize
  /** Sticker sobre a foto (ex.: cap. 06 — saudades) */
  overlay?: PhotoOverlay
}

export interface VideoItem {
  type: 'video'
  slot?: string
  src?: string
  poster?: string
  label?: string
  compact?: boolean
  /** Google Drive e similares — player em iframe */
  embed?: boolean
}

export interface ChapterPage {
  id: string
  chapterIndex: number
  chapterTitle: string
  dateLabel?: string
  pageHeading?: string
  paragraphs: string[]
  layout: PageLayout
  photos?: PhotoItem[]
  videos?: VideoItem[]
  video?: VideoItem
  /** Vídeo atrás da foto principal — exige senha (cap. final) */
  secretVideo?: VideoItem
  signature?: string
  showRestart?: boolean
  showSurprise?: boolean
  showSpiderDetail?: boolean
}