import { useEffect, useRef } from 'react'

function MarqueeRow({ text, reverse }: { text: string; reverse?: boolean }) {
  const phrase = `${text} `.repeat(4)
  return (
    <div className={`css-marquee-row${reverse ? ' css-marquee-row-reverse' : ''}`}>
      <div className="css-marquee-track">
        <span>{phrase}</span>
        <span aria-hidden="true">{phrase}</span>
      </div>
    </div>
  )
}

export default function CssMarquee({ texts, label }: { texts: readonly [string, string]; label: string }) {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        root.classList.toggle('is-paused', !entry?.isIntersecting)
      },
      { threshold: 0 }
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={rootRef} className="css-marquee" aria-label={label}>
      <MarqueeRow text={texts[0]} />
      <MarqueeRow text={texts[1]} reverse />
      <p className="css-marquee-static">{label}</p>
    </section>
  )
}
