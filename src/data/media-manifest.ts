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
  'capa-livro': {
    kind: 'image',
    path: '/images/capa/capa.jpg',
    role: 'Arte na miniatura do livro (tela de capa)',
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
  'cap02-slide-01': {
    kind: 'image',
    path: '/images/capitulo-02/01.jpeg',
    role: 'Carrossel — foto 1',
    chapter: 2,
  },
  'cap02-slide-02': {
    kind: 'image',
    path: '/images/capitulo-02/02.jpeg',
    role: 'Carrossel — foto 2',
    chapter: 2,
  },
  'cap02-slide-03': {
    kind: 'image',
    path: '/images/capitulo-02/03.jpeg',
    role: 'Carrossel — foto 3',
    chapter: 2,
  },
  'cap02-slide-04': {
    kind: 'image',
    path: '/images/capitulo-02/04.jpeg',
    role: 'Carrossel — foto 4',
    chapter: 2,
  },
  'cap02-slide-05': {
    kind: 'image',
    path: '/images/capitulo-02/05.jpeg',
    role: 'Carrossel — foto 5',
    chapter: 2,
  },
  'cap02-slide-06': {
    kind: 'image',
    path: '/images/capitulo-02/06.jpeg',
    role: 'Carrossel — foto 6',
    chapter: 2,
  },
  'cap02-slide-07': {
    kind: 'image',
    path: '/images/capitulo-02/07.jpeg',
    role: 'Carrossel — foto 7',
    chapter: 2,
  },
  'cap02-slide-08': {
    kind: 'image',
    path: '/images/capitulo-02/08.jpeg',
    role: 'Carrossel — foto 8',
    chapter: 2,
  },

  /* Capítulo 03 */
  'cap03-memoria': {
    kind: 'image',
    path: '/images/capitulo-03/beijo-aranha.jpg',
    role: 'Foto do beijo aranha',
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
  'cap04-slide-01': {
    kind: 'image',
    path: '/images/capitulo-04/01.jpeg',
    role: 'Pedido — foto 1',
    chapter: 4,
  },
  'cap04-slide-02': {
    kind: 'image',
    path: '/images/capitulo-04/02.jpeg',
    role: 'Pedido — foto 2',
    chapter: 4,
  },
  'cap04-slide-03': {
    kind: 'image',
    path: '/images/capitulo-04/03.jpeg',
    role: 'Pedido — foto 3',
    chapter: 4,
  },
  'cap04-slide-04': {
    kind: 'image',
    path: '/images/capitulo-04/04.jpeg',
    role: 'Pedido — foto 4',
    chapter: 4,
  },
  'cap04-slide-05': {
    kind: 'image',
    path: '/images/capitulo-04/05.jpeg',
    role: 'Pedido — foto 5',
    chapter: 4,
  },
  'cap04-slide-06': {
    kind: 'image',
    path: '/images/capitulo-04/06.jpeg',
    role: 'Pedido — foto 6',
    chapter: 4,
  },
  'cap04-slide-07': {
    kind: 'image',
    path: '/images/capitulo-04/07.jpeg',
    role: 'Pedido — foto 7',
    chapter: 4,
  },
  'cap04-slide-08': {
    kind: 'image',
    path: '/images/capitulo-04/08.jpeg',
    role: 'Pedido — foto 8',
    chapter: 4,
  },
  'cap04-slide-09': {
    kind: 'image',
    path: '/images/capitulo-04/09.jpeg',
    role: 'Pedido — foto 9',
    chapter: 4,
  },
  'cap04-slide-10': {
    kind: 'image',
    path: '/images/capitulo-04/10.jpeg',
    role: 'Pedido — foto 10',
    chapter: 4,
  },
  'cap04-slide-11': {
    kind: 'image',
    path: '/images/capitulo-04/11.jpeg',
    role: 'Pedido — foto 11',
    chapter: 4,
  },

  /* Capítulo 05 */
  'cap05-galeria-01': {
    kind: 'image',
    path: '/images/capitulo-05/01.jpeg',
    role: 'Galeria — foto 1',
    chapter: 5,
  },
  'cap05-galeria-02': {
    kind: 'image',
    path: '/images/capitulo-05/02.jpeg',
    role: 'Galeria — foto 2',
    chapter: 5,
  },
  'cap05-galeria-03': {
    kind: 'image',
    path: '/images/capitulo-05/03.jpeg',
    role: 'Galeria — foto 3',
    chapter: 5,
  },
  'cap05-galeria-04': {
    kind: 'image',
    path: '/images/capitulo-05/04.jpeg',
    role: 'Galeria — foto 4',
    chapter: 5,
  },
  'cap05-galeria-05': {
    kind: 'image',
    path: '/images/capitulo-05/05.jpeg',
    role: 'Galeria — foto 5',
    chapter: 5,
  },
  'cap05-galeria-06': {
    kind: 'image',
    path: '/images/capitulo-05/06.jpeg',
    role: 'Galeria — foto 6',
    chapter: 5,
  },
  'cap05-galeria-07': {
    kind: 'image',
    path: '/images/capitulo-05/07.jpeg',
    role: 'Galeria — foto 7',
    chapter: 5,
  },
  'cap05-galeria-08': {
    kind: 'image',
    path: '/images/capitulo-05/08.jpeg',
    role: 'Galeria — foto 8',
    chapter: 5,
  },
  'cap05-galeria-09': {
    kind: 'image',
    path: '/images/capitulo-05/09.jpeg',
    role: 'Galeria — foto 9',
    chapter: 5,
  },
  'cap05-galeria-10': {
    kind: 'image',
    path: '/images/capitulo-05/10.jpeg',
    role: 'Galeria — foto 10',
    chapter: 5,
  },
  'cap05-galeria-11': {
    kind: 'image',
    path: '/images/capitulo-05/11.jpeg',
    role: 'Galeria — foto 11',
    chapter: 5,
  },
  'cap05-galeria-12': {
    kind: 'image',
    path: '/images/capitulo-05/12.jpeg',
    role: 'Galeria — foto 12',
    chapter: 5,
  },
  'cap05-galeria-13': {
    kind: 'image',
    path: '/images/capitulo-05/13.jpeg',
    role: 'Galeria — foto 13',
    chapter: 5,
  },
  'cap05-galeria-14': {
    kind: 'image',
    path: '/images/capitulo-05/14.jpeg',
    role: 'Galeria — foto 14',
    chapter: 5,
  },
  'cap05-galeria-15': {
    kind: 'image',
    path: '/images/capitulo-05/15.jpeg',
    role: 'Galeria — foto 15',
    chapter: 5,
  },
  'cap05-galeria-16': {
    kind: 'image',
    path: '/images/capitulo-05/16.jpeg',
    role: 'Galeria — foto 16',
    chapter: 5,
  },
  'cap05-galeria-17': {
    kind: 'image',
    path: '/images/capitulo-05/17.jpeg',
    role: 'Galeria — foto 17',
    chapter: 5,
  },
  'cap05-galeria-18': {
    kind: 'image',
    path: '/images/capitulo-05/18.jpeg',
    role: 'Galeria — foto 18',
    chapter: 5,
  },
  'cap05-galeria-19': {
    kind: 'image',
    path: '/images/capitulo-05/19.jpeg',
    role: 'Galeria — foto 19',
    chapter: 5,
  },
  'cap05-galeria-20': {
    kind: 'image',
    path: '/images/capitulo-05/20.jpeg',
    role: 'Galeria — foto 20',
    chapter: 5,
  },
  'cap05-galeria-21': {
    kind: 'image',
    path: '/images/capitulo-05/21.jpeg',
    role: 'Galeria — foto 21',
    chapter: 5,
  },
  'cap05-galeria-22': {
    kind: 'image',
    path: '/images/capitulo-05/22.jpeg',
    role: 'Galeria — foto 22',
    chapter: 5,
  },
  'cap05-galeria-23': {
    kind: 'image',
    path: '/images/capitulo-05/23.jpeg',
    role: 'Galeria — foto 23',
    chapter: 5,
  },
  'cap05-galeria-24': {
    kind: 'image',
    path: '/images/capitulo-05/24.jpeg',
    role: 'Galeria — foto 24',
    chapter: 5,
  },
  'cap05-galeria-25': {
    kind: 'image',
    path: '/images/capitulo-05/25.jpeg',
    role: 'Galeria — foto 25',
    chapter: 5,
  },
  'cap05-galeria-26': {
    kind: 'image',
    path: '/images/capitulo-05/26.jpeg',
    role: 'Galeria — foto 26',
    chapter: 5,
  },
  'cap05-galeria-27': {
    kind: 'image',
    path: '/images/capitulo-05/27.jpeg',
    role: 'Galeria — foto 27',
    chapter: 5,
  },
  'cap05-galeria-28': {
    kind: 'image',
    path: '/images/capitulo-05/28.jpeg',
    role: 'Galeria — foto 28',
    chapter: 5,
  },
  'cap05-galeria-29': {
    kind: 'image',
    path: '/images/capitulo-05/29.jpeg',
    role: 'Galeria — foto 29',
    chapter: 5,
  },
  'cap05-galeria-30': {
    kind: 'image',
    path: '/images/capitulo-05/30.jpeg',
    role: 'Galeria — foto 30',
    chapter: 5,
  },
  'cap05-galeria-31': {
    kind: 'image',
    path: '/images/capitulo-05/31.jpeg',
    role: 'Galeria — foto 31',
    chapter: 5,
  },
  'cap05-galeria-32': {
    kind: 'image',
    path: '/images/capitulo-05/32.jpeg',
    role: 'Galeria — foto 32',
    chapter: 5,
  },
  'cap05-galeria-33': {
    kind: 'image',
    path: '/images/capitulo-05/33.jpeg',
    role: 'Galeria — foto 33',
    chapter: 5,
  },
  'cap05-galeria-34': {
    kind: 'image',
    path: '/images/capitulo-05/34.jpeg',
    role: 'Galeria — foto 34',
    chapter: 5,
  },
  'cap05-galeria-35': {
    kind: 'image',
    path: '/images/capitulo-05/35.jpeg',
    role: 'Galeria — foto 35',
    chapter: 5,
  },
  'cap05-galeria-36': {
    kind: 'image',
    path: '/images/capitulo-05/36.jpeg',
    role: 'Galeria — foto 36',
    chapter: 5,
  },
  'cap05-galeria-37': {
    kind: 'image',
    path: '/images/capitulo-05/37.jpeg',
    role: 'Galeria — foto 37',
    chapter: 5,
  },
  'cap05-galeria-38': {
    kind: 'image',
    path: '/images/capitulo-05/38.jpeg',
    role: 'Galeria — foto 38',
    chapter: 5,
  },
  'cap05-galeria-39': {
    kind: 'image',
    path: '/images/capitulo-05/39.jpeg',
    role: 'Galeria — foto 39',
    chapter: 5,
  },
  'cap05-galeria-40': {
    kind: 'image',
    path: '/images/capitulo-05/40.jpeg',
    role: 'Galeria — foto 40',
    chapter: 5,
  },
  'cap05-galeria-41': {
    kind: 'image',
    path: '/images/capitulo-05/41.jpeg',
    role: 'Galeria — foto 41',
    chapter: 5,
  },
  'cap05-galeria-42': {
    kind: 'image',
    path: '/images/capitulo-05/42.jpeg',
    role: 'Galeria — foto 42',
    chapter: 5,
  },
  'cap05-galeria-43': {
    kind: 'image',
    path: '/images/capitulo-05/43.jpeg',
    role: 'Galeria — foto 43',
    chapter: 5,
  },
  'cap05-galeria-44': {
    kind: 'image',
    path: '/images/capitulo-05/44.jpeg',
    role: 'Galeria — foto 44',
    chapter: 5,
  },
  'cap05-galeria-45': {
    kind: 'image',
    path: '/images/capitulo-05/45.jpeg',
    role: 'Galeria — foto 45',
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