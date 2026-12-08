# Uma história nossa — livro digital

Experiência interativa em formato de livro, como presente personalizado para **Anne Gabrielly**. Oito capítulos, dezoito páginas, navegação por folhas (sem rolagem longa), fotos, vídeos, ícones decorativos e trilha sonora opcional.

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

O preview costuma rodar em **http://127.0.0.1:4173** — ele usa a pasta `dist/` gerada pelo `build`. Depois de mudar textos ou mídia, rode `npm run build` de novo ou use o `dev`. Se algo parecer desatualizado no navegador, use **Ctrl + Shift + R** (fotos em especial podem ficar em cache).

```bash
npm run lint   # oxlint
```

## O que o livro oferece

- **Tela de capa:** fundo com `capa.jpg` em opacidade baixa; miniatura do livro com a mesma arte atrás de «nossa história»
- Abertura animada e botão «Abrir nossa história»
- **8 capítulos** em **18 páginas**, cada um com composição visual própria
- Ícones fofos nos cantos das páginas (Homem-Aranha / Hello Kitty)
- Navegação por setas, pontos de capítulo, teclado e gestos (swipe / arrastar)
- Rotas com hash: `#/` (capa) e `#/pagina/1` … `#/pagina/18`
- Player de música discreto (capa + rodapé do livro) — sem autoplay
- Fotos e vídeos com espaço reservado quando o arquivo ainda não existe

## Editar conteúdo sem mexer nos componentes

| Arquivo | Uso |
|---------|-----|
| `src/data/chapters.ts` | Textos, títulos, legendas das fotos (`caption`), assinatura, ordem das páginas |
| `src/data/media-manifest.ts` | Caminhos e papéis de cada imagem e vídeo |
| `src/data/media.ts` | Helpers `mediaPhoto` / `mediaVideo` (referenciados em `chapters.ts`) |
| `src/data/audio.ts` | Trilha principal e caminhos de áudio |
| `src/data/page-doodles.ts` | Qual ícone fofinho aparece em cada página |

### Onde ficam as imagens

O site **só lê** arquivos em `public/`. A pasta `assets/` é o seu arquivo de trabalho; depois de trocar uma foto lá, **copie de novo** para `public/` (mesmos nomes de destino abaixo).

| Pasta em `public/` | Conteúdo |
|--------------------|----------|
| `images/capa/capa.jpg` | Arte da capa (fundo da tela + face do livrinho) |
| `images/decor/` | PNGs decorativos nas páginas |
| `images/capitulo-01/` … `capitulo-08/` | Fotos da história |
| `videos/` | Vídeos especiais |
| `audio/` | `musica-principal.mp3` |

### Originais em `assets/`

```
assets/
  img icons/          ← capa.jpg, ícones fofos (PNG)
  img nossas/         ← fotos de vocês, por momento/capítulo
    amigos/           ← capítulo 01 (já configurado)
```

**Capítulo 01 — Quando éramos só amigos** (`#/pagina/2`):

| Arquivo em `assets/img nossas/amigos/` | Copiar para `public/images/capitulo-01/` | Na página |
|----------------------------------------|------------------------------------------|-----------|
| `foto principal.jpeg` | `principal.jpg` | Foto grande (legenda: **Amizade**, em `chapters.ts`) |
| `primeira img.jpeg` | `secundaria-1.jpg` | Foto menor |
| `segunda img.jpeg` | `secundaria-2.jpg` | Foto menor |

Exemplo no PowerShell (na raiz do projeto), após substituir as fotos em `assets`:

```powershell
Copy-Item -LiteralPath "assets\img nossas\amigos\foto principal.jpeg" -Destination "public\images\capitulo-01\principal.jpg" -Force
Copy-Item -LiteralPath "assets\img nossas\amigos\primeira img.jpeg" -Destination "public\images\capitulo-01\secundaria-1.jpg" -Force
Copy-Item -LiteralPath "assets\img nossas\amigos\segunda img.jpeg" -Destination "public\images\capitulo-01\secundaria-2.jpg" -Force
```

Para os outros capítulos, use os nomes listados em **[PUBLICACAO.md](./PUBLICACAO.md)** e crie pastas em `assets/img nossas/` se quiser o mesmo fluxo (ex.: `namoro/`, `pedido/`).

### Ajustar só o visual da abertura

- **Miniatura do livro** (arte nítida, «nossa história»): `src/components/Cover/Cover.css` — `cover__book-art`, `cover__book-face`
- **Fundo da página inteira** (opacidade do `capa.jpg`): `Cover.css` — `cover-scene__backdrop-img`, `cover-scene__glass`

## Publicar e checklist de mídia

Guia completo (deploy, todos os arquivos, checklist): **[PUBLICACAO.md](./PUBLICACAO.md)**.

Resumo rápido:

- Capa: `public/images/capa/capa.jpg`
- Trilha: `public/audio/musica-principal.mp3`
- Cap. 01: três fotos em `public/images/capitulo-01/` (ver tabela acima)
- Demais capítulos: `public/images/capitulo-02/` … `capitulo-08/`
- Vídeos: `public/videos/` (pedido cap. 4 + memórias cap. 5)

## Estrutura do projeto

```
assets/
  img icons/
  img nossas/amigos/     ← originais cap. 01
public/
  images/capa/
  images/decor/
  images/capitulo-XX/    ← o que o Vite publica no site
  videos/
  audio/
src/
  App.tsx
  data/
  components/
    Cover/
    Book/
    BookPage/
    decor/
    Navigation/
    media/
  styles/
```

## Licença e uso

Projeto privado (`package.json`: `"private": true`). Mídia e músicas são de sua responsabilidade — use apenas material que você tenha direito de publicar.