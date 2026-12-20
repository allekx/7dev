import type { PhotoItem, PhotoSize, VideoItem } from '../types/book'
import {
  resolveCap08VideoSrc,
  shouldEmbedVideo,
} from '../utils/videoSource'
import { mediaFiles, type MediaEntry, type MediaFileKey } from './media-manifest'

export function mediaPhoto(
  key: MediaFileKey,
  options: {
    alt: string
    caption?: string
    size?: PhotoSize
    overlayKey?: MediaFileKey
    overlayCorner?: 'left' | 'right'
    overlayAlt?: string
  },
): PhotoItem {
  const entry = mediaFiles[key]
  if (entry.kind !== 'image') {
    throw new Error(`${key} não é uma imagem no manifesto`)
  }

  let overlay: PhotoItem['overlay']
  if (options.overlayKey) {
    const overlayEntry = mediaFiles[options.overlayKey]
    if (overlayEntry.kind !== 'image') {
      throw new Error(`${options.overlayKey} não é uma imagem no manifesto`)
    }
    overlay = {
      slot: options.overlayKey,
      src: overlayEntry.path,
      alt: options.overlayAlt ?? 'Saudades',
      corner: options.overlayCorner ?? 'right',
    }
  }

  return {
    type: 'photo',
    slot: key,
    src: entry.path,
    alt: options.alt,
    caption: options.caption,
    size: options.size,
    overlay,
  }
}

export function mediaVideo(
  key: MediaFileKey,
  options: {
    label?: string
    compact?: boolean
    posterKey?: MediaFileKey
  } = {},
): VideoItem {
  const entry: MediaEntry = mediaFiles[key]
  if (entry.kind !== 'video') {
    throw new Error(`${key} não é um vídeo no manifesto`)
  }
  const src =
    key === 'cap08-video-surpresa'
      ? resolveCap08VideoSrc(entry.path)
      : entry.path

  return {
    type: 'video',
    slot: key,
    src,
    embed: src ? shouldEmbedVideo(src) : undefined,
    poster:
      options.posterKey && mediaFiles[options.posterKey].kind === 'image'
        ? mediaFiles[options.posterKey].path
        : undefined,
    label: options.label,
    compact: options.compact,
  }
}