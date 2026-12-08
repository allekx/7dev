import { useCallback, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export type BookView = 'cover' | 'book'

interface HistoryState {
  view: BookView
  pageIndex: number
}

function parseHash(totalPages: number): HistoryState {
  const match = window.location.hash.match(/^#p\/(\d+)/)
  if (match) {
    const pageIndex = Math.min(
      totalPages - 1,
      Math.max(0, Number(match[1]) - 1),
    )
    return { view: 'book', pageIndex }
  }
  return { view: 'cover', pageIndex: 0 }
}

function toUrl(view: BookView, pageIndex: number) {
  const hash = view === 'cover' ? '#capa' : `#p/${pageIndex + 1}`
  return `${window.location.pathname}${window.location.search}${hash}`
}

export function useBookHistory(totalPages: number) {
  const reducedMotion = usePrefersReducedMotion()
  const [view, setView] = useState<BookView>(() => parseHash(totalPages).view)
  const [pageIndex, setPageIndex] = useState(
    () => parseHash(totalPages).pageIndex,
  )
  const [coverExiting, setCoverExiting] = useState(false)
  const [bookReady, setBookReady] = useState(
    () => parseHash(totalPages).view === 'book',
  )

  const applyLocation = useCallback(
    (next: HistoryState, mode: 'push' | 'replace') => {
      const url = toUrl(next.view, next.pageIndex)
      if (mode === 'push') {
        window.history.pushState(next, '', url)
      } else {
        window.history.replaceState(next, '', url)
      }
    },
    [],
  )

  useEffect(() => {
    const initial = parseHash(totalPages)
    if (!window.location.hash) {
      applyLocation({ view: 'cover', pageIndex: 0 }, 'replace')
    } else {
      window.history.replaceState(initial, '', toUrl(initial.view, initial.pageIndex))
    }

    const onPop = () => {
      const parsed = parseHash(totalPages)
      if (parsed.view === 'cover') {
        sessionStorage.removeItem('book-from-cover')
      }
      setCoverExiting(false)
      setView(parsed.view)
      setPageIndex(parsed.pageIndex)
      setBookReady(parsed.view === 'book')
    }

    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [applyLocation, totalPages])

  const openBook = useCallback(() => {
    const delay = reducedMotion ? 0 : 700
    setCoverExiting(true)
    window.setTimeout(() => {
      setView('book')
      setPageIndex(0)
      setBookReady(true)
      sessionStorage.setItem('book-from-cover', '1')
      applyLocation({ view: 'book', pageIndex: 0 }, 'push')
    }, delay)
  }, [applyLocation, reducedMotion])

  const goToPage = useCallback(
    (index: number) => {
      const pageIndexNext = Math.max(0, Math.min(totalPages - 1, index))
      setPageIndex(pageIndexNext)
      applyLocation({ view: 'book', pageIndex: pageIndexNext }, 'replace')
    },
    [applyLocation, totalPages],
  )

  const goCover = useCallback(() => {
    const openedFromCover = sessionStorage.getItem('book-from-cover') === '1'
    if (openedFromCover) {
      sessionStorage.removeItem('book-from-cover')
      window.history.back()
      return
    }
    setBookReady(false)
    setCoverExiting(false)
    setView('cover')
    applyLocation({ view: 'cover', pageIndex: 0 }, 'replace')
  }, [applyLocation])

  return {
    view,
    pageIndex,
    coverExiting,
    bookReady,
    reducedMotion,
    openBook,
    goToPage,
    goCover,
  }
}