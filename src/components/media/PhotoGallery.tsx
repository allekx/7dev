import { useCallback, useState, type CSSProperties } from 'react'
import type { PageLayout, PhotoItem } from '../../types/book'
import './PhotoGallery.css'

interface PhotoGalleryProps {
  photos: PhotoItem[]
  layout?: PageLayout
}

export function PhotoGallery({ photos, layout = 'album' }: PhotoGalleryProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({})

  const onFail = useCallback((id: string) => {
    setFailed((prev) => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  if (!photos.length) return null

  return (
    <div
      className={`photo-gallery photo-gallery--${layout}`}
      role="group"
      aria-label="Fotografias"
    >
      {photos.map((photo, index) => {
        const size = photo.size ?? 'small'
        const tilt = (index % 2 === 0 ? -1 : 1) * (size === 'hero' ? 0.5 : 2.2)
        const id = photo.slot ?? `${photo.src}-${index}`
        const showImage = photo.src && !failed[id]

        return (
          <figure
            key={id}
            className={`photo-gallery__item photo-gallery__item--${size}`}
            style={{ '--tilt': `${tilt}deg` } as CSSProperties}
          >
            {size !== 'wide' && size !== 'hero' ? (
              <div className="photo-gallery__tape" aria-hidden />
            ) : null}
            <div className="photo-gallery__frame">
              {showImage ? (
                <img
                  className="photo-gallery__img"
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  sizes="(max-width: 460px) 90vw, 420px"
                  onError={() => onFail(id)}
                />
              ) : (
                <div
                  className="photo-gallery__reserved"
                  role="img"
                  aria-label={photo.alt}
                >
                  <span>{photo.caption ?? photo.alt}</span>
                </div>
              )}
            </div>
            {showImage && photo.caption ? (
              <figcaption className="photo-gallery__caption">
                {photo.caption}
              </figcaption>
            ) : null}
          </figure>
        )
      })}
    </div>
  )
}