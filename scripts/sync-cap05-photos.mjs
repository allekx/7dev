import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(
  root,
  'assets',
  'img Tanta coisa que já vivemos',
)
const dstDir = path.join(root, 'public', 'images', 'capitulo-05')
const manifestPath = path.join(root, 'src', 'data', 'media-manifest.ts')
const chaptersPath = path.join(root, 'src', 'data', 'chapters.ts')

const numberedOnly = /^\d+\.jpe?g$/i
const files = fs
  .readdirSync(srcDir)
  .filter((f) => /\.jpe?g$/i.test(f))
  .sort((a, b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }))

const numbered = files.filter((f) => numberedOnly.test(f))
const extra = files.filter((f) => !numberedOnly.test(f))

const baseCount = numbered.length
let next = baseCount + 1
const mappings = []

for (const name of extra) {
  const destName = `${next}.jpeg`
  const src = path.join(srcDir, name)
  const dest = path.join(dstDir, destName)
  fs.copyFileSync(src, dest)
  mappings.push({ num: next, destName, source: name })
  next += 1
}

const total = baseCount + extra.length

const manifest = fs.readFileSync(manifestPath, 'utf8')
const galleryBlock = []
const publicFileName = (n) => (n <= 9 ? `0${n}.jpeg` : `${n}.jpeg`)

for (let n = 1; n <= total; n++) {
  const key = `cap05-galeria-${String(n).padStart(2, '0')}`
  galleryBlock.push(`  '${key}': {
    kind: 'image',
    path: '/images/capitulo-05/${publicFileName(n)}',
    role: 'Galeria — foto ${n}',
    chapter: 5,
  },`)
}

const startMarker = '  /* Capítulo 05 */'
const endMarker = '  /* Capítulo 06 */'
const start = manifest.indexOf(startMarker)
const end = manifest.indexOf(endMarker)
if (start === -1 || end === -1) {
  throw new Error('Não achei bloco cap05 no manifesto')
}

const newManifest =
  manifest.slice(0, start) +
  startMarker +
  '\n' +
  galleryBlock.join('\n') +
  '\n' +
  manifest.slice(end)

fs.writeFileSync(manifestPath, newManifest, 'utf8')

let chapters = fs.readFileSync(chaptersPath, 'utf8')
chapters = chapters.replace(
  /Array\.from\(\{ length: \d+ \},/,
  `Array.from({ length: ${total} },`,
)
fs.writeFileSync(chaptersPath, chapters, 'utf8')

console.log(
  JSON.stringify(
    {
      baseCount,
      added: extra.length,
      total,
      firstNew: mappings[0],
      lastNew: mappings[mappings.length - 1],
    },
    null,
    2,
  ),
)