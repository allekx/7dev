# Uma história nossa — livro digital

Experiência interativa em formato de livro, como presente personalizado para **Anne Gabrielly**. Oito capítulos, dezoito páginas, navegação por folhas (sem rolagem longa), fotos, vídeos, ícones decorativos e trilha sonora (**BB** — *somos coisa de alma*).

**Stack:** React 19, TypeScript, Vite 8 — apenas CSS (sem bibliotecas de UI).

## Começar

```bash
npm install
npm run dev
```

Abra **http://localhost:5173** (atualiza ao salvar os arquivos).

Para testar como em produção (igual ao deploy):

```bash
npm run build
npm run preview
```

O preview costuma rodar em **http://127.0.0.1:4173** — usa a pasta `dist/`. **Sempre rode `npm run build` antes de publicar** na hospedagem. Se algo parecer antigo no navegador, use **Ctrl + Shift + R** (fotos e áudio podem ficar em cache).

```bash
npm run lint   # oxlint
```

## O que o livro oferece

- **Tela de capa:** «Para Anne Gabrielly», livrinho com `capa.jpg`, fundo da tela com a mesma imagem em opacidade baixa, botão «Abrir nossa história», **player fixo embaixo**
- **8 capítulos** em **18 páginas**, cada um com composição visual própria
- **Datas** (mês/ano): só nas páginas **com texto**; páginas só de foto/vídeo mostram capítulo + título
- Ícones fofos nos cantos (Homem-Aranha / Hello Kitty)
- Navegação por setas, pontos de capítulo, teclado e gestos (swipe / arrastar)
- Rotas: `#/` (capa) e `#/pagina/1` … `#/pagina/18`
- **Música:** toca em loop; volume padrão **30%**; capa do player em `images/audio/capa-player.jpg`
- Fotos e vídeos com espaço reservado quando o arquivo ainda não existe

### Áudio no celular

Navegadores **bloqueiam som automático** ao abrir o link sem toque. O app tenta tocar ao carregar e, no mobile, inicia quando:

- a pessoa toca **«Abrir nossa história»**, ou  
- toca o **player**, ou  
- faz o **primeiro toque** na tela.

Não dá para garantir play só abrindo o URL, sem interação — é limitação do iOS/Android.

## Editar conteúdo sem mexer nos componentes

| Arquivo | Uso |
|---------|-----|
| `src/data/chapters.ts` | Textos, títulos, legendas (`caption`), `dateLabel`, assinatura, páginas |
| `src/data/media-manifest.ts` | Caminhos de imagens e vídeos |
| `src/data/media.ts` | `mediaPhoto` / `mediaVideo` |
| `src/data/audio.ts` | MP3, título/subtítulo do player, `coverArt` |
| `src/data/page-doodles.ts` | Ícones fofos por página |

### Mídia em `public/`

O site **só lê** `public/`. `assets/` é arquivo de trabalho — após trocar arquivos, **copie de novo** para `public/`.

| Caminho | Uso |
|---------|-----|
| `images/capa/capa.jpg` | Capa do livrinho + fundo da tela inicial |
| `images/audio/capa-player.jpg` | Miniatura do player (original: `assets/img icons/capa player.jpeg`) |
| `audio/musica-principal.mp3` | Trilha **BB** (nome exibido em `audio.ts`) |
| `images/decor/` | PNGs decorativos |
| `images/capitulo-01/` … `08/` | Fotos por capítulo |
| `videos/` | Vídeos especiais |

Trocar música: substitua `musica-principal.mp3` e ajuste título/subtítulo/`coverArt` em `src/data/audio.ts`.

### Originais em `assets/`

```
assets/
  img icons/           ← capa.jpg, capa player.jpeg, ícones fofos
  img nossas/
    amigos/            ← capítulo 01 (3 fotos)
```

**Capítulo 01** (`#/pagina/2` — fotos):

| Em `assets/img nossas/amigos/` | → `public/images/capitulo-01/` | Legenda |
|--------------------------------|----------------------------------|---------|
| `foto principal.jpeg` | `principal.jpg` | **Amizade** (`chapters.ts`) |
| `primeira img.jpeg` | `secundaria-1.jpg` | — |
| `segunda img.jpeg` | `secundaria-2.jpg` | — |

```powershell
Copy-Item -LiteralPath "assets\img nossas\amigos\foto principal.jpeg" -Destination "public\images\capitulo-01\principal.jpg" -Force
Copy-Item -LiteralPath "assets\img nossas\amigos\primeira img.jpeg" -Destination "public\images\capitulo-01\secundaria-1.jpg" -Force
Copy-Item -LiteralPath "assets\img nossas\amigos\segunda img.jpeg" -Destination "public\images\capitulo-01\secundaria-2.jpg" -Force
```

Demais capítulos: **[PUBLICACAO.md](./PUBLICACAO.md)**.

### Visual da abertura

- **Livrinho** (sem mexer se estiver ok): `Cover.css` — `cover__book-art`, `cover__book-face`
- **Fundo da tela:** `Cover.css` — `cover-scene__backdrop-img`, `cover-scene__glass`
- **Player mais embaixo:** `Cover.css` — `.cover .book-music--cover`

Lógica do áudio: `src/context/BookAudioContext.tsx`.

## Publicar

Guia completo: **[PUBLICACAO.md](./PUBLICACAO.md)**.

1. `npm run build`
2. Enviar a pasta **`dist/`** (e conteúdo de `public/` já entra no build)
3. Testar no celular com toque em «Abrir nossa história» para ouvir a trilha

## Estrutura do projeto

```
assets/
  img icons/
  img nossas/amigos/
public/
  images/capa/
  images/audio/
  images/decor/
  images/capitulo-XX/
  audio/
  videos/
src/
  context/BookAudioContext.tsx
  data/
  components/Cover, Book, BookPage, decor, Navigation, media/
  styles/
```

## Licença e uso

Projeto privado (`package.json`: `"private": true`). Use apenas mídia e músicas que você tenha direito de publicar.