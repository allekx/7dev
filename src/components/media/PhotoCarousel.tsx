import { useCallback, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { PhotoItem } from '../../types/book'
import './PhotoCarousel.css'

interface PhotoCarouselProps {
  photos: PhotoItem[]
}

const TRANSITION_MS = 520
const TAP_HINT_DELAY_MS = 2000

export function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [animTick, setAnimTick] = useState(0)
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  const [tapHintReady, setTapHintReady] = useState(false)
  const [tapHintDismissed, setTapHintDismissed] = useState(false)
  const busy = useRef(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setTapHintReady(true), TAP_HINT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  const count = photos.length
  const photo = photos[index]
  const id = photo.slot ?? `${photo.src ?? 'slide'}-${index}`
  const showImage = Boolean(photo.src) && !failed[id]

  const reveal = useCallback(
    (next: number) => {
      if (busy.current || next === index || next < 0 || next >= count) return
      setTapHintDismissed(true)
      busy.current = true
      setIndex(next)
      setAnimTick((value) => value + 1)
      window.setTimeout(() => {
        busy.current = false
      }, TRANSITION_MS)
    },
    [count, index],
  )

  const goNext = useCallback(() => {
    setTapHintDismissed(true)
    if (count <= 1) return
    reveal((index + 1) % count)
  }, [count, index, reveal])

  const showTapHint = tapHintReady && !tapHintDismissed

  const onFail = useCallback((photoId: string) => {
    setFailed((prev) => (prev[photoId] ? prev : { ...prev, [photoId]: true }))
  }, [])

  return (
    <section
      className="photo-carousel"
      aria-roledescription="carrossel"
      aria-label="Fotografias — toque na imagem para avançar"
    >
      <button
        type="button"
        className="photo-carousel__tap"
        onClick={goNext}
        aria-label={`Próxima foto. Agora ${index + 1} de ${count}`}
      >
        <span key={`pulse-${animTick}`} className="photo-carousel__pulse" aria-hidden />

        <div key={`frame-${animTick}`} className="photo-carousel__frame">
          {showTapHint ? (
            <span
              className={`photo-carousel__tap-hint${reducedMotion ? ' photo-carousel__tap-hint--still' : ''}`}
              aria-hidden
            >
              👆
            </span>
          ) : null}
          {showImage ? (
            <>
              <img
                className="photo-carousel__img photo-carousel__img--backdrop"
                src={photo.src}
                alt=""
                aria-hidden
                loading="eager"
                decoding="async"
                draggable={false}
              />
              <span className="photo-carousel__backdrop-veil" aria-hidden />
              <img
                className="photo-carousel__img photo-carousel__img--main"
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                decoding="async"
                draggable={false}
                onError={() => onFail(id)}
              />
            </>
          ) : (
            <div
              className="photo-carousel__reserved"
              role="img"
              aria-label={photo.alt}
            >
              <span>{photo.caption ?? photo.alt}</span>
            </div>
          )}
        </div>

        <span className="photo-carousel__hint">Toque na foto</span>
      </button>

      <p className="photo-carousel__counter" aria-live="polite">
        {index + 1} / {count}
      </p>

      <div className="photo-carousel__dots" role="tablist" aria-label="Ir para foto">
        {photos.map((item, i) => (
          <button
            key={item.slot ?? i}
            type="button"
            role="tab"
            className={`photo-carousel__dot${i === index ? ' photo-carousel__dot--active' : ''}`}
            aria-selected={i === index}
            aria-label={`Foto ${i + 1}`}
            onClick={() => reveal(i)}
          />
        ))}
      </div>
    </section>
  )
}