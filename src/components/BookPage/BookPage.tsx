import type { ChapterPage } from '../../types/book'
import { cap05CollageLoveNotes } from '../../data/cap05-collage-notes'
import { ClosingSurprise } from '../decor/ClosingSurprise'
import { FloralCorner } from '../decor/FloralCorner'
import { PageDoodles } from '../decor/PageDoodles'
import { SpiderThread } from '../decor/SpiderThread'
import { PhotoCarousel } from '../media/PhotoCarousel'
import { PhotoGallery } from '../media/PhotoGallery'
import { VideoSlot } from '../media/VideoSlot'
import './BookPage.css'

interface BookPageProps {
  page: ChapterPage
  onRestart?: () => void
}

function padChapter(index: number) {
  return String(index).padStart(2, '0')
}

export function BookPage({ page, onRestart }: BookPageProps) {
  const videos = page.videos ?? (page.video ? [page.video] : [])
  const isMediaPage = page.paragraphs.length === 0

  return (
    <article
      className={`book-page book-page--${page.layout}${isMediaPage ? ' book-page--media' : ''}`}
    >
      <FloralCorner corner="tl" />
      <FloralCorner corner="tr" />
      <FloralCorner corner="bl" />
      <FloralCorner corner="br" />
      <PageDoodles page={page} />

      <header className="book-page__header">
        <p className="book-page__chapter">
          Capítulo {padChapter(page.chapterIndex)}
        </p>
        <h2 className="book-page__heading">{page.chapterTitle}</h2>
        {page.dateLabel && page.paragraphs.length > 0 ? (
          <p className="book-page__date">{page.dateLabel}</p>
        ) : null}
        {page.showSpiderDetail && !isMediaPage ? <SpiderThread /> : null}
      </header>

      {page.paragraphs.length > 0 ? (
        <div className="book-page__body">
          {page.paragraphs.map((text, i) => (
            <p key={i} className="book-page__paragraph">
              {text}
            </p>
          ))}
          {page.signature ? (
            <p className="book-page__signature">{page.signature}</p>
          ) : null}
        </div>
      ) : null}

      {page.photos?.length && page.layout === 'carousel' ? (
        <PhotoCarousel photos={page.photos} />
      ) : null}
      {page.photos?.length && page.layout !== 'carousel' ? (
        <PhotoGallery
          photos={page.photos}
          layout={page.layout}
          collageLoveNotes={
            page.id === 'c5-album' ? cap05CollageLoveNotes : undefined
          }
        />
      ) : null}

      {videos.length > 0 ? (
        <div
          className={`book-page__videos${videos.length > 1 ? ' book-page__videos--row' : ''}`}
        >
          {videos.map((video, i) => (
            <VideoSlot key={video.label ?? i} video={video} />
          ))}
        </div>
      ) : null}

      {page.layout === 'calm' && !page.paragraphs.length ? (
        <div className="book-page__pause" aria-hidden />
      ) : null}

      {page.showSurprise ? <ClosingSurprise /> : null}

      {page.showRestart && onRestart ? (
        <button type="button" className="book-page__restart" onClick={onRestart}>
          Rever a história
        </button>
      ) : null}
    </article>
  )
}