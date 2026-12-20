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

export interface PhotoItem {
  type: 'photo'
  /** Chave em src/data/media-manifest.ts */
  slot?: string
  /** Vazio = reserva visual para foto real */
  src?: string
  alt: string
  caption?: string
  size?: PhotoSize
}

export interface VideoItem {
  type: 'video'
  slot?: string
  src?: string
  poster?: string
  label?: string
  compact?: boolean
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
  signature?: string
  showRestart?: boolean
  showSurprise?: boolean
  showSpiderDetail?: boolean
}