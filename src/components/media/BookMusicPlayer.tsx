import type { CSSProperties } from 'react'
import { useBookAudio } from '../../context/BookAudioContext'
import './BookMusicPlayer.css'

interface BookMusicPlayerProps {
  /** Capa: layout um pouco mais compacto */
  variant?: 'book' | 'cover'
}

export function BookMusicPlayer({ variant = 'book' }: BookMusicPlayerProps) {
  const { track, status, volume, isPlaying, canPlay, togglePlay, startPlayback, setVolume } =
    useBookAudio()

  const disabled = status === 'unavailable' || status === 'loading'
  const statusLabel =
    status === 'unavailable'
      ? 'Coloque o arquivo em public/audio/musica-principal.mp3'
      : status === 'loading'
        ? 'Carregando trilha…'
        : isPlaying
          ? 'Tocando'
          : status === 'paused'
            ? 'Pausada'
            : 'Pronta para tocar'

  return (
    <div
      className={`book-music book-music--${variant}${disabled ? ' book-music--disabled' : ''}`}
      role="region"
      aria-label="Trilha sonora do livro"
    >
      <button
        type="button"
        className={`book-music__play${isPlaying ? ' book-music__play--active' : ''}`}
        onClick={() => (isPlaying ? togglePlay() : startPlayback())}
        disabled={disabled}
        aria-label={isPlaying ? 'Pausar trilha' : 'Tocar trilha'}
        aria-pressed={isPlaying}
      >
        <span className="book-music__art" aria-hidden>
          {track.coverArt ? (
            <img
              className="book-music__cover"
              src={track.coverArt}
              alt=""
              draggable={false}
              decoding="async"
            />
          ) : null}
          <span className="book-music__glyph">
            {isPlaying ? <PlayingGlyph /> : <PausedGlyph />}
          </span>
        </span>
      </button>

      <div className="book-music__meta">
        <span className="book-music__title">{track.title}</span>
        <span className="book-music__sub">
          {status === 'unavailable'
            ? 'Áudio em breve'
            : (track.subtitle ?? statusLabel)}
        </span>
        <span className="sr-only">{statusLabel}</span>
      </div>

      <label className="book-music__volume">
        <span className="sr-only">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={volume}
          disabled={!canPlay}
          onChange={(event) => setVolume(Number(event.target.value))}
          className="book-music__slider"
          style={{ '--vol': volume * 100 } as CSSProperties}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(volume * 100)}
        />
      </label>
    </div>
  )
}

function PausedGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="book-music__icon">
      <path d="M9 7.5v9M15 7.5v9" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function PlayingGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="book-music__icon book-music__icon--bars">
      <rect className="book-music__bar book-music__bar--1" x="7" y="9" width="1.6" height="6" rx="0.8" />
      <rect className="book-music__bar book-music__bar--2" x="11.2" y="7" width="1.6" height="10" rx="0.8" />
      <rect className="book-music__bar book-music__bar--3" x="15.4" y="10" width="1.6" height="5" rx="0.8" />
    </svg>
  )
}