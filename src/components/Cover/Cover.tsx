import { BookMusicPlayer } from '../media/BookMusicPlayer'
import './Cover.css'

interface CoverProps {
  onOpen: () => void
  isExiting: boolean
}

export function Cover({ onOpen, isExiting }: CoverProps) {
  return (
    <div
      className={`cover-scene${isExiting ? ' cover-scene--exiting' : ''}`}
      role="presentation"
    >
      <div className="cover-scene__ambient" aria-hidden />

      <main className="cover">
        <article className="cover__book" aria-hidden>
          <div className="cover__book-spine" />
          <div className="cover__book-face">
            <div className="cover__book-ornament cover__book-ornament--top" />
            <p className="cover__book-label">nossa história</p>
            <div className="cover__book-ornament cover__book-ornament--bottom" />
          </div>
        </article>

        <header className="cover__copy">
          <p className="cover__kicker">Para Anne Gabrielly</p>
          <h1 className="cover__title">Olha só onde a gente chegou...</h1>
          <p className="cover__subtitle">Uma história nossa</p>
        </header>

        <button
          type="button"
          className="cover__cta"
          onClick={onOpen}
          disabled={isExiting}
        >
          Abrir nossa história
        </button>

        <BookMusicPlayer variant="cover" />
      </main>
    </div>
  )
}