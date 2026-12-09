import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { bookSoundtrackTrack, type AudioTrackConfig } from '../data/audio'

export type PlaybackStatus = 'idle' | 'loading' | 'ready' | 'playing' | 'paused' | 'unavailable'

interface BookAudioContextValue {
  track: AudioTrackConfig
  status: PlaybackStatus
  volume: number
  isPlaying: boolean
  canPlay: boolean
  togglePlay: () => void
  setVolume: (value: number) => void
}

const BookAudioContext = createContext<BookAudioContextValue | null>(null)

const VOLUME_STORAGE_KEY = '7dez-book-volume-v2'
const DEFAULT_VOLUME = 0.3

function readStoredVolume() {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY)
    if (raw === null) return DEFAULT_VOLUME
    const value = Number(raw)
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : DEFAULT_VOLUME
  } catch {
    return DEFAULT_VOLUME
  }
}

async function tryPlay(audio: HTMLAudioElement) {
  try {
    await audio.play()
  } catch {
    /* autoplay bloqueado até o usuário interagir */
  }
}

export function BookAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const track = bookSoundtrackTrack
  const [status, setStatus] = useState<PlaybackStatus>('loading')
  const [volume, setVolumeState] = useState(readStoredVolume)

  const isPlaying = status === 'playing'
  const canPlay = status === 'ready' || status === 'playing' || status === 'paused'

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio

    const onCanPlay = () => {
      setStatus((prev) =>
        prev === 'playing' ? 'playing' : prev === 'paused' ? 'paused' : 'ready',
      )
      void tryPlay(audio)
    }
    const onPlaying = () => setStatus('playing')
    const onPause = () =>
      setStatus((prev) => (prev === 'unavailable' ? prev : 'paused'))
    const onError = () => setStatus('unavailable')
    const onEnded = () => setStatus('paused')

    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('ended', onEnded)

    audio.src = track.src
    audio.load()

    return () => {
      audio.pause()
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('ended', onEnded)
      audioRef.current = null
    }
  }, [track.src])

  useEffect(() => {
    const onGesture = () => {
      const audio = audioRef.current
      if (!audio) return
      if (audio.paused) void tryPlay(audio)
    }
    window.addEventListener('pointerdown', onGesture, { once: true })
    return () => window.removeEventListener('pointerdown', onGesture)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(volume))
    } catch {
      /* storage opcional */
    }
  }, [volume])

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || status === 'unavailable' || status === 'loading') return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setStatus('paused')
      }
    } else {
      audio.pause()
    }
  }, [status])

  const setVolume = useCallback((value: number) => {
    setVolumeState(Math.min(1, Math.max(0, value)))
  }, [])

  const value = useMemo(
    () => ({
      track,
      status,
      volume,
      isPlaying,
      canPlay,
      togglePlay,
      setVolume,
    }),
    [track, status, volume, isPlaying, canPlay, togglePlay, setVolume],
  )

  return (
    <BookAudioContext.Provider value={value}>{children}</BookAudioContext.Provider>
  )
}

export function useBookAudio() {
  const ctx = useContext(BookAudioContext)
  if (!ctx) {
    throw new Error('useBookAudio must be used within BookAudioProvider')
  }
  return ctx
}