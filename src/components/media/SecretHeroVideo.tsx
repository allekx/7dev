import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react'
import { createPortal } from 'react-dom'
import type { PageLayout, PhotoItem, VideoItem } from '../../types/book'
import { matchesFinalSurprisePin } from '../../utils/finalSurprisePin'
import './PhotoGallery.css'
import './SecretHeroVideo.css'

interface SecretHeroVideoProps {
  photo: PhotoItem
  video: VideoItem
  layout?: PageLayout
}

export function SecretHeroVideo({
  photo,
  video,
  layout = 'closing',
}: SecretHeroVideoProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const [pinOpen, setPinOpen] = useState(false)
  const [prepOpen, setPrepOpen] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState(false)
  const pinInputRef = useRef<HTMLInputElement>(null)

  const showImage = Boolean(photo.src) && !imageFailed
  const videoUrl = video.src

  const closePin = useCallback(() => {
    setPinOpen(false)
    setPin('')
    setPinError(false)
  }, [])

  const closePrep = useCallback(() => {
    setPrepOpen(false)
  }, [])

  const openPrepAfterPin = useCallback(() => {
    closePin()
    setPrepOpen(true)
  }, [closePin])

  const goToVideo = useCallback(() => {
    if (!videoUrl) return
    window.location.assign(videoUrl)
  }, [videoUrl])

  const submitPin = useCallback(
    (event?: FormEvent) => {
      event?.preventDefault()
      if (matchesFinalSurprisePin(pin)) {
        openPrepAfterPin()
      } else {
        setPinError(true)
      }
    },
    [pin, openPrepAfterPin],
  )

  useEffect(() => {
    if (!pinOpen) return
    const focusTimer = window.setTimeout(() => pinInputRef.current?.focus(), 50)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePin()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
    }
  }, [pinOpen, closePin])

  useEffect(() => {
    if (!prepOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePrep()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prepOpen, closePrep])

  const tilt = 0.5

  return (
    <div
      className={`photo-gallery photo-gallery--${layout} secret-hero-video`}
      role="group"
      aria-label="Fotografia com surpresa"
    >
      <figure
        className="photo-gallery__item photo-gallery__item--hero"
        style={{ '--tilt': `${tilt}deg` } as CSSProperties}
      >
        <div className="photo-gallery__frame secret-hero-video__frame">
          {showImage ? (
            <>
              <img
                className="photo-gallery__img"
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                sizes="(max-width: 460px) 90vw, 420px"
                onError={() => setImageFailed(true)}
              />
              <button
                type="button"
                className="secret-hero-video__play"
                onClick={() => setPinOpen(true)}
                aria-label="Reproduzir surpresa em vídeo"
              >
                <span className="secret-hero-video__play-icon" aria-hidden>
                  ▶
                </span>
              </button>
            </>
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
        {photo.caption ? (
          <figcaption className="photo-gallery__caption">{photo.caption}</figcaption>
        ) : null}
      </figure>

      {pinOpen
        ? createPortal(
            <div
              className="secret-pin-overlay"
              data-no-swipe
              role="presentation"
              onClick={closePin}
            >
              <div
                className="secret-pin"
                role="dialog"
                aria-modal="true"
                aria-labelledby="secret-pin-title"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="secret-pin__close"
                  onClick={closePin}
                  aria-label="Fechar"
                >
                  ×
                </button>
                <p id="secret-pin-title" className="secret-pin__title">
                  Senha
                </p>
                <p className="secret-pin__hint">4 números</p>
                <form className="secret-pin__form" onSubmit={submitPin}>
                  <input
                    ref={pinInputRef}
                    className={`secret-pin__input${pinError ? ' secret-pin__input--error' : ''}`}
                    type="password"
                    inputMode="numeric"
                    pattern="\d{4}"
                    maxLength={4}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="••••"
                    value={pin}
                    aria-invalid={pinError}
                    aria-describedby={pinError ? 'secret-pin-error' : undefined}
                    onChange={(event) => {
                      const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
                      setPin(digits)
                      if (pinError) setPinError(false)
                    }}
                  />
                  {pinError ? (
                    <p id="secret-pin-error" className="secret-pin__error" role="alert">
                      Senha incorreta. Tente de novo.
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className="secret-pin__submit"
                    disabled={pin.length !== 4}
                  >
                    Continuar
                  </button>
                </form>
              </div>
            </div>,
            document.body,
          )
        : null}

      {prepOpen
        ? createPortal(
            <div
              className="secret-pin-overlay"
              data-no-swipe
              role="presentation"
              onClick={closePrep}
            >
              <div
                className="secret-video-prep"
                role="dialog"
                aria-modal="true"
                aria-labelledby="secret-video-prep-title"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="secret-pin__close"
                  onClick={closePrep}
                  aria-label="Fechar"
                >
                  ×
                </button>
                {videoUrl ? (
                  <>
                    <div className="secret-video-prep__icon" aria-hidden>
                      <span className="secret-video-prep__phone" />
                      <span className="secret-video-prep__rotate">↻</span>
                    </div>
                    <p id="secret-video-prep-title" className="secret-video-prep__lead">
                      Vire o celular na horizontal para assistir.
                    </p>
                    <p className="secret-video-prep__hint">
                      Use fones de ouvido para uma experiência melhor.
                    </p>
                    <button
                      type="button"
                      className="secret-video-prep__start"
                      onClick={goToVideo}
                    >
                      Assistir
                    </button>
                  </>
                ) : (
                  <p className="secret-video-prep__hint" role="status">
                    O vídeo será adicionado em breve.
                  </p>
                )}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}