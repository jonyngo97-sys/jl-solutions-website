import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Aurora from '@/components/Aurora'
import BlurText from '@/components/BlurText'
import CircularGallery from '@/components/CircularGallery'
import ClickSpark from '@/components/ClickSpark'
import FadeContent from '@/components/FadeContent'
import Magnet from '@/components/Magnet'
import MediaLightbox, { type LightboxItem } from '@/components/MediaLightbox'
import PhotoFilmGallery from '@/components/PhotoFilmGallery'
import ScrollVelocity from '@/components/ScrollVelocity'
import ShinyText from '@/components/ShinyText'
import SpotlightCard from '@/components/SpotlightCard'
import SplitText from '@/components/SplitText'
import { copyFor } from '@/content/copy'
import { gallery, laserPhotos, laserVideos, materials, photoFilmGallery, quoteNote, services, steps, vatNote } from '@/content/site'
import { homePath, localeFromPath } from '@/locale'
import { openEnquiry, useReducedMotion } from '@/motion'

const goldText = '#f7f1e8'
const goldShine = '#e0a045'

function GoldText({ text, className = 'block' }: { text: string; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <ShinyText
      text={text}
      disabled={reduced}
      color={goldText}
      shineColor={goldShine}
      speed={5}
      shineWidth={28}
      softness={0.85}
      className={className}
    />
  )
}

function GoldHeading({ text, className }: { text: string; className: string }) {
  return (
    <h2 className={className}>
      <GoldText text={text} />
    </h2>
  )
}

