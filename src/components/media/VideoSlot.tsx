import { useState } from 'react'
import type { VideoItem } from '../../types/book'
import './VideoSlot.css'

interface VideoSlotProps {
  video?: VideoItem
}

export function VideoSlot({ video }: VideoSlotProps) {
  const [unavailable, setUnavailable] = useState(false)

  if (!video) return null

  const showPlayer = Boolean(video.src) && !unavailable

  if (showPlayer) {
    return (
      <div className="video-slot">
        <video
          className="video-slot__player"
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          onError={() => setUnavailable(true)}
        >
          <track kind="captions" />
        </video>
      </div>
    )
  }

  return (
    <div
      className={`video-slot video-slot--placeholder${video.compact ? ' video-slot--compact' : ''}`}
      role="status"
    >
      <div className="video-slot__frame">
        <span className="video-slot__icon" aria-hidden>
          ▶
        </span>
      </div>
      <p className="video-slot__label">{video.label ?? 'Espaço para vídeo'}</p>
    </div>
  )
}