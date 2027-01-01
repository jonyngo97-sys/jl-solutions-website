import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Aurora from '@/components/Aurora'
import BlurText from '@/components/BlurText'
import ClickSpark from '@/components/ClickSpark'
import FadeContent from '@/components/FadeContent'
import GoogleMapEmbed from '@/components/GoogleMapEmbed'
import Magnet from '@/components/Magnet'
import MediaLightbox, { type LightboxItem } from '@/components/MediaLightbox'
import CssMarquee from '@/components/CssMarquee'
import PhotoFilmGallery from '@/components/PhotoFilmGallery'
import ShinyText from '@/components/ShinyText'
import SpotlightCard from '@/components/SpotlightCard'
import SplitText from '@/components/SplitText'
import { copyFor } from '@/content/copy'
import { partnerMarks, photoFilmGallery, quoteNote, steps, vatNote } from '@/content/site'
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

function pagePath(locale: string, path: string) {
  const normalized = path.endsWith('/') ? path : `${path}/`
  return locale === 'de' ? normalized : `/${locale}${normalized}`
}

export default function Home() {
  const reduced = useReducedMotion()
  const locale = localeFromPath(useLocation().pathname)
  const copy = copyFor(locale)
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null)
  const photoItems: LightboxItem[] = photoFilmGallery.map(item => ({
    src: item.image,
    alt: locale === 'en' ? item.altEn : locale === 'vi' ? item.altVi : item.alt,
    caption: locale === 'en' ? item.textEn : locale === 'vi' ? item.textVi : item.text
  }))
  const processSteps = locale === 'de' ? steps : [
    { title: locale === 'en' ? 'Enquire' : 'Đặt lịch', body: locale === 'en' ? 'You name the place, the date and what the shoot should show.' : 'Bạn nêu địa điểm, thời gian và điều buổi chụp cần thể hiện.' },
    { title: locale === 'en' ? 'Plan' : 'Lên kế hoạch', body: locale === 'en' ? 'We agree the sequence, the light and the shots with you.' : 'Chúng tôi thống nhất trình tự, ánh sáng và các cảnh cùng bạn.' },
    { title: locale === 'en' ? 'Deliver' : 'Bàn giao', body: locale === 'en' ? 'You receive the finished photos and videos.' : 'Bạn nhận ảnh và video đã hoàn thiện.' }
  ]

  return (
    <main>
      <section id="start" className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-12 pt-32 lg:min-h-[86svh] lg:items-center lg:pb-10 lg:pt-24 sm:px-10">
        {reduced ? (
          <img
            src="/assets/photo-phodo-dark-hero.webp"
            alt=""
            width={1600}
            height={1067}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[#120c08]">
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
                  className="hero-title mt-2 block w-full text-left text-[1.7rem] font-semibold min-[400px]:text-4xl sm:text-5xl lg:text-[3.4rem]"
                  color="#f7f1e8"
                  shineColor="#e0a045"
                  speed={3}
                />
              </>
            )}
            <p className="mt-6 max-w-xl text-left text-[1.05rem] leading-relaxed text-zinc-200 sm:text-lg">{copy.studioIntro}</p>
            <div className="mt-4 max-w-xl text-left text-[1.05rem] leading-relaxed text-zinc-200 sm:text-lg">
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
                  <a href={homePath(locale, '#photo-film')} className="btn-gold w-full sm:w-auto">
                    {copy.heroPrimary}
                  </a>
                </Magnet>
              </ClickSpark>
              <a
                href={homePath(locale, '#kontakt')}
                data-enquiry="photo-film"
                onClick={event => openEnquiry(event, 'photo-film', '')}
                className="btn-ghost w-full sm:w-auto"
              >
                {copy.heroSecondary}
              </a>
            </div>
            <figure className="hero-photo mt-8 lg:hidden">
              <picture>
                <source type="image/avif" srcSet="/assets/photo-phodo-dark-hero-960.avif 960w, /assets/photo-phodo-dark-hero.avif 1600w" sizes="92vw" />
                <img
                  src="/assets/photo-phodo-dark-hero.webp"
                  srcSet="/assets/photo-phodo-dark-hero-960.webp 960w, /assets/photo-phodo-dark-hero.webp 1600w"
                  sizes="92vw"
                  alt={copy.heroProductsAlt}
                  width={1600}
                  height={1067}
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
          <figure className="hero-photo hidden lg:block">
            <picture>
              <source type="image/avif" srcSet="/assets/photo-beruang-dark-moody.avif" />
              <img
                src="/assets/photo-beruang-dark-moody.webp"
                srcSet="/assets/photo-beruang-dark-moody-960.webp 960w, /assets/photo-beruang-dark-moody.webp 1067w"
                sizes="420px"
                alt={copy.heroWorkshopAlt}
                width={1067}
                height={1600}
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </section>

      <div className="border-y border-white/10 py-6">
        <CssMarquee texts={copy.marquee} label={copy.marqueeStatic} />
      </div>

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
      </section>

      <div className="section-rule" />

      <section id="leistungen" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <FadeContent>
          <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.productionsEyebrow}</p>
          <GoldHeading
            text={copy.productionsTitle}
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">{copy.productionsLead}</p>
        </FadeContent>
        <FadeContent className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08} duration={0.7} blur={8}>
          {copy.productions.map(item => {
            const card = (
              <SpotlightCard
                key={item.title}
                className="service-card overflow-hidden rounded-3xl"
                spotlightColor="#e0a045"
                intensity={0.18}
                borderGlow={0.72}
              >
                <img src={item.image} alt={item.alt} className="aspect-[4/5] w-full object-contain bg-[#0b0b0d]" loading="lazy" decoding="async" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold">
                    <GoldText text={item.title} />
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300">{item.line}</p>
                </div>
              </SpotlightCard>
            )
            return item.href ? (
              <a key={item.title} href={pagePath(locale, item.href)} className="block text-inherit no-underline">
                {card}
              </a>
            ) : card
          })}
        </FadeContent>
        <p className="mt-6 text-sm text-zinc-400">{locale === 'de' ? quoteNote : copy.quoteNote}</p>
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
          data-enquiry="photo-film"
          data-offer-note={copy.consultNote}
          onClick={event => openEnquiry(event, 'photo-film', copy.consultNote)}
          className="btn-gold mt-8"
        >
          {copy.processBook}
        </a>
      </section>

      <section id="weitere" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <span id="laser-cut" className="anchor-alias" />
        <span id="digital" className="anchor-alias" />
        <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.moreEyebrow}</p>
        <GoldHeading text={copy.moreTitle} className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl" />
        <p className="mt-3 max-w-xl text-sm text-zinc-300">{copy.moreLead}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: '/gravur', label: copy.moreLinks[0].label, image: '/assets/more-card-laser.webp', alt: copy.services.gravur.alt },
            { href: '/events', label: copy.moreLinks[1].label, image: '/assets/more-card-events.webp', alt: copy.services.events.alt },
            { href: '/smart-qr', label: copy.moreLinks[2].label, image: '/assets/more-card-smartqr.webp', alt: copy.digitalQrAlt },
            { href: '/growth-ai', label: copy.moreLinks[3].label, image: '/assets/more-card-growth.webp', alt: copy.moreLinks[3].label }
          ].map(item => (
            <a key={item.href} href={pagePath(locale, item.href)} className="more-card overflow-hidden rounded-2xl border border-[#e0a045]/25 bg-black/30">
              <img src={item.image} alt={item.alt} width={1200} height={750} className="more-card-image" loading="lazy" decoding="async" />
              <span className="block px-4 py-3 text-sm font-medium text-[#f7f1e8]">{item.label}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: copy.faqs.map(item => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a }
              }))
            })
          }}
        />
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

      <section id="partner" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <p className="text-xs tracking-[0.22em] text-zinc-400">{copy.partnersEyebrow}</p>
        <GoldHeading text={copy.partnersTitle} className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl" />
        <p className="mt-3 max-w-xl text-sm text-zinc-300">{copy.partnersLead}</p>
        <ul className="partner-row mt-8">
          {partnerMarks.map(partner => (
            <li key={partner.name}>
              {'logo' in partner ? (
                <span className="partner-logo">
                  <img src={partner.logo} alt={partner.name} width={partner.width} height={partner.height} loading="lazy" decoding="async" />
                </span>
              ) : (
                <span className="partner-wordmark">{partner.name}</span>
              )}
            </li>
          ))}
        </ul>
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
              data-enquiry="photo-film"
              onClick={event => openEnquiry(event, 'photo-film', '')}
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
          <h3 className="text-2xl font-semibold tracking-tight">JL Solutions</h3>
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

      <section className="mx-auto max-w-6xl px-5 pb-16" aria-label={copy.mapTitle}>
        <GoogleMapEmbed title={copy.mapTitle} note={copy.mapNote} loadLabel={copy.mapLoad} />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a className="btn-ghost" href="https://share.google/4CabWwFON6zTH44FG" rel="noreferrer" target="_blank">
            {copy.googleView}
          </a>
          <a className="btn-gold" href="https://g.page/r/CW0xmfSWgDxQEBM/review" rel="noreferrer" target="_blank">
            {copy.googleReview}
          </a>
        </div>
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
