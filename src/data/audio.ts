export interface AudioTrackConfig {
  id: string
  /** Caminho em /public — ex.: /audio/musica-principal.mp3 */
  src: string
  /** Miniatura no player — ex.: /images/audio/capa-player.jpg */
  coverArt?: string
  title: string
  subtitle?: string
  /** Quando false, não aparece no player até você ativar */
  enabled?: boolean
}

/**
 * Trilhas do livro — troque os arquivos em public/audio/ e ajuste aqui.
 *
 * - main: trilha principal (usada no player do livro)
 * - alternate: reserva para outra música no futuro
 * - special: reserva para um capítulo ou momento especial
 */
export const audioTracks = {
  main: {
    id: 'main',
    src: '/audio/ssstik.io_1797785779107.mp3',
    coverArt: '/images/audio/capa-player.jpg',
    title: 'BB',
    subtitle: 'somos coisa de alma',
    enabled: true,
  },
  alternate: {
    id: 'alternate',
    src: '/audio/musica-alternativa.mp3',
    title: 'Trilha alternativa',
    enabled: false,
  },
  special: {
    id: 'special',
    src: '/audio/momento-especial.mp3',
    title: 'Momento especial',
    enabled: false,
  },
} satisfies Record<string, AudioTrackConfig>

/** Trilha ativa no player fixo do livro */
export const bookSoundtrackTrack = audioTracks.main