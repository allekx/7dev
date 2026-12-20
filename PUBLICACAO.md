# Publicação — livro digital «Uma história nossa»

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

A pasta `dist/` contém o site estático pronto para hospedar.

## Publicar na internet

Qualquer hospedagem de **site estático** funciona. Exemplos:

| Serviço | Passos resumidos |
|--------|-------------------|
| **Vercel** | Conecte o repositório Git; framework: Vite; comando build: `npm run build`; pasta de saída: `dist` |
| **Netlify** | Igual: build `npm run build`, publish `dist` |
| **GitHub Pages** | Se o site não for na raiz do domínio, configure `base` em `vite.config.ts` (veja pendências) |

Envie também a pasta `public/` (Vite copia automaticamente para `dist/` no build).

### Vídeo final (capítulo 8 — senha)

O arquivo é grande demais para o GitHub. Use **Google Drive**:

1. Envie o vídeo no Drive.
2. Compartilhar → **Qualquer pessoa com o link** → permissão **Leitor**.
3. Copie o link (formato `https://drive.google.com/file/d/XXXX/view?usp=sharing`).
4. Na raiz do projeto, crie `.env` (veja `.env.example`):

```env
VITE_FINAL_VIDEO_URL=https://drive.google.com/file/d/SEU_ID_AQUI/view?usp=sharing
```

5. No **Vercel/Netlify**, adicione a mesma variável `VITE_FINAL_VIDEO_URL` nas configurações do projeto e faça um novo deploy.

O app abre o player do Drive dentro do popup (iframe). O `.mp4` em `public/videos/` está no `.gitignore` — pode ficar só na sua máquina para testes locais com `VITE_FINAL_VIDEO_URL` ou com o arquivo local e `path` temporário no manifest.

---

## Onde colocar a música

| Arquivo | Caminho |
|--------|---------|
| **Trilha principal** | `public/audio/musica-principal.mp3` |

Configuração (título, caminho alternativo): `src/data/audio.ts`

Opcionais futuros (desativados por padrão):

- `public/audio/musica-alternativa.mp3`
- `public/audio/momento-especial.mp3`

---

## Arquivos de imagem e vídeo para substituir

Coloque os arquivos **com estes nomes** nas pastas indicadas.  
Se usar `.webp`, altere apenas o caminho em `src/data/media-manifest.ts`.

### Capa (opcional)

| Pasta | Arquivo | Uso |
|-------|---------|-----|
| `public/images/capa/` | `fundo.jpg` | Reserva (não usada na UI atual) |

### Capítulo 01 — `public/images/capitulo-01/`

| Arquivo | Papel |
|---------|--------|
| `principal.jpg` | Foto principal |
| `secundaria-1.jpg` | Foto secundária |
| `secundaria-2.jpg` | Foto secundária |

### Capítulo 02 — `public/images/capitulo-02/`

| Arquivo | Papel |
|---------|--------|
| `principal.jpg` | Foto principal |
| `detalhe.jpg` | Detalhe / polaroid |

### Capítulo 03 — `public/images/capitulo-03/`

| Arquivo | Papel |
|---------|--------|
| `memoria-sala.jpg` | Espaço de memória (hero) |

### Capítulo 04 — `public/images/capitulo-04/` + vídeo

| Arquivo | Papel |
|---------|--------|
| `piquenique.jpg` | Piquenique |
| `aliancas.jpg` | Alianças |
| `pinturas.jpg` | Pinturas (faixa larga) |
| `video-pedido-poster.jpg` | Poster do vídeo (opcional) |

| Pasta | Arquivo | Papel |
|-------|---------|--------|
| `public/videos/` | `capitulo-04-pedido.mp4` | **Vídeo especial** do pedido |

### Capítulo 05 — `public/images/capitulo-05/` + vídeos

| Arquivo | Papel |
|---------|--------|
| `galeria-01.jpg` … `galeria-04.jpg` | Colagem (4 fotos) |

| Pasta | Arquivo | Papel |
|-------|---------|--------|
| `public/videos/` | `capitulo-05-memoria-01.mp4` | Vídeo curto 1 |
| `public/videos/` | `capitulo-05-memoria-02.mp4` | Vídeo curto 2 |

### Capítulo 06 — `public/images/capitulo-06/`

| Arquivo | Papel |
|---------|--------|
| `nossa-foto.jpg` | **Foto principal** (fotografia de vocês) |

### Capítulo 07 — `public/images/capitulo-07/`

| Arquivo | Papel |
|---------|--------|
| `planos.jpg` | Foto principal |
| `viagens.jpg` | Secundária |
| `casa.jpg` | Secundária |

### Capítulo 08 — `public/images/capitulo-08/`

| Arquivo | Papel |
|---------|--------|
| `principal.jpg` | Fotografia principal da página final |

---

## Editar sem mexer nos componentes

1. **Caminhos e papéis de cada mídia:** `src/data/media-manifest.ts`  
2. **Textos e ordem das páginas:** `src/data/chapters.ts` (só referências `mediaPhoto` / `mediaVideo`)  
3. **Áudio:** `src/data/audio.ts`

Enquanto um arquivo não existir, a interface mostra um **espaço reservado** (fotos) ou **placeholder de vídeo** — sem quebrar a navegação.

---

## Dicas de desempenho

- Fotos: JPG ou WebP, largura máxima sugerida **1600px**.
- Vídeos: MP4 (H.264); compressão moderada; não coloque arquivos enormes se o público for mobile.
- Vídeos usam `preload="none"` até o usuário dar play.
- Imagens usam `loading="lazy"`.

---

## Checklist antes de entregar para a Anne

- [ ] Todas as fotos listadas acima nos lugares certos
- [ ] Vídeo(s) em `public/videos/`
- [ ] `public/audio/musica-principal.mp3`
- [ ] Testar no celular (retrato e paisagem)
- [ ] Percorrer os 8 capítulos até «Rever a história»
- [ ] `npm run build` sem erros

---

## Pendências conhecidas

1. **Mídia local:** até você colocar os arquivos, aparecem reservas visuais (comportamento esperado).
2. **Música:** player desabilitado até existir `musica-principal.mp3`.
3. **GitHub Pages em subpasta:** se publicar em `usuario.github.io/repo/`, avise para configurar `base: '/repo/'` no Vite.
4. **Capa opcional** `fundo.jpg` não está ligada à UI — só reserva no manifesto.
5. **Trilhas alternativas / momento especial** em `audio.ts` ainda não têm player dedicado (só estrutura).