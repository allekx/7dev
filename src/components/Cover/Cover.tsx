import { useBookAudio } from '../../context/BookAudioContext'
import { BookMusicPlayer } from '../media/BookMusicPlayer'
import './Cover.css'

const coverArtSrc = '/images/capa/capa.jpg'

interface CoverProps {
  onOpen: () => void
  isExiting: boolean
}

export function Cover({ onOpen, isExiting }: CoverProps) {
  const { startPlayback } = useBookAudio()

  const handleOpen = () => {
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

        <button
          type="button"
          className="cover__cta"
          onClick={handleOpen}
          disabled={isExiting}
        >
          Abrir nossa história
        </button>

        <BookMusicPlayer variant="cover" />
      </main>
    </div>
  )
}