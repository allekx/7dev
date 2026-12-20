import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { createPortal } from 'react-dom'
import type { PageLayout, PhotoItem } from '../../types/book'
import './PhotoGallery.css'

interface InsetNote {
  phrase: string
  bandPx: number
  mode: 'letterbox' | 'strip'
}

interface PhotoGalleryProps {
  photos: PhotoItem[]
  layout?: PageLayout
  /** Frases usadas só onde a foto deixa faixa vazia dentro do quadro (colagem). */
  collageLoveNotes?: string[]
}

const INSET_MIN_BAND_RATIO = 0.1

function containTopBottomGap(
  naturalW: number,
  naturalH: number,
  boxW: number,
  boxH: number,
): number {
  const scale = Math.min(boxW / naturalW, boxH / naturalH)
  const drawH = naturalH * scale
  if (drawH < boxH - 0.5) return boxH - drawH
  return 0
}

function measureIntrinsicBottomStrip(img: HTMLImageElement): number {
  const nw = img.naturalWidth
  const nh = img.naturalHeight
  if (!nw || !nh) return 0

  const sampleW = Math.min(nw, 320)
  const sampleH = Math.min(nh, 420)
  const canvas = document.createElement('canvas')
  canvas.width = sampleW
  canvas.height = sampleH
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return 0

  ctx.drawImage(img, 0, 0, sampleW, sampleH)

  let stripStart = sampleH
  for (let y = sampleH - 1; y >= 0; y--) {
    const data = ctx.getImageData(0, y, sampleW, 1).data
    let sum = 0
    let sumSq = 0
    let samples = 0
    for (let x = 0; x < sampleW; x += 3) {
      const i = x * 4
      const lum = (data[i] + data[i + 1] + data[i + 2]) / 3
      sum += lum
      sumSq += lum * lum
      samples++
    }
    const mean = sum / samples
    const variance = sumSq / samples - mean * mean
    const isFlatBright = mean > 168 && variance < 220
    if (!isFlatBright) {
      stripStart = y + 1
      break
    }
  }

  if (stripStart >= sampleH) return 0
  const ratio = (sampleH - stripStart) / sampleH
  return ratio >= 0.08 ? ratio : 0
}

