import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export type LightboxItem = {
  src: string
  alt: string
  caption: string
  video?: string
}

const FOCUSABLE = 'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'

export default function MediaLightbox({
  items,
  index,
  closeLabel,
  prevLabel,
  nextLabel,
  onClose,
  onIndexChange
}: {
  items: LightboxItem[] | null
  index: number
  closeLabel: string
  prevLabel: string
  nextLabel: string
  onClose: () => void
  onIndexChange: (index: number) => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const item = items?.[index] ?? null
  const open = Boolean(item && items)

  useEffect(() => {
    if (!open) return undefined
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const root = document.getElementById('root')
    const chat = document.getElementById('jl-contact-chat')
    const previousChatVisibility = chat?.style.visibility ?? ''
    root?.setAttribute('inert', '')
    chat?.setAttribute('inert', '')
    if (chat) chat.style.visibility = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      root?.removeAttribute('inert')
      chat?.removeAttribute('inert')
      if (chat) chat.style.visibility = previousChatVisibility
      triggerRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open || !items) return undefined
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % items.length)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + items.length) % items.length)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const nodes = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, items, index, onClose, onIndexChange])

  if (!item || !items) return null

  const go = (next: number) => onIndexChange((next + items.length) % items.length)

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label={closeLabel}>
        ×
      </button>
      <button
        type="button"
        className="lightbox-nav lightbox-prev"
        aria-label={prevLabel}
        onClick={event => {
          event.stopPropagation()
          go(index - 1)
        }}
      >
        ‹
      </button>
      <figure className="lightbox-figure" onClick={event => event.stopPropagation()}>
        {item.video ? (
          <video className="lightbox-media" src={item.video} poster={item.src} controls autoPlay muted loop playsInline />
        ) : (
          <img className="lightbox-media" src={item.src} alt={item.alt} />
        )}
        <figcaption>
          <span>{item.caption}</span>
          <span className="lightbox-count">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-nav lightbox-next"
        aria-label={nextLabel}
        onClick={event => {
          event.stopPropagation()
          go(index + 1)
        }}
      >
        ›
      </button>
    </div>,
    document.body
  )
}
