import { useMemo, useState } from 'react'
import ShinyText from '@/components/ShinyText'
import SpotlightCard from '@/components/SpotlightCard'
import { quoteNote, quoted, services, vatNote } from '@/content/site'
import { openEnquiry, useReducedMotion } from '@/motion'

/**
 * Price picker. Not mounted. Render <QuoteCalculator /> and add the
 * navigation item { label: 'Anfrage', hash: '#angebot' } to bring it back.
 */
export default function QuoteCalculator() {
  const reduced = useReducedMotion()
  const [picked, setPicked] = useState<string[]>([])
  const chosen = services.filter(service => picked.includes(service.key))
  const note = chosen.length
    ? `Ich interessiere mich für: ${chosen.map(service => service.title).join(', ')}. ${quoteNote}`
    : quoteNote
  const serviceKey = chosen.length === 1 ? chosen[0].key : 'all'
  const mailto = useMemo(() => {
    const subject = 'JL Solutions – Anfrage'
    return `mailto:jonyngo@jlsolutions.info?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(note)}`
  }, [note])

  return (
    <section id="angebot" className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-zinc-400">ANFRAGE</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
        <ShinyText text="Welches Angebot passt zu mir?" disabled={reduced} color="#f7f1e8" shineColor="#e0a045" speed={5} className="block" />
      </h2>
      <p className="mt-4 text-zinc-300">{quoteNote}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map(service => {
            const on = picked.includes(service.key)
            return (
              <SpotlightCard key={service.key} className="rounded-3xl">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setPicked(current =>
                      current.includes(service.key) ? current.filter(key => key !== service.key) : [...current, service.key]
                    )
                  }
                  className="w-full p-5 text-left"
                >
                  <span className="text-xs text-zinc-400">{service.num}</span>
                  <b className="mt-2 block text-xl">{service.title}</b>
                  <small className="mt-1 block text-[#e0a045]">{service.line}</small>
                  <em className="mt-4 block text-sm not-italic text-[#e0a045]">{quoted}</em>
                  {on ? <span className="mt-3 inline-block text-xs tracking-wide text-white">Ausgewählt</span> : null}
                </button>
              </SpotlightCard>
            )
          })}
        </div>
        <SpotlightCard className="rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Ihre Auswahl</h3>
          <ul className="mt-4 space-y-2 text-sm" aria-live="polite">
            {chosen.length === 0 ? (
              <li>Noch keine Leistung gewählt.</li>
            ) : (
              chosen.map(service => (
                <li key={service.key} className="flex justify-between gap-4">
                  <span>{service.title}</span>
                  <em className="not-italic text-[#e0a045]">{quoted}</em>
                </li>
              ))
            )}
          </ul>
          <p className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
            <span>Preis</span>
            <strong>{quoted}</strong>
          </p>
          <p className="mt-3 text-sm text-zinc-400">{vatNote}</p>
          <a
            href={mailto}
            data-enquiry={serviceKey}
            data-offer-note={note}
            onClick={event => openEnquiry(event, serviceKey, note)}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black"
          >
            Anfrage senden
          </a>
        </SpotlightCard>
      </div>
    </section>
  )
}
