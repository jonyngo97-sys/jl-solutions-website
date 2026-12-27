import { useState } from 'react'
import Aurora from '@/components/Aurora'
import BlurText from '@/components/BlurText'
import CircularGallery from '@/components/CircularGallery'
import ClickSpark from '@/components/ClickSpark'
import FadeContent from '@/components/FadeContent'
import Magnet from '@/components/Magnet'
import ScrollVelocity from '@/components/ScrollVelocity'
import ShinyText from '@/components/ShinyText'
import SpotlightCard from '@/components/SpotlightCard'
import SplitText from '@/components/SplitText'
import Stepper, { Step } from '@/components/Stepper'
import { faqs, gallery, laserPhotos, laserVideos, materials, photoFilmGallery, quoteNote, services, steps, vatNote } from '@/content/site'
import { openEnquiry, useReducedMotion } from '@/motion'

const consultNote = 'Ich möchte ein kostenloses Erstgespräch buchen.'
const consultSubject = 'JL Solutions – Erstgespräch'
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
  const [processStep, setProcessStep] = useState(1)

  return (
    <main>
      <section id="start" className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-16 pt-28 lg:items-center sm:px-10">
        {reduced ? (
          <img
            src="/assets/jl-workshop-engraving.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0">
            <Aurora
              colorStops={['#140c08', '#c47a32', '#f2d08a', '#8c3e22']}
              amplitude={0.9}
              blend={0.45}
              brightness={0.72}
              glow={0.4}
            />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-[#050505]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="text-left">
            <p className="mb-5 text-xs font-medium tracking-[0.22em] text-white/80">JL SOLUTIONS · BERLIN</p>
            {reduced ? (
              <h1 className="w-full text-left text-[2.15rem] font-semibold leading-[0.96] tracking-tight min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
                Handwerk und Gestaltung.
                <span className="mt-2 block">Aus Berlin.</span>
              </h1>
            ) : (
              <>
                <SplitText
                  text="Handwerk und Gestaltung."
                  tag="h1"
                  effect="rise"
                  splitType="words"
                  textAlign="left"
                  color="#ffffff"
                  className="w-full text-left text-[2.15rem] font-semibold leading-[0.96] tracking-tight text-white min-[400px]:text-5xl sm:text-6xl lg:text-7xl"
                />
                <ShinyText
                  text="Aus Berlin."
                  className="mt-2 block w-full text-left text-[2.15rem] font-semibold leading-[0.96] tracking-tight min-[400px]:text-5xl sm:text-6xl lg:text-7xl"
                  color="#f7f1e8"
                  shineColor="#e0a045"
                  speed={3}
                />
              </>
            )}
            <div className="mt-6 max-w-xl text-left text-lg text-zinc-200">
              {reduced ? (
                <p>Lasergravur, Eventdekoration, Foto & Film und digitale Lösungen für Ihr Projekt.</p>
              ) : (
                <BlurText
                  text="Lasergravur, Eventdekoration, Foto & Film und digitale Lösungen für Ihr Projekt."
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
                  <a
                    href="#leistungen"
                    className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-sm font-semibold text-black sm:w-auto"
                  >
                    Leistungen entdecken
                  </a>
                </Magnet>
              </ClickSpark>
              <a
                href="#kontakt"
                data-enquiry="all"
                onClick={event => openEnquiry(event, 'all', '')}
                className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/30 px-6 text-sm font-semibold text-white sm:w-auto"
              >
                Projekt besprechen
              </a>
            </div>
          </div>
          <div className="relative hidden h-[540px] lg:block">
            <img
              src="/assets/jl-workshop-engraving.webp"
              alt="Lasergravurmaschine bei der Arbeit"
              className="absolute right-6 top-4 h-64 w-[78%] -rotate-6 rounded-3xl object-cover shadow-2xl shadow-black/50"
            />
            <img
              src="/assets/jl-hero-products.webp"
              alt="Personalisierte Produkte von JL Solutions"
              className="absolute left-0 top-40 h-60 w-[72%] rotate-3 rounded-3xl object-cover shadow-2xl shadow-black/50"
            />
            <img
              src="/assets/jl-smart-qr-showcase.webp"
              alt="Restauranttisch mit QR-Menü"
              className="absolute bottom-2 right-2 h-56 w-[64%] rotate-2 rounded-3xl object-cover shadow-2xl shadow-black/60"
            />
          </div>
        </div>
      </section>

      <section aria-label="Leistungen im Überblick" className="border-y border-white/10 py-6">
        {reduced ? (
          <p className="px-5 text-center text-2xl font-semibold tracking-tight sm:text-4xl">
            Laser & Cut · Events & Decor · Photo & Film · Smart QR · Growth AI
          </p>
        ) : (
          <ScrollVelocity
            texts={['Laser & Cut · Events & Decor · Photo & Film · ', 'Smart QR · Growth AI · Berlin · ']}
            velocity={40}
            numCopies={6}
            className="text-zinc-100"
          />
        )}
      </section>

      <section id="leistungen" className="mx-auto max-w-6xl px-5 py-20">
        <FadeContent>
          <p className="text-xs tracking-[0.2em] text-zinc-400">LEISTUNGEN</p>
          <GoldHeading
            text="Vier Geschäftsbereiche. Ein Partner in Berlin."
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">Persönlich abgestimmt – von der ersten Idee bis zum fertigen Ergebnis.</p>
        </FadeContent>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map(service => (
            <SpotlightCard key={service.key} className="overflow-hidden rounded-3xl">
              <img
                src={service.image}
                alt={service.alt}
                className={
                  service.key === 'gravur'
                    ? 'aspect-[16/9] w-full object-cover md:aspect-auto md:h-52'
                    : service.key === 'events'
                      ? 'aspect-[4/3] w-full object-cover md:aspect-auto md:h-64'
                      : 'h-52 w-full object-cover'
                }
                style={'imagePosition' in service ? { objectPosition: service.imagePosition } : undefined}
              />
              <div className="p-6">
                <p className="text-xs tracking-[0.16em] text-zinc-400">{service.num} / 04</p>
                <h3 className="mt-2 text-2xl font-semibold">
                  <GoldText text={service.title} />
                </h3>
                <p className="mt-1 text-sm text-[#e0a045]">{service.line}</p>
                <p className="mt-3 text-zinc-300">{service.body}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section id="laser-cut" className="mx-auto max-w-6xl px-5 py-16">
        <FadeContent>
          <p className="text-xs tracking-[0.2em] text-zinc-400">LASER &amp; CUT</p>
          <GoldHeading
            text="Echte Laserarbeiten aus der Werkstatt."
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">
            Gravuren, Zuschnitte und personalisierte Stücke: Schiefer, Holz und laufende Laserarbeit.
          </p>
        </FadeContent>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {laserPhotos.map(item => (
            <figure key={item.image} className="overflow-hidden rounded-3xl bg-[#111]">
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-[3/4] w-full object-cover"
                style={{ objectPosition: item.position }}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="px-4 py-3 text-sm text-zinc-300">{item.text}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {laserVideos.map(item => (
            <figure key={item.video} className="overflow-hidden rounded-3xl bg-[#111]">
              {reduced ? (
                <img
                  src={item.poster}
                  alt={item.alt}
                  className="aspect-[3/4] w-full object-cover"
                  style={{ objectPosition: item.position }}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <video
                  className="aspect-[3/4] w-full object-cover"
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
              <figcaption className="px-4 py-3 text-sm text-zinc-300">{item.text}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="photo-film" className="mx-auto max-w-6xl px-5 py-16">
        <FadeContent>
          <p className="text-xs tracking-[0.2em] text-zinc-400">PHOTO &amp; FILM</p>
          <GoldHeading
            text="Gastronomie-Fotografie aus Berlin."
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">
            Echte Aufnahmen aus Berliner Restaurants und Cafés: Gerichte, Drinks und Ambiente.
          </p>
        </FadeContent>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {photoFilmGallery.filter(item => 'wide' in item && item.wide).map(item => (
            <figure key={item.image} className="overflow-hidden rounded-3xl bg-[#111]">
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-[3/2] w-full object-cover"
                style={{ objectPosition: item.position }}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="px-4 py-3 text-sm text-zinc-300">{item.text}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {photoFilmGallery.filter(item => !('wide' in item && item.wide)).map(item => (
            <figure key={item.image} className="overflow-hidden rounded-3xl bg-[#111]">
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-[3/4] w-full object-cover"
                style={{ objectPosition: item.position }}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="px-4 py-3 text-sm text-zinc-300">{item.text}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="digital" className="mx-auto max-w-6xl px-5 py-16">
        <FadeContent>
          <p className="text-xs tracking-[0.2em] text-zinc-400">SMART QR · GROWTH AI</p>
          <GoldHeading
            text="Das echte Growth-AI-Dashboard."
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-zinc-300">
            Die Übersicht für Restaurant Muster: Nachrichten, Kalender und Ergebnisse an einem Ort. Daneben der Smart-QR-Aufsteller.
          </p>
        </FadeContent>
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.7fr)]">
          <figure className="overflow-hidden rounded-3xl border border-[#e0a045]/35 bg-[#0b0b0d] p-2 sm:p-3">
            <img
              src="/assets/growth-ai-dashboard.webp"
              alt="Growth-AI-Dashboard mit Übersicht, Nachrichten und Kalender für Restaurant Muster"
              className="h-auto w-full rounded-2xl object-contain"
              width={1920}
              height={1072}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-2 py-3 text-sm text-zinc-300">Growth AI · Übersicht</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-3xl bg-[#111]">
            <img
              src="/assets/jl-smart-qr-showcase.webp"
              alt="Hölzerner Smart-QR-Aufsteller mit QR-Code auf einem Restauranttisch"
              className="aspect-[4/5] h-full w-full object-cover lg:aspect-auto"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-4 py-3 text-sm text-zinc-300">Smart QR</figcaption>
          </figure>
        </div>
      </section>

      <section id="galerie" className="py-8">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs tracking-[0.2em] text-zinc-400">ARBEITEN</p>
          <GoldHeading text="Ausgewählte Arbeiten." className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl" />
        </div>
        {reduced ? (
          <div className="mt-8 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory">
            {gallery.map(item => (
              <figure key={item.image} className="w-[78vw] max-w-sm shrink-0 snap-center">
                <img src={item.image} alt={item.alt} className="h-72 w-full rounded-3xl object-cover" />
                <figcaption className="mt-2 text-sm text-zinc-300">{item.text}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-4 h-[70vh] min-h-[420px]">
            <CircularGallery items={gallery} bend={2} textColor="#ffffff" showTitles />
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-label="Materialien">
        <GoldHeading text="Echte Laserarbeiten." className="text-3xl font-semibold tracking-tight sm:text-5xl" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {materials.map(material => (
            <SpotlightCard key={material.title} className="overflow-hidden rounded-3xl">
              <img src={material.image} alt={material.alt} className="h-36 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{material.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{material.line}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section id="ablauf" className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-xs tracking-[0.2em] text-zinc-400">JL SOLUTIONS · BERLIN</p>
        <GoldHeading text="Eine Idee reicht für den Anfang." className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl" />
        <div className="mt-8">
          <Stepper
            width="100%"
            theme="dark"
            accentColor="#e0a045"
            backButtonText="Zurück"
            nextButtonText="Weiter"
            completeButtonText="Gespräch buchen"
            step={processStep}
            onStepChange={setProcessStep}
            nextButtonProps={{
              onClick: event => {
                if (processStep !== steps.length) return
                event.preventDefault()
                if (document.getElementById('jl-contact-chat')) {
                  document.dispatchEvent(
                    new CustomEvent('jl:enquiry', { detail: { service: 'all', note: consultNote } })
                  )
                } else {
                  window.location.href = `mailto:jonyngo@jlsolutions.info?subject=${encodeURIComponent(consultSubject)}&body=${encodeURIComponent(consultNote)}`
                }
              }
            }}
          >
            {steps.map(step => (
              <Step key={step.title}>
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-zinc-300">{step.body}</p>
              </Step>
            ))}
          </Stepper>
          <a
            href={`mailto:jonyngo@jlsolutions.info?subject=${encodeURIComponent(consultSubject)}&body=${encodeURIComponent(consultNote)}`}
            data-enquiry="all"
            data-offer-note={consultNote}
            onClick={event => openEnquiry(event, 'all', consultNote)}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#e0a045] px-5 text-center text-sm font-semibold text-[#1a1208]"
          >
            Kostenloses Erstgespräch buchen
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-8">
        <GoldHeading text="Ihr Einstieg, kurz erklärt." className="text-3xl font-semibold tracking-tight" />
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {faqs.map(item => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer text-lg font-medium">{item.q}</summary>
              <p className="mt-2 text-zinc-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kontakt" className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.2em] text-zinc-400">KONTAKT</p>
          <GoldHeading text="Lassen Sie uns Ihr Vorhaben besprechen." className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl" />
          <p className="mt-4 text-zinc-300">Erzählen Sie uns kurz, was Sie brauchen. Im Chat geben Sie Name und E-Mail an; wir antworten persönlich.</p>
          <p className="mt-4 text-sm text-zinc-400">{quoteNote}</p>
          <p className="mt-2 text-sm text-zinc-400">{vatNote}</p>
          <a
            href="mailto:jonyngo@jlsolutions.info"
            data-enquiry="all"
            onClick={event => openEnquiry(event, 'all', '')}
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-black"
          >
            Persönlich beraten lassen
          </a>
        </div>
        <SpotlightCard className="rounded-3xl p-6">
          <h3 className="text-2xl font-semibold">JL Solutions</h3>
          <p className="mt-4 text-sm text-zinc-400">STANDORT</p>
          <p>Dong Xuan Center<br />Herzbergstraße 128<br />Halle 1, Raum 113<br />10365 Berlin</p>
          <p className="mt-4 text-sm text-zinc-400">GESCHÄFTSFÜHRER</p>
          <p>Jony Ngo</p>
          <p className="mt-4 text-sm text-zinc-400">TELEFON / WHATSAPP</p>
          <p><a href="tel:+4915233953121">+49 152 33953121</a></p>
          <p className="mt-4 text-sm text-zinc-400">E-MAIL</p>
          <p><a href="mailto:jonyngo@jlsolutions.info">jonyngo@jlsolutions.info</a></p>
        </SpotlightCard>
      </section>
    </main>
  )
}
