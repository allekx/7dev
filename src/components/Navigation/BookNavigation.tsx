import './BookNavigation.css'

interface BookNavigationProps {
  pageIndex: number
  totalPages: number
  canGoBack: boolean
  canGoForward: boolean
  canPrevChapter: boolean
  canNextChapter: boolean
  onBack: () => void
  onForward: () => void
  onPrevChapter: () => void
  onNextChapter: () => void
}

export function BookNavigation({
  pageIndex,
  totalPages,
  canGoBack,
  canGoForward,
  canPrevChapter,
  canNextChapter,
  onBack,
  onForward,
  onPrevChapter,
  onNextChapter,
}: BookNavigationProps) {
  const progress = ((pageIndex + 1) / totalPages) * 100

  return (
    <footer className="book-nav">
      <div className="book-nav__turn book-nav__turn--start">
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

      <div
        className="book-nav__center"
        role="progressbar"
        aria-valuenow={pageIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalPages}
        aria-label={`Página ${pageIndex + 1} de ${totalPages}`}
      >
        <div className="book-nav__track">
          <span className="book-nav__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="book-nav__page" aria-hidden>
          {pageIndex + 1}
          <span className="book-nav__page-sep">/</span>
          {totalPages}
        </span>
      </div>

      <div className="book-nav__turn book-nav__turn--end">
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