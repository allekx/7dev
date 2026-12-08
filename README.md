# Uma história nossa — livro digital

Presente interativo em React + Vite para Anne Gabrielly.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção → dist/
npm run preview  # testar o build
```

## Documentação para publicação e mídia

Leia **[PUBLICACAO.md](./PUBLICACAO.md)** — lista de arquivos para substituir, áudio, deploy e pendências.

## Estrutura do projeto

```
public/
  audio/              ← musica-principal.mp3
  images/capitulo-XX/ ← fotos por capítulo
  videos/             ← vídeos especiais
src/
  data/
    chapters.ts       ← textos e páginas (não altere componentes)
    media-manifest.ts ← caminhos de todas as imagens e vídeos
    media.ts          ← helpers mediaPhoto / mediaVideo
    audio.ts          ← trilha sonora
```