import { useEffect, useRef, useState } from 'react'

export default function EventReel({
  reduced,
  label,
  caption,
  playLabel
}: {
  reduced: boolean
  label: string
  caption: string
  playLabel: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduced) return undefined
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.some(entry => entry.isIntersecting)
        if (visible) {
          video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
        } else {
          video.pause()
          setPlaying(false)
        }
      },
      { threshold: 0.45 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <figure className="event-reel">
      {reduced ? (
        <button
          type="button"
          className="event-reel-frame"
          onClick={() => {
            const video = videoRef.current
            if (!video) return
            if (video.paused) {
              video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
            } else {
              video.pause()
              setPlaying(false)
            }
          }}
        >
          <video
            ref={videoRef}
            className="event-reel-media"
            muted
            loop
            playsInline
            preload="none"
            poster="/assets/event-club-reel-poster.webp"
            width={720}
            height={404}
            aria-label={label}
          >
            <source src="/assets/event-club-reel.mp4" type="video/mp4" />
          </video>
          {!playing ? <span className="event-reel-play">{playLabel}</span> : null}
        </button>
      ) : (
        <video
          ref={videoRef}
          className="event-reel-media"
          muted
          loop
          playsInline
          preload="none"
          poster="/assets/event-club-reel-poster.webp"
          width={720}
          height={404}
          aria-label={label}
        >
          <source src="/assets/event-club-reel.mp4" type="video/mp4" />
        </video>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
