import type { ChapterPage } from '../types/book'
import { mediaPhoto, mediaVideo } from './media'

export const chapterPages: ChapterPage[] = [
  {
    id: 'c1-texto',
    chapterIndex: 1,
    chapterTitle: 'Quando éramos só amigos',
    dateLabel: 'Setembro de 2024',
    layout: 'letter',
    paragraphs: [
      'Quem diria que aquela amizade iria chegar até aqui? A gente ria tanto, fazia tanta palhaçada e inventava tantos planos. Eu gostava muito de estar perto de você. Acho que nem imaginava o quanto aqueles momentos se tornariam importantes para mim.',
    ],
  },
  {
    id: 'c1-album',
    chapterIndex: 1,
    chapterTitle: 'Quando éramos só amigos',
    dateLabel: 'Setembro de 2024',
    layout: 'album',
    paragraphs: [],
    photos: [
      mediaPhoto('cap01-principal', {
        alt: 'Foto principal — capítulo 01',
        caption: 'Foto principal',
        size: 'hero',
      }),
      mediaPhoto('cap01-secundaria-1', {
        alt: 'Foto secundária 01 — capítulo 01',
        size: 'small',
      }),
      mediaPhoto('cap01-secundaria-2', {
        alt: 'Foto secundária 02 — capítulo 01',
        size: 'small',
      }),
    ],
  },
  {
    id: 'c2-texto',
    chapterIndex: 2,
    chapterTitle: 'Quando comecei a olhar diferente para você',
    dateLabel: 'Junho e julho de 2025',
    layout: 'intimate',
    paragraphs: [
      'Em algum momento, percebi que já não queria você por perto apenas como amiga. Eu queria mais tempo contigo, mais conversas, mais momentos e, principalmente, queria que você também quisesse viver tudo isso comigo. E olha só onde isso foi parar...',
    ],
  },
  {
    id: 'c2-foto',
    chapterIndex: 2,
    chapterTitle: 'Quando comecei a olhar diferente para você',
    dateLabel: 'Junho e julho de 2025',
    layout: 'intimate',
    paragraphs: [],
    photos: [
      mediaPhoto('cap02-principal', {
        alt: 'Foto principal — capítulo 02',
        caption: 'Foto principal',
        size: 'hero',
      }),
      mediaPhoto('cap02-detalhe', {
        alt: 'Detalhe — capítulo 02',
        caption: 'Detalhe',
        size: 'polaroid',
      }),
    ],
  },
  {
    id: 'c3-texto',
    chapterIndex: 3,
    chapterTitle: 'Secretaria morta',
    dateLabel: '01 de agosto de 2025',
    layout: 'featured',
    showSpiderDetail: true,
    paragraphs: [
      'Nosso primeiro beijo! E tinha que ser do nosso jeito, né? Os dois deitados, um de cabeça para cada lado, igual ao Homem-Aranha. Até hoje acho engraçado lembrar disso. E pensar que aquela salinha virou um dos lugares mais especiais da nossa história.',
    ],
  },
  {
    id: 'c3-memoria',
    chapterIndex: 3,
    chapterTitle: 'Secretaria morta',
    dateLabel: '01 de agosto de 2025',
    layout: 'featured',
    showSpiderDetail: true,
    paragraphs: [],
    photos: [
      mediaPhoto('cap03-memoria', {
        alt: 'Espaço de memória — capítulo 03',
        caption: 'Espaço de memória',
        size: 'hero',
      }),
    ],
  },
  {
    id: 'c4-texto',
    chapterIndex: 4,
    chapterTitle: 'E então começamos a namorar',
    dateLabel: '07 de dezembro de 2025',
    layout: 'proposal',
    paragraphs: [
      'Eu já tinha planejado aquele piquenique, comprado nossas alianças e preparado tudo para fazer meu pedido. Estava muito nervoso, mas queria muito que aquele momento fosse especial. E foi! Até nosso vlog de sempre acabou registrando um dos dias mais importantes da minha vida. O dia em que você se tornou oficialmente minha namorada.',
    ],
  },
  {
    id: 'c4-pedido',
    chapterIndex: 4,
    chapterTitle: 'E então começamos a namorar',
    dateLabel: '07 de dezembro de 2025',
    layout: 'proposal',
    paragraphs: [],
    photos: [
      mediaPhoto('cap04-piquenique', {
        alt: 'Piquenique — capítulo 04',
        caption: 'Piquenique',
        size: 'polaroid',
      }),
      mediaPhoto('cap04-aliancas', {
        alt: 'Alianças — capítulo 04',
        caption: 'Alianças',
        size: 'polaroid',
      }),
      mediaPhoto('cap04-pinturas', {
        alt: 'Pinturas — capítulo 04',
        caption: 'Pinturas',
        size: 'wide',
      }),
    ],
  },
  {
    id: 'c4-video',
    chapterIndex: 4,
    chapterTitle: 'E então começamos a namorar',
    dateLabel: '07 de dezembro de 2025',
    layout: 'proposal',
    paragraphs: [],
    video: mediaVideo('cap04-video-pedido', {
      label: 'Vídeo do pedido',
      posterKey: 'cap04-video-poster',
    }),
  },
  {
    id: 'c5-colagem',
    chapterIndex: 5,
    chapterTitle: 'Tanta coisa que já vivemos...',
    layout: 'collage',
    paragraphs: [
      'Nossos passeios, nossos mêsversários, nossas pinturas, nossos vídeos e todas aquelas brincadeiras que só a gente entende. São tantas pequenas lembranças que eu gostaria de guardar todas. E sabe o que é mais legal? Ainda temos muita coisa para viver e registrar.',
    ],
  },
  {
    id: 'c5-album',
    chapterIndex: 5,
    chapterTitle: 'Tanta coisa que já vivemos...',
    layout: 'collage',
    paragraphs: [],
    photos: [
      mediaPhoto('cap05-galeria-1', {
        alt: 'Galeria 1 — capítulo 05',
        caption: 'Passeio',
        size: 'polaroid',
      }),
      mediaPhoto('cap05-galeria-2', {
        alt: 'Galeria 2 — capítulo 05',
        caption: 'Mêsversário',
        size: 'small',
      }),
      mediaPhoto('cap05-galeria-3', {
        alt: 'Galeria 3 — capítulo 05',
        caption: 'Pintura',
        size: 'small',
      }),
      mediaPhoto('cap05-galeria-4', {
        alt: 'Galeria 4 — capítulo 05',
        size: 'polaroid',
      }),
    ],
  },
  {
    id: 'c5-videos',
    chapterIndex: 5,
    chapterTitle: 'Tanta coisa que já vivemos...',
    layout: 'collage',
    paragraphs: [],
    videos: [
      mediaVideo('cap05-video-1', { label: 'Um vídeo nosso', compact: true }),
      mediaVideo('cap05-video-2', { label: 'Outro instante', compact: true }),
    ],
  },
  {
    id: 'c6-texto',
    chapterIndex: 6,
    chapterTitle: 'Mesmo com a rotina diferente...',
    layout: 'calm',
    paragraphs: [
      'Hoje a gente já não se encontra todos os dias como antes. Cada um tem sua rotina, seu trabalho e suas responsabilidades. E eu sinto falta de ter você por perto. Até aqueles minutinhos no horário do almoço se tornaram importantes para mim. Às vezes é pouco tempo, mas é sempre muito bom poder conversar contigo.',
    ],
  },
  {
    id: 'c6-foto',
    chapterIndex: 6,
    chapterTitle: 'Mesmo com a rotina diferente...',
    layout: 'calm',
    paragraphs: [],
    photos: [
      mediaPhoto('cap06-nossa-foto', {
        alt: 'Uma fotografia nossa — capítulo 06',
        caption: 'Uma fotografia nossa',
        size: 'hero',
      }),
    ],
  },
  {
    id: 'c7-texto',
    chapterIndex: 7,
    chapterTitle: 'Ainda quero muita coisa contigo',
    layout: 'future',
    paragraphs: [
      'Quero nossa casa, nossos planos, nossas viagens, nossas conquistas e nossa família. Quero ver você realizando seus sonhos e estar ali para comemorar cada um deles. Também quero continuar melhorando, aprendendo e construindo uma vida ao seu lado. Não preciso que tudo seja perfeito. Só quero que a gente continue escolhendo construir tudo isso juntos.',
    ],
  },
  {
    id: 'c7-planos',
    chapterIndex: 7,
    chapterTitle: 'Ainda quero muita coisa contigo',
    layout: 'future',
    paragraphs: [],
    photos: [
      mediaPhoto('cap07-planos', {
        alt: 'Planos — capítulo 07',
        caption: 'Planos',
        size: 'hero',
      }),
      mediaPhoto('cap07-viagens', {
        alt: 'Viagens — capítulo 07',
        caption: 'Viagens',
        size: 'small',
      }),
      mediaPhoto('cap07-casa', {
        alt: 'Casa — capítulo 07',
        caption: 'Casa',
        size: 'small',
      }),
    ],
  },
  {
    id: 'c8-texto',
    chapterIndex: 8,
    chapterTitle: 'E olha só onde a gente chegou...',
    layout: 'closing',
    paragraphs: [
      'Começamos com uma amizade, construímos tantas lembranças e hoje temos uma história que é só nossa. Se eu pudesse escolher novamente, escolheria viver tudo isso contigo. Obrigado por todas as risadas, pelos momentos, pelo carinho e por fazer parte da minha vida. Eu te amo, minha princesa. E ainda quero viver muita coisa com você.',
    ],
    signature: 'Do seu Amor.',
  },
  {
    id: 'c8-final',
    chapterIndex: 8,
    chapterTitle: 'E olha só onde a gente chegou...',
    layout: 'closing',
    paragraphs: [],
    photos: [
      mediaPhoto('cap08-principal', {
        alt: 'Fotografia principal — capítulo 08',
        caption: 'Fotografia principal',
        size: 'hero',
      }),
    ],
    showSurprise: true,
    showRestart: true,
  },
]

export function getChapterStarts(pages: ChapterPage[]) {
  const starts: { index: number; title: string; startPage: number }[] = []
  pages.forEach((page, pageIndex) => {
    if (!starts.some((chapter) => chapter.index === page.chapterIndex)) {
      starts.push({
        index: page.chapterIndex,
        title: page.chapterTitle,
        startPage: pageIndex,
      })
    }
  })
  return starts
}