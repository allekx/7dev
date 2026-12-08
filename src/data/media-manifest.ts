/**
 * Catálogo de mídia — substitua os arquivos em /public mantendo os mesmos nomes,
 * ou altere apenas os caminhos `path` abaixo.
 *
 * Formatos recomendados: fotos .jpg / .webp (até ~1600px); vídeos .mp4 (H.264).
 */

export type MediaKind = 'image' | 'video'

export interface MediaEntry {
  kind: MediaKind
  path: string
  /** Identificação humana do espaço na página */
  role: string
  chapter?: number
}

export const mediaFiles = {
  /* Capa (reservado — ilustração do livro é CSS; use se quiser foto de fundo no futuro) */
  'capa-fundo': {
    kind: 'image',
    path: '/images/capa/fundo.jpg',
    role: 'Imagem opcional da capa (não usada na UI atual)',
    chapter: 0,
  },

  /* Capítulo 01 */
  'cap01-principal': {
    kind: 'image',
    path: '/images/capitulo-01/principal.jpg',
    role: 'Foto principal do capítulo 01',
    chapter: 1,
  },
  'cap01-secundaria-1': {
    kind: 'image',
    path: '/images/capitulo-01/secundaria-1.jpg',
    role: 'Foto secundária 01 do capítulo 01',
    chapter: 1,
  },
  'cap01-secundaria-2': {
    kind: 'image',
    path: '/images/capitulo-01/secundaria-2.jpg',
    role: 'Foto secundária 02 do capítulo 01',
    chapter: 1,
  },

  /* Capítulo 02 */
  'cap02-principal': {
    kind: 'image',
    path: '/images/capitulo-02/principal.jpg',
    role: 'Foto principal do capítulo 02',
    chapter: 2,
  },
  'cap02-detalhe': {
    kind: 'image',
    path: '/images/capitulo-02/detalhe.jpg',
    role: 'Detalhe / foto secundária do capítulo 02',
    chapter: 2,
  },

  /* Capítulo 03 */
  'cap03-memoria': {
    kind: 'image',
    path: '/images/capitulo-03/memoria-sala.jpg',
    role: 'Foto do espaço de memória (secretaria)',
    chapter: 3,
  },

  /* Capítulo 04 */
  'cap04-piquenique': {
    kind: 'image',
    path: '/images/capitulo-04/piquenique.jpg',
    role: 'Foto do piquenique',
    chapter: 4,
  },
  'cap04-aliancas': {
    kind: 'image',
    path: '/images/capitulo-04/aliancas.jpg',
    role: 'Foto das alianças',
    chapter: 4,
  },
  'cap04-pinturas': {
    kind: 'image',
    path: '/images/capitulo-04/pinturas.jpg',
    role: 'Foto das pinturas (galeria larga)',
    chapter: 4,
  },
  'cap04-video-pedido': {
    kind: 'video',
    path: '/videos/capitulo-04-pedido.mp4',
    role: 'Vídeo especial do pedido de namoro',
    chapter: 4,
  },
  'cap04-video-poster': {
    kind: 'image',
    path: '/images/capitulo-04/video-pedido-poster.jpg',
    role: 'Capa/poster do vídeo do pedido (opcional)',
    chapter: 4,
  },

  /* Capítulo 05 */
  'cap05-galeria-1': {
    kind: 'image',
    path: '/images/capitulo-05/galeria-01.jpg',
    role: 'Galeria — foto 1',
    chapter: 5,
  },
  'cap05-galeria-2': {
    kind: 'image',
    path: '/images/capitulo-05/galeria-02.jpg',
    role: 'Galeria — foto 2',
    chapter: 5,
  },
  'cap05-galeria-3': {
    kind: 'image',
    path: '/images/capitulo-05/galeria-03.jpg',
    role: 'Galeria — foto 3',
    chapter: 5,
  },
  'cap05-galeria-4': {
    kind: 'image',
    path: '/images/capitulo-05/galeria-04.jpg',
    role: 'Galeria — foto 4',
    chapter: 5,
  },
  'cap05-video-1': {
    kind: 'video',
    path: '/videos/capitulo-05-memoria-01.mp4',
    role: 'Vídeo curto 1 da colagem',
    chapter: 5,
  },
  'cap05-video-2': {
    kind: 'video',
    path: '/videos/capitulo-05-memoria-02.mp4',
    role: 'Vídeo curto 2 da colagem',
    chapter: 5,
  },

  /* Capítulo 06 */
  'cap06-nossa-foto': {
    kind: 'image',
    path: '/images/capitulo-06/nossa-foto.jpg',
    role: 'Foto principal — uma fotografia nossa',
    chapter: 6,
  },

  /* Capítulo 07 */
  'cap07-planos': {
    kind: 'image',
    path: '/images/capitulo-07/planos.jpg',
    role: 'Foto principal — planos para o futuro',
    chapter: 7,
  },
  'cap07-viagens': {
    kind: 'image',
    path: '/images/capitulo-07/viagens.jpg',
    role: 'Foto secundária — viagens',
    chapter: 7,
  },
  'cap07-casa': {
    kind: 'image',
    path: '/images/capitulo-07/casa.jpg',
    role: 'Foto secundária — casa',
    chapter: 7,
  },

  /* Capítulo 08 */
  'cap08-principal': {
    kind: 'image',
    path: '/images/capitulo-08/principal.jpg',
    role: 'Fotografia principal da página final',
    chapter: 8,
  },
} as const satisfies Record<string, MediaEntry>

export type MediaFileKey = keyof typeof mediaFiles

/** Lista para checklist de publicação */
export function listMediaForPublication() {
  return Object.entries(mediaFiles).map(([key, entry]) => ({
    id: key,
    ...entry,
  }))
}