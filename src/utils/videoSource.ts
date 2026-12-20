/** Converte link de compartilhamento do Drive no embed /preview (player no iframe). */
export function toDriveEmbedUrl(shareOrEmbedUrl: string): string {
  const trimmed = shareOrEmbedUrl.trim()
  const idFromPath = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1]
  const idFromQuery = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/)?.[1]
  const id = idFromPath ?? idFromQuery ?? trimmed
  if (/^[a-zA-Z0-9_-]{10,}$/.test(id) && !trimmed.startsWith('http')) {
    return `https://drive.google.com/file/d/${id}/preview`
  }
  if (trimmed.includes('drive.google.com') && trimmed.includes('/preview')) {
    return trimmed
  }
  if (idFromPath) {
    return `https://drive.google.com/file/d/${idFromPath}/preview`
  }
  return trimmed
}

export function isDriveVideoUrl(url: string): boolean {
  return url.includes('drive.google.com')
}

export function shouldEmbedVideo(url: string): boolean {
  return isDriveVideoUrl(url)
}

const FINAL_VIDEO_ENV = 'VITE_FINAL_VIDEO_URL'

/** URL do vídeo final: variável de ambiente (Drive/CDN) ou arquivo em /public. */
export function resolveCap08VideoSrc(manifestPath: string): string | undefined {
  const override = import.meta.env[FINAL_VIDEO_ENV]
  if (typeof override === 'string' && override.trim()) {
    const raw = override.trim()
    return shouldEmbedVideo(raw) || raw.includes('/d/')
      ? toDriveEmbedUrl(raw)
      : raw
  }
  if (manifestPath.startsWith('http://') || manifestPath.startsWith('https://')) {
    return shouldEmbedVideo(manifestPath)
      ? toDriveEmbedUrl(manifestPath)
      : manifestPath
  }
  return manifestPath || undefined
}