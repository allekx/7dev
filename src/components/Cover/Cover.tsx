import { useEffect, useState } from 'react'
import { useBookAudio } from '../../context/BookAudioContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { BookMusicPlayer } from '../media/BookMusicPlayer'
import './Cover.css'

const HINT_DELAY_MS = 2000

function CoverTapHint({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <span
      className={`cover__tap-hint${reducedMotion ? ' cover__tap-hint--still' : ''}`}
      aria-hidden
    >
      👆
    </span>
  )
}

const coverArtSrc = '/images/capa/capa.jpg'

interface CoverProps {
  onOpen: () => void
  isExiting: boolean
}

export function Cover({ onOpen, isExiting }: CoverProps) {
  const { startPlayback } = useBookAudio()
  const reducedMotion = usePrefersReducedMotion()
  const [showTapHint, setShowTapHint] = useState(false)

  useEffect(() => {
    if (isExiting) {
      setShowTapHint(false)
      return
    }
    const timer = window.setTimeout(() => setShowTapHint(true), HINT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [isExiting])

  const handleOpen = () => {
    setShowTapHint(false)
    startPlayback()
    onOpen()
  }

  return (
    <div
      className={`cover-scene${isExiting ? ' cover-scene--exiting' : ''}`}
      role="presentation"
    >
      <div className="cover-scene__backdrop" aria-hidden>
        <img
          className="cover-scene__backdrop-img"
          src={coverArtSrc}
          alt=""
          draggable={false}
          decoding="async"
        />
      </div>
      <div className="cover-scene__glass" aria-hidden />
      <div className="cover-scene__ambient" aria-hidden />

      <main className="cover">
        <article className="cover__book" aria-hidden>
          <div className="cover__book-spine" />
          <div className="cover__book-face">
            <img
              className="cover__book-art"
              src={coverArtSrc}
              alt=""
              draggable={false}
              decoding="async"
            />
            <div className="cover__book-ornament cover__book-ornament--top" />
            <p className="cover__book-label">nossa história</p>
            <div className="cover__book-ornament cover__book-ornament--bottom" />
          </div>
        </article>

        <header className="cover__copy">
          <p className="cover__kicker">Para Anne Gabrielly</p>
        </header>

        <div className="cover__cta-wrap">
          <button
            type="button"
            className="cover__cta"
            onClick={handleOpen}
            disabled={isExiting}
          >
            Abrir nossa história
          </button>
          {showTapHint && !isExiting ? (
            <>
              <CoverTapHint reducedMotion={reducedMotion} />
              <span className="sr-only" aria-live="polite">
                Toque em Abrir nossa história para começar
              </span>
            </>
          ) : null}
        </div>

        <BookMusicPlayer variant="cover" />
      </main>
    </div>
  )
}