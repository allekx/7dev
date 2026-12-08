import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { chapterPages, getChapterStarts } from '../../data/chapters'
import { usePageTurn } from '../../hooks/usePageTurn'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { ChapterPage } from '../../types/book'
import { BookPage } from '../BookPage/BookPage'
import { BookNavigation } from '../Navigation/BookNavigation'
import { BookMusicPlayer } from '../media/BookMusicPlayer'
import './BookShell.css'

interface BookShellProps {
  isEntering: boolean
  pageIndex: number
  onPageChange: (index: number) => void
  onRestart: () => void
  onCover: () => void
}

interface LeavingPage {
  page: ChapterPage
  dir: 'next' | 'prev'
}

export function BookShell({
  isEntering,
  pageIndex,
  onPageChange,
  onRestart,
  onCover,
}: BookShellProps) {
  const reducedMotion = usePrefersReducedMotion()
  const swipeRef = useRef<HTMLDivElement>(null)
  const lastIndex = useRef(pageIndex)
  const [leaving, setLeaving] = useState<LeavingPage | null>(null)
  const chapters = useMemo(() => getChapterStarts(chapterPages), [])

  const totalPages = chapterPages.length
  const current = chapterPages[pageIndex]
  const canGoBack = pageIndex > 0
  const canGoForward = pageIndex < totalPages - 1

  const prevChapter = chapters.find((item) => item.index === current.chapterIndex - 1)
  const nextChapter = chapters.find((item) => item.index === current.chapterIndex + 1)

  useEffect(() => {
    if (lastIndex.current === pageIndex) return
    if (reducedMotion) {
      lastIndex.current = pageIndex
      setLeaving(null)
      return
    }
    const dir = pageIndex > lastIndex.current ? 'next' : 'prev'
    setLeaving({ page: chapterPages[lastIndex.current], dir })
    lastIndex.current = pageIndex
  }, [pageIndex, reducedMotion])

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === pageIndex) return
      if (nextIndex < 0 || nextIndex >= totalPages) return
      onPageChange(nextIndex)
    },
    [onPageChange, pageIndex, totalPages],
  )

  const goBack = useCallback(() => {
    if (canGoBack) goTo(pageIndex - 1)
  }, [canGoBack, goTo, pageIndex])

  const goForward = useCallback(() => {
    if (canGoForward) goTo(pageIndex + 1)
  }, [canGoForward, goTo, pageIndex])

  const goPrevChapter = useCallback(() => {
    if (prevChapter) goTo(prevChapter.startPage)
  }, [goTo, prevChapter])

  const goNextChapter = useCallback(() => {
    if (nextChapter) goTo(nextChapter.startPage)
  }, [goTo, nextChapter])

  const { dragX, dragging } = usePageTurn(swipeRef, {
    onNext: goForward,
    onPrev: goBack,
    canNext: canGoForward,
    canPrev: canGoBack,
    enabled: true,
  })

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => setLeaving(null), 560)
    return () => window.clearTimeout(timer)
  }, [leaving])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') goForward()
      if (event.key === 'ArrowLeft') goBack()
      if (event.key === 'Home') onCover()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goBack, goForward, onCover])

  const chapterChanged =
    leaving !== null && leaving.page.chapterIndex !== current.chapterIndex
  const closingArrive =
    current.chapterIndex === 8 &&
    leaving !== null &&
    leaving.page.chapterIndex !== 8

  const dragStyle = dragging
    ? {
        transform: `translateX(${dragX * 0.82}px) rotateY(${-dragX / 38}deg) scale(${1 - Math.min(Math.abs(dragX) / 2400, 0.03)})`,
        transition: 'none',
      }
    : undefined

  return (
    <div
      className={`book-shell book-shell--${current.layout}${isEntering ? ' book-shell--entering' : ''}${closingArrive ? ' book-shell--closing-arrive' : ''}`}
      role="main"
    >
      <div className="book-shell__frame">
        <div className="book-shell__binding" aria-hidden />

        <div ref={swipeRef} className="book-shell__viewport">
          {leaving && !reducedMotion ? (
            <div
              key={`${leaving.page.id}-leave`}
              className={`book-shell__page book-shell__page--leaving book-shell__page--leave-${leaving.dir}${chapterChanged ? ' book-shell__page--leave-chapter' : ''}`}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) setLeaving(null)
              }}
              aria-hidden
            >
              <BookPage page={leaving.page} />
            </div>
          ) : null}

          <div
            key={current.id}
            className={[
              'book-shell__page',
              dragging ? 'book-shell__page--dragging' : '',
              leaving && !reducedMotion
                ? `book-shell__page--enter-${leaving.dir}`
                : '',
              chapterChanged && !reducedMotion
                ? 'book-shell__page--enter-chapter'
                : '',
              closingArrive && !reducedMotion
                ? 'book-shell__page--enter-closing'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={dragStyle}
          >
            <BookPage page={current} onRestart={onRestart} />
          </div>
        </div>

        <div className="book-shell__footer">
          <BookNavigation
            pageIndex={pageIndex}
            totalPages={totalPages}
            chapterTitle={current.chapterTitle}
            chapterIndex={current.chapterIndex}
            chapters={chapters}
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            canPrevChapter={Boolean(prevChapter)}
            canNextChapter={Boolean(nextChapter)}
            onBack={goBack}
            onForward={goForward}
            onPrevChapter={goPrevChapter}
            onNextChapter={goNextChapter}
            onCover={onCover}
            onJumpToPage={goTo}
          />

          <BookMusicPlayer />
        </div>
      </div>
    </div>
  )
}