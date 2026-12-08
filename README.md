# Uma história nossa — livro digital

Experiência interativa em formato de livro, como presente personalizado para **Anne Gabrielly**. Oito capítulos, dezoito páginas, navegação por folhas (sem rolagem longa), fotos, vídeos e trilha sonora opcional.

**Stack:** React 19, TypeScript, Vite 8 — apenas CSS (sem bibliotecas de UI).

## Começar

```bash
npm install
npm run dev
```

Abra **http://localhost:5173** (atualiza ao salvar os arquivos).

Para testar como em produção:

```bash
npm run build
npm run preview
```

O preview costuma rodar em **http://127.0.0.1:4173** — ele usa a pasta `dist/` gerada pelo `build`. Depois de mudar textos ou mídia, rode `npm run build` de novo ou use o `dev`. Se algo parecer desatualizado no navegador, use **Ctrl + Shift + R**.

```bash
npm run lint   # oxlint
```

## O que o livro oferece

- Capa com abertura animada e botão «Abrir nossa história»
- **8 capítulos** em **18 páginas**, cada um com composição visual própria
- Navegação por setas, pontos de capítulo, teclado e gestos (swipe / arrastar)
- Rotas com hash: `#/` (capa) e `#/pagina/1` … `#/pagina/18`
- Player de música discreto (capa + rodapé do livro) — sem autoplay
- Fotos e vídeos com espaço reservado quando o arquivo ainda não existe

## Editar conteúdo sem mexer nos componentes

| Arquivo | Uso |
|---------|-----|
| `src/data/chapters.ts` | Textos, títulos de capítulo, assinatura, ordem das páginas |
| `src/data/media-manifest.ts` | Caminhos e papéis de cada imagem e vídeo |
| `src/data/media.ts` | Helpers `mediaPhoto` / `mediaVideo` (referenciados em `chapters.ts`) |
| `src/data/audio.ts` | Trilha principal e caminhos de áudio |

Coloque arquivos reais em `public/images/`, `public/videos/` e `public/audio/` conforme o manifesto.

## Publicar e checklist de mídia

Guia completo (deploy, nomes de arquivos, checklist): **[PUBLICACAO.md](./PUBLICACAO.md)**.

Resumo rápido:

- Trilha: `public/audio/musica-principal.mp3`
- Fotos por capítulo: `public/images/capitulo-01/` … `capitulo-08/`
- Vídeos: `public/videos/` (pedido cap. 4 + memórias cap. 5)

## Estrutura do projeto

```
public/
  audio/                 ← musica-principal.mp3
  images/capitulo-XX/    ← fotos por capítulo
  videos/                ← vídeos especiais
src/
  App.tsx                ← rotas e estado capa/livro
  data/                  ← capítulos, mídia, áudio
  components/
    Book/                ← casca do livro, capa
    BookPage/            ← layout de cada página
    Navigation/          ← navegação e progresso
    media/               ← galeria, vídeo, player
  styles/                ← tokens e responsivo
```

## Licença e uso

Projeto privado (`package.json`: `"private": true`). Mídia e músicas são de sua responsabilidade — use apenas material que você tenha direito de publicar.