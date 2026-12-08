import { chapterPages } from '../data/chapters'

export type AppRoute = { view: 'cover'; page: 0 } | { view: 'book'; page: number }

export function parseHash(hash = window.location.hash): AppRoute {
  const raw = hash.replace(/^#/, '') || '/'
  const match = raw.match(/^\/?pagina\/(\d+)/)

  if (match) {
    const page = Number(match[1]) - 1
    const clamped = Math.min(Math.max(page, 0), chapterPages.length - 1)
    return { view: 'book', page: clamped }
  }

  return { view: 'cover', page: 0 }
}

export function toHash(route: AppRoute) {
  return route.view === 'cover' ? '#/' : `#/pagina/${route.page + 1}`
}