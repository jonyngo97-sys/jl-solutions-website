import { useEffect } from 'react'

export type LightboxItem = {
  src: string
  alt: string
  caption: string
  video?: string
}

export default function MediaLightbox({
  item,
  closeLabel,
  onClose
}: {
  item: LightboxItem | null
  closeLabel: string
  onClose: () => void
}) {
  useEffect(() => {
    if (!item) return undefined
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label={closeLabel}>
        ×
      </button>
      <figure className="lightbox-figure" onClick={event => event.stopPropagation()}>
        {item.video ? (
          <video className="lightbox-media" src={item.video} poster={item.src} controls autoPlay muted loop playsInline />
        ) : (
          <img className="lightbox-media" src={item.src} alt={item.alt} />
        )}
        <figcaption>{item.caption}</figcaption>
      </figure>
    </div>
  )
}
