function extractDriveFileId(url: string): string | undefined {
  const trimmed = url.trim()
  const idFromPath = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1]
  const idFromQuery = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/)?.[1]
  if (idFromPath) return idFromPath
  if (idFromQuery) return idFromQuery
  if (/^[a-zA-Z0-9_-]{10,}$/.test(trimmed) && !trimmed.startsWith('http')) {
    return trimmed
  }
  return undefined
}

/** Abre o vídeo na página do Google Drive (não embed). */
export function toDriveViewUrl(shareOrEmbedUrl: string): string {
  const trimmed = shareOrEmbedUrl.trim()
  const id = extractDriveFileId(trimmed)
  if (id) {
    return `https://drive.google.com/file/d/${id}/view`
  }
  return trimmed
}

export function isDriveVideoUrl(url: string): boolean {
  return url.includes('drive.google.com')
}

const FINAL_VIDEO_ENV = 'VITE_FINAL_VIDEO_URL'

/** URL do vídeo final: variável de ambiente (Drive) ou caminho no /public. */
export function resolveCap08VideoSrc(manifestPath: string): string | undefined {
  const override = import.meta.env[FINAL_VIDEO_ENV]
  const raw =
    typeof override === 'string' && override.trim()
      ? override.trim()
      : manifestPath

  if (!raw) return undefined

  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    return isDriveVideoUrl(raw) ? toDriveViewUrl(raw) : raw
  }
  return raw
}