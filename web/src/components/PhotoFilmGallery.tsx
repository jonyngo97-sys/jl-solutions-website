import { useEffect, useRef, useState } from 'react'
type PhotoItem = {
  image: string
  text: string
  alt: string
  position: string
  width: number
  height: number
}

function photoBase(image: string) {
  return image.replace(/\.webp$/, '')
}

function PhotoPicture({
  item,
  sizes,
  eager = false
}: {
  item: PhotoItem
  sizes: string
  eager?: boolean
}) {
  const base = photoBase(item.image)
  return (
    <picture>
      <source type="image/avif" srcSet={`${base}-960.avif 960w, ${base}.avif ${item.width}w`} sizes={sizes} />
      <img
        src={item.image}
        srcSet={`${base}-960.webp 960w, ${item.image} ${item.width}w`}
        sizes={sizes}
        alt={item.alt}
        width={item.width}
        height={item.height}
        style={{ objectPosition: item.position }}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}

export default function PhotoFilmGallery({
  items,
  galleryLabel,
  reduced,
  onOpen,
  eagerFirst = true
}: {
  items: readonly PhotoItem[]
  showMore: string
  showLess: string
  galleryLabel: string
  reduced: boolean
  onOpen: (index: number) => void
  eagerFirst?: boolean
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const featured = items[0]
  const rest = items.slice(1)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const update = () => {
      const cards = [...track.querySelectorAll<HTMLElement>('.photo-carousel-card')]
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
    const card = track?.querySelectorAll<HTMLElement>('.photo-carousel-card')[index]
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
            <figure key={item.image} className="photo-carousel-card">
              <button type="button" className="photo-frame" onClick={() => onOpen(index)}>
                <PhotoPicture item={item} sizes="92vw" eager={eagerFirst && index === 0} />
                <figcaption className="photo-caption">{item.text}</figcaption>
              </button>
            </figure>
          ))}
        </div>
        <p className="photo-carousel-count" aria-live="polite">
          {active + 1} / {items.length}
        </p>
      </div>

      <div className="photo-showcase hidden md:block">
        {featured ? (
          <figure className="photo-feature">
            <button type="button" className="photo-frame" onClick={() => onOpen(0)}>
              <PhotoPicture item={featured} sizes="(max-width: 1200px) 92vw, 1100px" eager={eagerFirst} />
              <figcaption className="photo-caption">{featured.text}</figcaption>
            </button>
          </figure>
        ) : null}
        <div className="photo-masonry">
          {rest.map((item, index) => (
            <figure key={item.image} className="photo-masonry-card">
              <button type="button" className="photo-frame" onClick={() => onOpen(index + 1)}>
                <PhotoPicture item={item} sizes="(max-width: 1100px) 46vw, 360px" />
                <figcaption className="photo-caption">{item.text}</figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