export default function Home() {
  const reduced = useReducedMotion()
  const locale = localeFromPath(useLocation().pathname)
  const copy = copyFor(locale)
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null)
  const laserItems: LightboxItem[] = [
    ...laserPhotos.map(item => ({
      src: item.image,
      alt: item.alt,
      caption: copy.laserCaptions[item.text] || item.text
    })),
    ...laserVideos.map(item => ({
      src: item.poster,
      alt: item.alt,
      caption: copy.laserCaptions[item.text] || item.text,
      video: item.video
    }))
  ]
  const photoItems: LightboxItem[] = photoFilmGallery.map(item => ({
    src: item.image,
    alt: item.alt,
    caption: item.text
  }))
  const processSteps = locale === 'de' ? steps : [
    { title: locale === 'en' ? 'Discuss' : 'Trao đổi', body: locale === 'en' ? 'You tell us what you have in mind.' : 'Bạn kể cho chúng tôi dự định của mình.' },
    { title: locale === 'en' ? 'Create' : 'Thiết kế', body: locale === 'en' ? 'We agree the solution with you.' : 'Chúng tôi thống nhất giải pháp cùng bạn.' },
    { title: locale === 'en' ? 'Get started' : 'Bắt đầu', body: locale === 'en' ? 'You use your product in daily work.' : 'Bạn đưa sản phẩm vào sử dụng hằng ngày.' }
  ]

  return (
    <main>
      <section id="start" className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-12 pt-32 lg:min-h-[86svh] lg:items-center lg:pb-10 lg:pt-24 sm:px-10">
        {reduced ? (
          <img
            src="/assets/laser-family-reindeer-wide.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0">
            <Aurora
              colorStops={['#120c08', '#a86528', '#e8c27a', '#6e301c']}
              amplitude={0.72}
              blend={0.38}
              brightness={0.58}
              glow={0.28}
            />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/18 to-[#050505]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="text-left">
            <p className="hero-kicker mb-6">{copy.heroKicker}</p>
            {reduced ? (
              <h1 className="hero-title w-full text-left text-[2.2rem] font-semibold min-[400px]:text-5xl sm:text-6xl lg:text-[4.6rem]">
                {copy.heroTitle}
                <span className="mt-2 block">{copy.heroAccent}</span>
              </h1>
            ) : (
              <>
                <SplitText
                  key={`${locale}-title`}
                  text={copy.heroTitle}
                  tag="h1"
                  effect="rise"
                  splitType="words"
                  textAlign="left"
                  color="#ffffff"
                  className="hero-title w-full text-left text-[2.2rem] font-semibold text-white min-[400px]:text-5xl sm:text-6xl lg:text-[4.6rem]"
                />
                <ShinyText
                  text={copy.heroAccent}
                  className="hero-title mt-2 block w-full text-left text-[2.2rem] font-semibold min-[400px]:text-5xl sm:text-6xl lg:text-[4.6rem]"
                  color="#f7f1e8"
                  shineColor="#e0a045"
                  speed={3}
                />
              </>
            )}
            <div className="mt-6 max-w-xl text-left text-[1.05rem] leading-relaxed text-zinc-200 sm:text-lg">
              {reduced ? (
                <p>{copy.heroLead}</p>
              ) : (
                <BlurText
                  key={`${locale}-lead`}
                  text={copy.heroLead}
                  animateBy="words"
                  effect="blur"
                  trigger="load"
                  delay={40}
                  stepDuration={0.28}
                />
              )}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ClickSpark sparkColor={['#e0a045', '#fff6e8']} shape="star" className="w-full sm:w-auto">
                <Magnet magnetStrength={0.25} maxOffset={10} wrapperClassName="w-full sm:w-auto">
                  <a href={homePath(locale, '#leistungen')} className="btn-gold w-full sm:w-auto">
                    {copy.heroPrimary}
                  </a>
                </Magnet>
              </ClickSpark>
              <a
                href={homePath(locale, '#kontakt')}
                data-enquiry="all"
                onClick={event => openEnquiry(event, 'all', '')}
                className="btn-ghost w-full sm:w-auto"
              >
                {copy.heroSecondary}
              </a>
            </div>
            <div className="hero-mobile-stack relative mt-8 h-52 lg:hidden" aria-label={copy.heroProductsAlt}>
              <picture>
                <source type="image/avif" srcSet="/assets/laser-sushi-house-slate-960.avif 960w, /assets/laser-sushi-house-slate.avif 1200w" sizes="58vw" />
                <img
                  src="/assets/laser-sushi-house-slate.webp"
                  srcSet="/assets/laser-sushi-house-slate-960.webp 960w, /assets/laser-sushi-house-slate.webp 1200w"
                  sizes="58vw"
                  alt={copy.heroProductsAlt}
                  className="hero-stack-card left-0 top-3 h-[11.4rem] w-[58%] -rotate-2"
                  width={1200}
                  height={1600}
                  decoding="async"
                />
              </picture>
              <picture>
                <source type="image/avif" srcSet="/assets/laser-family-reindeer-wide-960.avif 960w, /assets/laser-family-reindeer-wide.avif 1600w" sizes="52vw" />
                <img
                  src="/assets/laser-family-reindeer-wide.webp"
                  srcSet="/assets/laser-family-reindeer-wide-960.webp 960w, /assets/laser-family-reindeer-wide.webp 1600w"
                  sizes="52vw"
                  alt={copy.heroWorkshopAlt}
                  className="hero-stack-card right-0 top-0 h-[7.4rem] w-[52%] rotate-2"
                  width={1600}
                  height={900}
                  decoding="async"
                />
              </picture>
              <picture>
                <source type="image/avif" srcSet="/assets/smartqr-guest-desktop-960.avif 960w, /assets/smartqr-guest-desktop.avif 1905w" sizes="48vw" />
                <img
                  src="/assets/smartqr-guest-desktop.webp"
                  srcSet="/assets/smartqr-guest-desktop-960.webp 960w, /assets/smartqr-guest-desktop.webp 1905w"
                  sizes="48vw"
                  alt={copy.heroQrAlt}
                  className="hero-stack-card bottom-0 right-1 h-[6.6rem] w-[48%] -rotate-1 object-cover object-top"
                  width={1905}
                  height={1072}
                  decoding="async"
                />
              </picture>
            </div>
          </div>
          <div className="relative hidden h-[560px] lg:block">
            <picture>
              <source type="image/avif" srcSet="/assets/laser-family-reindeer-wide-960.avif 960w, /assets/laser-family-reindeer-wide.avif 1600w" sizes="420px" />
              <img
                src="/assets/laser-family-reindeer-wide.webp"
                srcSet="/assets/laser-family-reindeer-wide-960.webp 960w, /assets/laser-family-reindeer-wide.webp 1600w"
                sizes="420px"
                alt={copy.heroWorkshopAlt}
                className="hero-stack-card right-2 top-2 h-[15.5rem] w-[78%] -rotate-3"
                width={1600}
                height={900}
                decoding="async"
              />
            </picture>
            <picture>
              <source type="image/avif" srcSet="/assets/laser-sushi-house-slate-960.avif 960w, /assets/laser-sushi-house-slate.avif 1200w" sizes="380px" />
              <img
                src="/assets/laser-sushi-house-slate.webp"
                srcSet="/assets/laser-sushi-house-slate-960.webp 960w, /assets/laser-sushi-house-slate.webp 1200w"
                sizes="380px"
                alt={copy.heroProductsAlt}
                className="hero-stack-card left-0 top-[11.5rem] h-[14.5rem] w-[70%] rotate-2"
                width={1200}
                height={1600}
                decoding="async"
              />
            </picture>
            <picture>
              <source type="image/avif" srcSet="/assets/smartqr-guest-desktop-960.avif 960w, /assets/smartqr-guest-desktop.avif 1905w" sizes="340px" />
              <img
                src="/assets/smartqr-guest-desktop.webp"
                srcSet="/assets/smartqr-guest-desktop-960.webp 960w, /assets/smartqr-guest-desktop.webp 1905w"
                sizes="340px"
                alt={copy.heroQrAlt}
                className="hero-stack-card bottom-1 right-0 h-[13.75rem] w-[62%] rotate-1 object-cover object-top"
                width={1905}
                height={1072}
                decoding="async"
              />
            </picture>
          </div>
        </div>
      </section>

      <section aria-label={copy.servicesEyebrow} className="border-y border-white/10 py-6">
        {reduced ? (
          <p className="px-5 text-center text-2xl font-semibold tracking-tight sm:text-4xl">
            {copy.marqueeStatic}
          </p>
        ) : (
          <ScrollVelocity
            texts={copy.marquee}
            velocity={40}
            numCopies={6}
            className="text-zinc-100"
          />
        )}
      </section>

      <section id="leistungen" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <FadeContent>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.servicesEyebrow}</p>
          <GoldHeading
            text={copy.servicesTitle}
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">{copy.servicesLead}</p>
        </FadeContent>
        <FadeContent className="mt-10 grid gap-5 md:grid-cols-2" stagger={0.08} duration={0.7} blur={8}>
          {services.map(service => {
            const text = copy.services[service.key]
            return (
              <SpotlightCard
                key={service.key}
                className="service-card overflow-hidden rounded-3xl"
                spotlightColor="#e0a045"
                intensity={0.18}
                borderGlow={0.72}
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={text.alt}
                    className="aspect-[16/10] w-full object-cover"
                    style={'imagePosition' in service ? { objectPosition: service.imagePosition } : undefined}
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs tracking-[0.16em] text-zinc-400">{service.num} / 04</p>
                  <h3 className="mt-2 text-2xl font-semibold">
                    <GoldText text={text.title} />
                  </h3>
                  <p className="mt-1 text-sm text-[#e0a045]">{text.line}</p>
                  <p className="mt-3 text-zinc-300">{text.body}</p>
                </div>
              </SpotlightCard>
            )
          })}
        </FadeContent>
      </section>

      <div className="section-rule" />

      <section id="laser-cut" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <FadeContent>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.laserEyebrow}</p>
          <GoldHeading
            text={copy.laserTitle}
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">{copy.laserLead}</p>
        </FadeContent>
        <FadeContent className="mt-8 grid gap-4 md:grid-cols-3" stagger={0.07} duration={0.65} blur={6}>
          {laserPhotos.map((item, index) => (
            <figure key={item.image} className="gallery-card">
              <button
                type="button"
                className="block w-full text-left"
                onClick={() => setLightbox({ items: laserItems, index })}
              >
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
        </FadeContent>
        <FadeContent className="mt-4 grid gap-4 sm:grid-cols-2" stagger={0.08} duration={0.65} blur={6}>
          {laserVideos.map((item, index) => (
            <figure key={item.video} className="gallery-card relative">
              <span className="video-badge">{copy.videoBadge}</span>
              {reduced ? (
                <img
                  src={item.poster}
                  alt={item.alt}
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: item.position }}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <video
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: item.position }}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={item.poster}
                  preload="metadata"
                  aria-label={item.alt}
                >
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
        </FadeContent>
      </section>

      <div className="section-rule" />

      <section id="photo-film" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <FadeContent>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.photoEyebrow}</p>
          <GoldHeading
            text={copy.photoTitle}
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">{copy.photoLead}</p>
        </FadeContent>
        <PhotoFilmGallery
          items={photoFilmGallery}
          showMore={copy.photoShowMore}
          showLess={copy.photoShowLess}
          galleryLabel={copy.photoGalleryLabel}
          reduced={reduced}
          onOpen={index => setLightbox({ items: photoItems, index })}
        />
      </section>

      <div className="section-rule" />

      <section id="digital" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <FadeContent>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.digitalEyebrow}</p>
          <GoldHeading
            text={copy.digitalTitle}
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-zinc-300">{copy.digitalLead}</p>
        </FadeContent>
        <div className="product-showcase mt-8 grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.72fr)]">
          <figure className="browser-frame">
            <div className="browser-bar">
              <span className="browser-dots" aria-hidden="true"><span /><span /><span /></span>
              <span className="browser-label">{copy.digitalFrameLabel}</span>
            </div>
            <picture>
              <source
                type="image/avif"
                srcSet="/assets/growth-ai-dashboard-960.avif 960w, /assets/growth-ai-dashboard.avif 1905w"
                sizes="(max-width: 1024px) 92vw, 720px"
              />
              <img
                src="/assets/growth-ai-dashboard.webp"
                srcSet="/assets/growth-ai-dashboard-960.webp 960w, /assets/growth-ai-dashboard.webp 1905w"
                sizes="(max-width: 1024px) 92vw, 720px"
                alt={copy.digitalDashboardAlt}
                className="h-auto w-full object-contain"
                width={1905}
                height={1072}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption className="gallery-caption">{copy.digitalDashboardCaption}</figcaption>
          </figure>
          <figure className="phone-mock phone-mock-feature">
            <picture>
              <source
                type="image/avif"
                srcSet="/assets/smartqr-guest-mobile-hero-540.avif 540w, /assets/smartqr-guest-mobile-hero.avif 1082w"
                sizes="(max-width: 1024px) 70vw, 280px"
              />
              <img
                src="/assets/smartqr-guest-mobile-hero.webp"
                srcSet="/assets/smartqr-guest-mobile-hero-540.webp 540w, /assets/smartqr-guest-mobile-hero.webp 1082w"
                sizes="(max-width: 1024px) 70vw, 280px"
                alt={copy.digitalQrAlt}
                width={1082}
                height={2427}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>{copy.digitalQrCaption}</figcaption>
          </figure>
        </div>
        <div className="phone-row mt-5">
          {[
            {
              src: '/assets/smartqr-guest-mobile-story.webp',
              srcSet: '/assets/smartqr-guest-mobile-story-540.webp 540w, /assets/smartqr-guest-mobile-story.webp 1082w',
              avif: '/assets/smartqr-guest-mobile-story-540.avif 540w, /assets/smartqr-guest-mobile-story.avif 1082w',
              alt: copy.digitalPhoneStoryAlt,
              caption: copy.digitalPhoneStoryCaption,
              width: 1082,
              height: 2427
            },
            {
              src: '/assets/smartqr-guest-mobile-recommendation.webp',
              srcSet: '/assets/smartqr-guest-mobile-recommendation.webp 397w',
              avif: '/assets/smartqr-guest-mobile-recommendation.avif 397w',
              alt: copy.digitalPhoneRecommendAlt,
              caption: copy.digitalPhoneRecommendCaption,
              width: 397,
              height: 924
            }
          ].map(item => (
            <figure key={item.src} className="phone-mock">
              <picture>
                <source type="image/avif" srcSet={item.avif} sizes="(max-width: 768px) 62vw, 210px" />
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(max-width: 768px) 62vw, 210px"
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <figure className="browser-frame mt-5">
          <div className="browser-bar">
            <span className="browser-dots" aria-hidden="true"><span /><span /><span /></span>
            <span className="browser-label">{copy.digitalGuestFrameLabel}</span>
          </div>
          <picture>
            <source
              type="image/avif"
              srcSet="/assets/smartqr-guest-desktop-960.avif 960w, /assets/smartqr-guest-desktop.avif 1905w"
              sizes="(max-width: 1024px) 92vw, 1100px"
            />
            <img
              src="/assets/smartqr-guest-desktop.webp"
              srcSet="/assets/smartqr-guest-desktop-960.webp 960w, /assets/smartqr-guest-desktop.webp 1905w"
              sizes="(max-width: 1024px) 92vw, 1100px"
              alt={copy.digitalGuestDesktopAlt}
              className="h-auto w-full object-contain"
              width={1905}
              height={1072}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption className="gallery-caption">{copy.digitalGuestDesktopCaption}</figcaption>
        </figure>
        <div className="admin-row mt-5">
          {[
            {
              src: '/assets/smartqr-admin-qr.webp',
              srcSet: '/assets/smartqr-admin-qr-960.webp 960w, /assets/smartqr-admin-qr.webp 1905w',
              avif: '/assets/smartqr-admin-qr-960.avif 960w, /assets/smartqr-admin-qr.avif 1905w',
              alt: copy.digitalAdminQrAlt,
              caption: copy.digitalAdminQrCaption
            },
            {
              src: '/assets/smartqr-admin-menu.webp',
              srcSet: '/assets/smartqr-admin-menu-960.webp 960w, /assets/smartqr-admin-menu.webp 1905w',
              avif: '/assets/smartqr-admin-menu-960.avif 960w, /assets/smartqr-admin-menu.avif 1905w',
              alt: copy.digitalAdminMenuAlt,
              caption: copy.digitalAdminMenuCaption
            },
            {
              src: '/assets/smartqr-admin-recommendation.webp',
              srcSet: '/assets/smartqr-admin-recommendation-960.webp 960w, /assets/smartqr-admin-recommendation.webp 1905w',
              avif: '/assets/smartqr-admin-recommendation-960.avif 960w, /assets/smartqr-admin-recommendation.avif 1905w',
              alt: copy.digitalAdminRecommendAlt,
              caption: copy.digitalAdminRecommendCaption
            }
          ].map(item => (
            <figure key={item.src} className="browser-frame">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true"><span /><span /><span /></span>
                <span className="browser-label">{copy.digitalGuestFrameLabel}</span>
              </div>
              <picture>
                <source type="image/avif" srcSet={item.avif} sizes="(max-width: 768px) 92vw, 360px" />
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(max-width: 768px) 92vw, 360px"
                  alt={item.alt}
                  width={1905}
                  height={1072}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="gallery-caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="galerie" className="py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.galleryEyebrow}</p>
          <GoldHeading text={copy.galleryTitle} className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl" />
        </div>
        {reduced ? (
          <div className="mt-8 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory">
            {gallery.map(item => (
              <figure key={item.image} className="w-[78vw] max-w-sm shrink-0 snap-center">
                <img src={item.image} alt={item.alt} className="h-72 w-full rounded-3xl object-cover" />
                <figcaption className="mt-2 text-sm text-zinc-300">{copy.galleryCaptions[item.text] || item.text}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-4 h-[70vh] min-h-[420px]">
            <CircularGallery
              items={gallery.map(item => ({ ...item, text: copy.galleryCaptions[item.text] || item.text }))}
              bend={2}
              textColor="#ffffff"
              showTitles
            />
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-label={copy.materialsTitle}>
        <GoldHeading text={copy.materialsTitle} className="text-3xl font-semibold tracking-tight sm:text-5xl" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {materials.map(material => {
            const text = copy.materials[material.title]
            return (
              <SpotlightCard key={material.title} className="service-card overflow-hidden rounded-3xl" spotlightColor="#e0a045">
                <div className="overflow-hidden">
                  <img src={material.image} alt={text?.alt || material.alt} className="h-36 w-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{text?.title || material.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{text?.line || material.line}</p>
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </section>

      <div className="section-rule" />

      <section id="ablauf" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.processEyebrow}</p>
        <GoldHeading text={copy.processTitle} className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl" />
        <ol className="process-grid mt-10">
          {processSteps.map((step, index) => (
            <li key={step.title} className="process-card">
              <span className="process-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <a
          href={`mailto:jonyngo@jlsolutions.info?subject=${encodeURIComponent(copy.consultSubject)}&body=${encodeURIComponent(copy.consultNote)}`}
          data-enquiry="all"
          data-offer-note={copy.consultNote}
          onClick={event => openEnquiry(event, 'all', copy.consultNote)}
          className="btn-gold mt-8"
        >
          {copy.processBook}
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <GoldHeading text={copy.faqTitle} className="text-3xl font-semibold tracking-tight" />
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {copy.faqs.map(item => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer text-lg font-medium">{item.q}</summary>
              <p className="mt-2 text-zinc-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kontakt" className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.contactEyebrow}</p>
          <GoldHeading text={copy.contactTitle} className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl" />
          <p className="mt-4 max-w-xl text-zinc-300">{copy.contactLead}</p>
          <p className="mt-4 text-sm text-zinc-400">{locale === 'de' ? <>{quoteNote}</> : copy.quoteNote}</p>
          <p className="mt-2 text-sm text-zinc-400">{locale === 'de' ? <>{vatNote}</> : copy.vatNote}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="mailto:jonyngo@jlsolutions.info"
              data-enquiry="all"
              onClick={event => openEnquiry(event, 'all', '')}
              className="btn-gold"
            >
              {copy.contactCta}
            </a>
            <a href="tel:+4915233953121" className="btn-ghost">
              +49 152 33953121
            </a>
          </div>
        </div>
        <SpotlightCard className="contact-card rounded-3xl p-6 sm:p-8" spotlightColor="#e0a045" borderGlow={0.7}>
          <h3 className="text-2xl font-semibold tracking-tight">JL Solutions · Berlin</h3>
          <p className="mt-5 text-sm tracking-[0.14em] text-[#e0a045]">{copy.locationLabel}</p>
          <p className="mt-1 leading-relaxed">Dong Xuan Center<br />Herzbergstraße 128<br />Halle 1, Raum 113<br />10365 Berlin</p>
          <p className="mt-5 text-sm tracking-[0.14em] text-[#e0a045]">{copy.ownerLabel}</p>
          <p className="mt-1">Jony Ngo</p>
          <p className="mt-5 text-sm tracking-[0.14em] text-[#e0a045]">{copy.phoneLabel}</p>
          <p className="mt-1"><a href="tel:+4915233953121">+49 152 33953121</a></p>
          <p className="mt-5 text-sm tracking-[0.14em] text-[#e0a045]">{copy.emailLabel}</p>
          <p className="mt-1"><a href="mailto:jonyngo@jlsolutions.info">jonyngo@jlsolutions.info</a></p>
          <p className="mt-5 text-sm tracking-[0.14em] text-[#e0a045]">{copy.instagramLabel}</p>
          <p className="mt-1">
            <a href="https://www.instagram.com/jl_solutions.de/" rel="noreferrer" target="_blank">@jl_solutions.de</a>
          </p>
        </SpotlightCard>
      </section>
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
