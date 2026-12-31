import { useState } from 'react'

const MAP_QUERY = 'JL Solutions, Herzbergstraße 128, 10365 Berlin'
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`

export default function GoogleMapEmbed({
  title,
  note,
  loadLabel
}: {
  title: string
  note: string
  loadLabel: string
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="map-frame">
      {loaded ? (
        <iframe
          title={title}
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map-placeholder">
          <p>{note}</p>
          <button type="button" className="btn-gold" onClick={() => setLoaded(true)}>
            {loadLabel}
          </button>
        </div>
      )}
    </div>
  )
}