export function PhotoGallery({
  photos,
  layout = 'album',
  collageLoveNotes,
}: PhotoGalleryProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null)
  const [insetNotes, setInsetNotes] = useState<Record<string, InsetNote>>({})
  const phraseIndexRef = useRef(0)
  const lightboxEnabled = layout === 'collage' || layout === 'calm'
  const collageNotesEnabled =
    layout === 'collage' && Boolean(collageLoveNotes?.length)

  const onFail = useCallback((id: string) => {
    setFailed((prev) => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxPhoto(null)
  }, [])

  const evaluateInsetNote = useCallback(
    (id: string, img: HTMLImageElement) => {
      if (!collageNotesEnabled || !collageLoveNotes) return

      const run = () => {
      const frame = img.closest('.photo-gallery__frame') as HTMLElement | null
      if (!frame || !img.naturalWidth) return

      const nw = img.naturalWidth
      const nh = img.naturalHeight
      const boxW = frame.clientWidth
      const boxH = frame.clientHeight
      if (boxW < 20 || boxH < 20) return

      const letterboxGap = containTopBottomGap(nw, nh, boxW, boxH)
      const stripRatio = measureIntrinsicBottomStrip(img)
      const minBandPx = boxH * INSET_MIN_BAND_RATIO

      const hasLetterbox = letterboxGap >= minBandPx
      const stripBandPx = stripRatio * boxH
      const hasStrip = stripRatio > 0 && stripBandPx >= minBandPx

      if (!hasLetterbox && !hasStrip) return

      const mode: InsetNote['mode'] =
        hasLetterbox && letterboxGap >= stripBandPx * 0.85
          ? 'letterbox'
          : 'strip'

      const bandPx =
        mode === 'letterbox'
          ? letterboxGap
          : Math.max(stripBandPx, letterboxGap)

      setInsetNotes((prev) => {
        if (prev[id]) return prev
        const phrase =
          collageLoveNotes[phraseIndexRef.current % collageLoveNotes.length]
        phraseIndexRef.current += 1
        return {
          ...prev,
          [id]: { phrase, bandPx, mode },
        }
      })
      }

      requestAnimationFrame(run)
    },
    [collageLoveNotes, collageNotesEnabled],
  )

  const onCollageImageLoad = useCallback(
    (id: string, event: SyntheticEvent<HTMLImageElement>) => {
      evaluateInsetNote(id, event.currentTarget)
    },
    [evaluateInsetNote],
  )

  useEffect(() => {
    if (!lightboxPhoto) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [lightboxPhoto, closeLightbox])

  if (!photos.length) return null

  const showInLightbox = useCallback(
    (src: string | undefined, alt: string) => {
      if (!lightboxEnabled || !src) return
      setLightboxPhoto({ type: 'photo', src, alt })
    },
    [lightboxEnabled],
  )

  const renderCornerOverlay = (photo: PhotoItem, index: number) => {
    const overlay = photo.overlay
    if (!overlay?.src) return null
    const corner = overlay.corner ?? 'right'
    const baseTilt = corner === 'left' ? -8 : 7
    const stickerTilt = baseTilt + (index % 2 === 0 ? 2 : -2)
    const overlayAlt = overlay.alt || 'Saudades'
    const stickerClass = `photo-gallery__sticker photo-gallery__sticker--${corner}${
      lightboxEnabled ? ' photo-gallery__sticker--open' : ''
    }`
    const stickerStyle = { '--sticker-tilt': `${stickerTilt}deg` } as CSSProperties

    const stickerBody = (
      <>
        <span className="photo-gallery__sticker-tape" aria-hidden />
        <img
          className="photo-gallery__overlay"
          src={overlay.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </>
    )

    if (lightboxEnabled) {
      return (
        <button
          type="button"
          className={stickerClass}
          style={stickerStyle}
          aria-label={`Ver ${overlayAlt} em tela cheia`}
          onClick={(event) => {
            event.stopPropagation()
            showInLightbox(overlay.src, overlayAlt)
          }}
        >
          {stickerBody}
        </button>
      )
    }

    return (
      <div className={stickerClass} style={stickerStyle} aria-hidden>
        {stickerBody}
      </div>
    )
  }

  const wrapPhotoSurface = (
    photo: PhotoItem,
    surface: ReactNode,
    photoIndex: number,
  ) => {
    if (!photo.overlay?.src) return surface
    return (
      <div className="photo-gallery__picture">
        {surface}
        {renderCornerOverlay(photo, photoIndex)}
      </div>
    )
  }

  const openLightbox = (photo: PhotoItem, id: string) => {
    if (failed[id]) return
    showInLightbox(photo.src, photo.alt)
  }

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
        const inset = insetNotes[id]

        const frameClass = [
          'photo-gallery__frame',
          inset ? 'photo-gallery__frame--inset-note' : '',
          inset?.mode === 'letterbox'
            ? 'photo-gallery__frame--inset-letterbox'
            : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <figure
            key={id}
            className={`photo-gallery__item photo-gallery__item--${size}`}
            style={{ '--tilt': `${tilt}deg` } as CSSProperties}
          >
            {size !== 'wide' && size !== 'hero' ? (
              <div className="photo-gallery__tape" aria-hidden />
            ) : null}
            <div
              className={frameClass}
              style={
                inset
                  ? ({
                      '--inset-band': `${inset.bandPx}px`,
                    } as CSSProperties)
                  : undefined
              }
            >
              {showImage ? (
                wrapPhotoSurface(
                  photo,
                  lightboxEnabled ? (
                    <button
                      type="button"
                      className="photo-gallery__open"
                      onClick={() => openLightbox(photo, id)}
                      aria-label={`Ver ${photo.alt} em tela cheia`}
                    >
                      <img
                        className="photo-gallery__img"
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        sizes="(max-width: 460px) 90vw, 420px"
                        onLoad={(event) => onCollageImageLoad(id, event)}
                        onError={() => onFail(id)}
                      />
                    </button>
                  ) : (
                    <img
                      className="photo-gallery__img"
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      sizes="(max-width: 460px) 90vw, 420px"
                      onLoad={(event) => onCollageImageLoad(id, event)}
                      onError={() => onFail(id)}
                    />
                  ),
                  index,
                )
              ) : (
                <div
                  className="photo-gallery__reserved"
                  role="img"
                  aria-label={photo.alt}
                >
                  <span>{photo.caption ?? photo.alt}</span>
                </div>
              )}
              {inset ? (
                <p className="photo-gallery__inset-note" aria-hidden="true">
                  {inset.phrase}
                </p>
              ) : null}
            </div>
            {showImage && photo.caption ? (
              <figcaption className="photo-gallery__caption">
                {photo.caption}
              </figcaption>
            ) : null}
          </figure>
        )
      })}
      {lightboxPhoto
        ? createPortal(
            <div
              className="photo-lightbox"
              data-no-swipe
              role="dialog"
              aria-modal="true"
              aria-label={lightboxPhoto.alt}
              onClick={closeLightbox}
            >
              <button
                type="button"
                className="photo-lightbox__close"
                onClick={closeLightbox}
                aria-label="Fechar imagem"
              >
                ×
              </button>
              <img
                className="photo-lightbox__img"
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                draggable={false}
                onClick={(event) => event.stopPropagation()}
              />
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}