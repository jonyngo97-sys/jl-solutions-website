import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import EventReel from '@/components/EventReel'
import MediaLightbox, { type LightboxItem } from '@/components/MediaLightbox'
import PhotoFilmGallery from '@/components/PhotoFilmGallery'
import { copyFor } from '@/content/copy'
import { eventClubIntro } from '@/content/eventClub'
import { longPageFor } from '@/content/longPages'
import { serviceFromPath, servicePageFor } from '@/content/servicePages'
import { eventClubGallery, laserPhotos, laserVideos, photoFilmGallery, quoteNote, vatNote } from '@/content/site'
import { homePath, localeFromPath } from '@/locale'
import { openEnquiry, useReducedMotion } from '@/motion'

export default function ServicePage() {
  const reduced = useReducedMotion()
  const location = useLocation()
  const locale = localeFromPath(location.pathname)
  const route = serviceFromPath(location.pathname)
  const copy = copyFor(locale)
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null)

  if (!route) return null
  const page = servicePageFor(locale, route)
  const photoItems: LightboxItem[] = photoFilmGallery.map(item => ({
    src: item.image,
    alt: locale === 'en' ? item.altEn : locale === 'vi' ? item.altVi : item.alt,
    caption: locale === 'en' ? item.textEn : locale === 'vi' ? item.textVi : item.text
  }))
  const eventItems = eventClubGallery.map(item => ({
    ...item,
    text: locale === 'en' ? item.textEn : locale === 'vi' ? item.textVi : item.text,
    alt: locale === 'en' ? item.altEn : locale === 'vi' ? item.altVi : item.alt
  }))
  const eventLightbox: LightboxItem[] = [
    ...eventItems.map(item => ({ src: item.image, alt: item.alt, caption: item.text })),
    {
      src: '/assets/event-club-reel-poster.webp',
      alt: locale === 'en'
        ? 'Club video Berlin: DJs at the decks in front of the crowd'
        : locale === 'vi'
          ? 'Video club Berlin: DJ tại bàn mixer trước khán giả'
          : 'Clubvideo Berlin: DJs am Pult vor dem Publikum',
      caption: locale === 'en' ? 'Club reel' : locale === 'vi' ? 'Clip club' : 'Club-Clip',
      video: '/assets/event-club-reel.mp4'
    }
  ]
  const longPage = longPageFor(locale, route ?? '')
  const laserItems: LightboxItem[] = [
    ...laserPhotos.map(item => ({ src: item.image, alt: item.alt, caption: copy.laserCaptions[item.text] || item.text })),
    ...laserVideos.map(item => ({ src: item.poster, alt: item.alt, caption: copy.laserCaptions[item.text] || item.text, video: item.video }))
  ]

  return (
    <main className="service-page mx-auto max-w-6xl px-5 pb-20 pt-28">
      <nav className="mb-6 text-sm text-zinc-400" aria-label="Brotkrumen">
        <a href={homePath(locale)}>{locale === 'en' ? 'Home' : locale === 'vi' ? 'Trang chủ' : 'Startseite'}</a>
        <span aria-hidden="true"> / </span>
        <span>{page.title}</span>
      </nav>
      <p className="text-xs tracking-[0.22em] text-zinc-400">{page.kicker}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{page.title}</h1>
      <p className="mt-4 max-w-2xl text-zinc-300">{page.lead}</p>
      <a
        href={`mailto:jonyngo@jlsolutions.info?subject=${encodeURIComponent(page.cta)}&body=${encodeURIComponent(page.note)}`}
        data-enquiry={page.enquiry}
        data-offer-note={page.note}
        onClick={event => openEnquiry(event, page.enquiry, page.note)}
        className="btn-gold mt-7"
      >
        {page.cta}
      </a>

      {route === 'photo-film' || route === 'food-video-berlin' ? (
        <PhotoFilmGallery
          items={photoFilmGallery.map(item => ({
            ...item,
            text: locale === 'en' ? item.textEn : locale === 'vi' ? item.textVi : item.text,
            alt: locale === 'en' ? item.altEn : locale === 'vi' ? item.altVi : item.alt
          }))}
          showMore={copy.photoShowMore}
          showLess={copy.photoShowLess}
          galleryLabel={copy.photoGalleryLabel}
          reduced={reduced}
          onOpen={index => setLightbox({ items: photoItems, index })}
        />
      ) : null}

      {route === 'eventfotografie-berlin' ? (
        <section className="event-portfolio mt-10" aria-labelledby="event-portfolio-heading">
          <h2 id="event-portfolio-heading" className="text-2xl font-semibold tracking-tight">
            {locale === 'en' ? 'Club and concert photography' : locale === 'vi' ? 'Ảnh club và hòa nhạc' : 'Club- und Konzertfotografie'}
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">{eventClubIntro(locale)}</p>
          <EventReel
            reduced={reduced}
            label={eventLightbox[eventLightbox.length - 1].alt}
            caption={locale === 'en' ? 'Club reel from the shoot' : locale === 'vi' ? 'Clip club từ buổi chụp' : 'Club-Clip aus dem Shooting'}
            playLabel={locale === 'en' ? 'Play reel' : locale === 'vi' ? 'Phát clip' : 'Clip abspielen'}
          />
          <div className="mt-4">
            <button
              type="button"
              className="text-sm tracking-[0.12em] text-[#e0a045]"
              onClick={() => setLightbox({ items: eventLightbox, index: eventLightbox.length - 1 })}
            >
              {locale === 'en' ? 'Open reel' : locale === 'vi' ? 'Mở clip' : 'Clip öffnen'}
            </button>
          </div>
          <PhotoFilmGallery
            items={eventItems}
            showMore=""
            showLess=""
            galleryLabel={locale === 'en' ? 'Event photography gallery' : locale === 'vi' ? 'Bộ ảnh sự kiện' : 'Galerie Eventfotografie'}
            reduced={reduced}
            eagerFirst={false}
            onOpen={index => setLightbox({ items: eventLightbox, index })}
          />
        </section>
      ) : null}

      {route === 'gravur' ? (
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {laserPhotos.map((item, index) => (
            <figure key={item.image} className="gallery-card">
              <button type="button" className="block w-full text-left" onClick={() => setLightbox({ items: laserItems, index })}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[3/4] w-full object-cover"
                  style={{ objectPosition: item.position }}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption className="gallery-caption">{copy.laserCaptions[item.text] || item.text}</figcaption>
            </figure>
          ))}
          {laserVideos.map((item, index) => (
            <figure key={item.video} className="gallery-card relative">
              <span className="video-badge">{copy.videoBadge}</span>
              {reduced ? (
                <img src={item.poster} alt={item.alt} className="aspect-[4/5] w-full object-cover" loading="lazy" decoding="async" />
              ) : (
                <video className="aspect-[4/5] w-full object-cover" autoPlay muted loop playsInline poster={item.poster} preload="metadata" aria-label={item.alt}>
                  <source src={item.video} type="video/mp4" />
                </video>
              )}
              <figcaption className="gallery-caption">
                <span>{copy.laserCaptions[item.text] || item.text}</span>
                <button
                  type="button"
                  className="text-xs tracking-[0.12em] text-[#e0a045]"
                  onClick={() => setLightbox({ items: laserItems, index: laserPhotos.length + index })}
                >
                  {copy.videoBadge}
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      {route === 'events' ? (
        <figure className="service-hero-photo mt-10">
          <img
            src="/assets/event-wedding-couple.webp"
            alt={copy.services.events.alt}
            className="max-h-[42rem] w-full rounded-3xl object-contain bg-[#0b0b0d]"
            width={1500}
            height={1500}
            decoding="async"
          />
        </figure>
      ) : null}

      {route === 'smart-qr' || route === 'digital' ? (
        <div className="mt-10 grid items-start gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <figure className="phone-mock phone-mock-feature">
            <img
              src="/assets/smartqr-guest-mobile-hero.webp"
              alt={copy.digitalQrAlt}
              width={1082}
              height={2427}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{copy.digitalQrCaption}</figcaption>
          </figure>
          <figure className="browser-frame">
            <div className="browser-bar">
              <span className="browser-dots" aria-hidden="true"><span /><span /><span /></span>
              <span className="browser-label">{copy.digitalGuestFrameLabel}</span>
            </div>
            <img
              src="/assets/smartqr-guest-desktop.webp"
              alt={copy.digitalGuestDesktopAlt}
              className="h-auto w-full object-contain"
              width={1905}
              height={1072}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="gallery-caption">{copy.digitalGuestDesktopCaption}</figcaption>
          </figure>
        </div>
      ) : null}

      {route === 'growth-ai' || route === 'digital' ? (
        <figure className="browser-frame mt-8">
          <div className="browser-bar">
            <span className="browser-dots" aria-hidden="true"><span /><span /><span /></span>
            <span className="browser-label">{copy.digitalFrameLabel}</span>
          </div>
          <img
            src="/assets/growth-ai-dashboard.webp"
            alt={copy.digitalDashboardAlt}
            className="h-auto w-full object-contain"
            width={1905}
            height={1072}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="gallery-caption">{copy.digitalDashboardCaption}</figcaption>
        </figure>
      ) : null}

      {longPage ? (
        <div className="mt-12 grid gap-8">
          {longPage.sections.map(section => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">{section.body}</p>
            </section>
          ))}
          <nav className="flex flex-col gap-2 text-sm" aria-label={locale === 'en' ? 'Related services' : locale === 'vi' ? 'Dịch vụ liên quan' : 'Weitere Leistungen'}>
            {longPage.links.map(link => (
              <a key={link.href} className="text-[#f0d7a4]" href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>
      ) : null}

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {page.points.map(point => (
          <article key={point.title} className="rounded-3xl border border-[#e0a045]/25 bg-black/30 p-5">
            <h2 className="text-xl font-semibold">{point.title}</h2>
            <p className="mt-2 text-sm text-zinc-300">{point.body}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-sm text-zinc-400">{locale === 'de' ? quoteNote : copy.quoteNote}</p>
      <p className="mt-2 text-sm text-zinc-400">{locale === 'de' ? vatNote : copy.vatNote}</p>
      <a href={homePath(locale)} className="btn-ghost mt-8 inline-flex">
        {locale === 'en' ? 'Back to the homepage' : locale === 'vi' ? 'Về trang chủ' : 'Zur Startseite'}
      </a>

      <MediaLightbox
        items={lightbox?.items ?? null}
        index={lightbox?.index ?? 0}
        closeLabel={copy.lightboxClose}
        prevLabel={copy.lightboxPrev}
        nextLabel={copy.lightboxNext}
        onClose={() => setLightbox(null)}
        onIndexChange={next => setLightbox(current => current ? { ...current, index: next } : current)}
      />
    </main>
  )
}
