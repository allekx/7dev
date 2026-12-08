import type { CSSProperties } from 'react'
import { getPageDoodles } from '../../data/page-doodles'
import type { ChapterPage } from '../../types/book'
import './PageDoodles.css'

interface PageDoodlesProps {
  page: Pick<ChapterPage, 'id'>
}

export function PageDoodles({ page }: PageDoodlesProps) {
  const doodles = getPageDoodles(page)
  if (!doodles.length) return null

  return (
    <div className="page-doodles" aria-hidden>
      {doodles.map((doodle) => (
        <img
          key={`${doodle.corner}-${doodle.src}`}
          className={`page-doodles__img page-doodles__img--${doodle.corner} page-doodles__img--${doodle.size}`}
          src={doodle.src}
          alt=""
          draggable={false}
          loading="lazy"
          decoding="async"
          style={
            {
              '--doodle-rotate': `${doodle.rotate ?? 0}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}