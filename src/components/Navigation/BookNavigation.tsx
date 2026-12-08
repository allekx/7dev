import './BookNavigation.css'

interface ChapterTick {
  index: number
  title: string
  startPage: number
}

interface BookNavigationProps {
  pageIndex: number
  totalPages: number
  chapterTitle: string
  chapterIndex: number
  chapters: ChapterTick[]
  canGoBack: boolean
  canGoForward: boolean
  canPrevChapter: boolean
  canNextChapter: boolean
  onBack: () => void
  onForward: () => void
  onPrevChapter: () => void
  onNextChapter: () => void
  onCover: () => void
  onJumpToPage: (page: number) => void
}

export function BookNavigation({
  pageIndex,
  totalPages,
  chapterTitle,
  chapterIndex,
  chapters,
  canGoBack,
  canGoForward,
  canPrevChapter,
  canNextChapter,
  onBack,
  onForward,
  onPrevChapter,
  onNextChapter,
  onCover,
  onJumpToPage,
}: BookNavigationProps) {
  const progress = ((pageIndex + 1) / totalPages) * 100

  return (
    <footer className="book-nav">
      <div className="book-nav__turn">
        <button
          type="button"
          className="book-nav__skip"
          onClick={onPrevChapter}
          disabled={!canPrevChapter}
          aria-label="Capítulo anterior"
        >
          ‹‹
        </button>
        <button
          type="button"
          className="book-nav__arrow"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Página anterior"
        >
          <span aria-hidden>‹</span>
        </button>
      </div>

      <div className="book-nav__progress">
        <span className="book-nav__chapter">{chapterTitle}</span>
        <div
          className="book-nav__track"
          role="progressbar"
          aria-valuenow={pageIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalPages}
          aria-label="Progresso do livro"
        >
          <span className="book-nav__fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="book-nav__chapters" aria-label="Capítulos">
          {chapters.map((chapter) => (
            <button
              key={chapter.index}
              type="button"
              className={`book-nav__tick${chapter.index === chapterIndex ? ' book-nav__tick--active' : ''}`}
              aria-label={`Capítulo ${chapter.index}: ${chapter.title}`}
              aria-current={chapter.index === chapterIndex ? 'true' : undefined}
              title={chapter.title}
              onClick={() => onJumpToPage(chapter.startPage)}
            />
          ))}
        </div>
        <div className="book-nav__meta">
          <button type="button" className="book-nav__cover" onClick={onCover}>
            Capa
          </button>
          <span className="sr-only">
            Página {pageIndex + 1} de {totalPages}
          </span>
          <span className="book-nav__count" aria-hidden>
            {String(chapterIndex).padStart(2, '0')} · {pageIndex + 1}/{totalPages}
          </span>
        </div>
      </div>

      <div className="book-nav__turn">
        <button
          type="button"
          className="book-nav__arrow"
          onClick={onForward}
          disabled={!canGoForward}
          aria-label="Próxima página"
        >
          <span aria-hidden>›</span>
        </button>
        <button
          type="button"
          className="book-nav__skip"
          onClick={onNextChapter}
          disabled={!canNextChapter}
          aria-label="Próximo capítulo"
        >
          ››
        </button>
      </div>
    </footer>
  )
}