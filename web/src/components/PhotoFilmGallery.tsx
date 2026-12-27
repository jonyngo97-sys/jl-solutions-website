import { useEffect, useRef, useState } from 'react'
import type { photoFilmGallery } from '@/content/site'

type PhotoItem = (typeof photoFilmGallery)[number]

const DESKTOP_PREVIEW = 6

export default function PhotoFilmGallery({
  items,
  showMore,
  showLess,
  galleryLabel,
  reduced,
  onOpen
}: {
  items: readonly PhotoItem[]
  showMore: string
  showLess: string
  galleryLabel: string
  reduced: boolean
  onOpen: (index: number) => void
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? items : items.slice(0, DESKTOP_PREVIEW)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const update = () => {
      const cards = [...track.querySelectorAll<HTMLElement>('.gallery-card')]
      if (!cards.length) return
      const left = track.scrollLeft
      let best = 0
      let distance = Number.POSITIVE_INFINITY
      cards.forEach((card, index) => {
        const next = Math.abs(card.offsetLeft - track.offsetLeft - left)
        if (next < distance) {
          distance = next
          best = index
        }
      })
      setActive(best)
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    return () => track.removeEventListener('scroll', update)
  }, [items.length])

  const scrollTo = (index: number) => {
    const track = trackRef.current
    const card = track?.querySelectorAll<HTMLElement>('.gallery-card')[index]
    if (!track || !card) return
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: reduced ? 'auto' : 'smooth'
    })
  }

  return (
    <div className="photo-gallery mt-8">
      <div className="photo-carousel-shell md:hidden">
        <div
          ref={trackRef}
          className="photo-carousel"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={galleryLabel}
          onKeyDown={event => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              scrollTo(Math.min(active + 1, items.length - 1))
            }
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              scrollTo(Math.max(active - 1, 0))
            }
          }}
        >
          {items.map((item, index) => (
            <figure key={item.image} className="gallery-card photo-carousel-card">
              <button type="button" className="block w-full" onClick={() => onOpen(index)}>
                <img
                  src={item.image}
                  alt={item.alt}
                  style={{ objectPosition: item.position }}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption className="gallery-caption">{item.text}</figcaption>
            </figure>
          ))}
        </div>
        <p className="photo-carousel-count" aria-live="polite">
          {active + 1} / {items.length}
        </p>
      </div>

      <div className="photo-grid hidden md:grid">
        {visible.map(item => {
          const index = items.findIndex(entry => entry.image === item.image)
          return (
            <figure key={item.image} className="gallery-card">
              <button type="button" className="block w-full" onClick={() => onOpen(index)}>
                <img
                  src={item.image}
                  alt={item.alt}
                  style={{ objectPosition: item.position }}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption className="gallery-caption">{item.text}</figcaption>
            </figure>
          )
        })}
      </div>

      {items.length > DESKTOP_PREVIEW ? (
        <div className="photo-more hidden md:flex">
          <button
            type="button"
            className="btn-ghost"
            aria-expanded={expanded}
            onClick={() => setExpanded(value => !value)}
          >
            {expanded ? showLess : showMore}
          </button>
        </div>
      ) : null}
    </div>
  )
}
