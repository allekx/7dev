import { useCallback, useEffect, useRef, useState } from 'react'
import { BookShell } from './components/Book/BookShell'
import { Cover } from './components/Cover/Cover'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { BookAudioProvider } from './context/BookAudioContext'
import { parseHash, toHash, type AppRoute } from './lib/routes'
import './App.css'

function App() {
  const reducedMotion = usePrefersReducedMotion()
  const initial = parseHash()
  const [view, setView] = useState<AppRoute['view']>(initial.view)
  const [pageIndex, setPageIndex] = useState(initial.page)
  const [coverExiting, setCoverExiting] = useState(false)
  const [bookReady, setBookReady] = useState(initial.view === 'book')
  const coverTimer = useRef<number | null>(null)

  const syncUrl = useCallback((route: AppRoute, mode: 'push' | 'replace') => {
    const url = toHash(route)
    const state = { view: route.view, page: route.page }
    if (mode === 'replace' || window.location.hash === url) {
      history.replaceState(state, '', url)
      return
    }
    history.pushState(state, '', url)
  }, [])

  const showCover = useCallback(
    (mode: 'push' | 'replace' | 'pop' = 'push') => {
      if (coverTimer.current) window.clearTimeout(coverTimer.current)
      setCoverExiting(false)
      setBookReady(false)
      setView('cover')
      setPageIndex(0)
      if (mode !== 'pop') syncUrl({ view: 'cover', page: 0 }, mode)
    },
    [syncUrl],
  )

  const showBook = useCallback(
    (page: number, mode: 'push' | 'replace' | 'pop' = 'push') => {
      if (coverTimer.current) window.clearTimeout(coverTimer.current)
      setCoverExiting(false)
      setView('book')
      setBookReady(true)
      setPageIndex(page)
      if (mode !== 'pop') syncUrl({ view: 'book', page }, mode)
    },
    [syncUrl],
  )

  useEffect(() => {
    const start = parseHash()
    history.replaceState(
      { view: start.view, page: start.page },
      '',
      toHash(start),
    )

    const onPop = (event: PopStateEvent) => {
      const state = event.state as AppRoute | null
      if (state?.view === 'book') showBook(state.page, 'pop')
      else if (state?.view === 'cover') showCover('pop')
      else {
        const route = parseHash()
        if (route.view === 'book') showBook(route.page, 'pop')
        else showCover('pop')
      }
    }

    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [showBook, showCover])

  const handleOpen = useCallback(() => {
    setCoverExiting(true)
    const delay = reducedMotion ? 0 : 620
    coverTimer.current = window.setTimeout(() => {
      showBook(0, 'push')
    }, delay)
  }, [reducedMotion, showBook])

  const handleRestart = useCallback(() => {
    showCover('push')
  }, [showCover])

  const handlePageChange = useCallback(
    (page: number) => {
      showBook(page, 'push')
    },
    [showBook],
  )

  return (
    <BookAudioProvider>
      <div className="app">
        {view === 'cover' ? (
          <Cover onOpen={handleOpen} isExiting={coverExiting} />
        ) : (
          <BookShell
            isEntering={bookReady}
            pageIndex={pageIndex}
            onPageChange={handlePageChange}
            onRestart={handleRestart}
            onCover={handleRestart}
          />
        )}
      </div>
    </BookAudioProvider>
  )
}

export default App