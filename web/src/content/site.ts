export const services = [
  {
    key: 'gravur',
    num: '01',
    title: 'Laser & Cut',
    line: 'Gravuren · Zuschnitte · Schilder',
    body: 'Individuelle Gravuren, Zuschnitte, Schilder und personalisierte Produkte.',
    image: '/assets/jl-hero-products.webp',
    alt: 'Personalisierte Produkte von JL Solutions'
  },
  {
    key: 'events',
    num: '02',
    title: 'Events & Decor',
    line: 'Hochzeiten · Feiern · Firmen',
    body: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen.',
    image: '',
    alt: ''
  },
  {
    key: 'photo-film',
    num: '03',
    title: 'Photo & Film',
    line: 'Fotografie · Videografie · Content',
    body: 'Fotografie, Videografie und visuelle Inhalte für Menschen, Marken und Veranstaltungen.',
    image: '/assets/jl-workshop-engraving.webp',
    alt: 'Lasergravurmaschine bei der Arbeit'
  },
  {
    key: 'digital',
    num: '04',
    title: 'Digital',
    line: 'Smart QR · Growth AI',
    body: 'Smart QR, digitale Speisekarten und Growth AI für Ihr Marketing.',
    image: '/assets/jl-smart-qr-showcase.webp',
    alt: 'Restauranttisch mit QR-Menü'
  }
] as const

export const gallery = [
  { image: '/assets/jl-workshop-engraving.webp', text: 'Gravur', alt: 'Lasergravurmaschine bei der Arbeit' },
  { image: '/assets/jl-hero-products.webp', text: 'Produkte', alt: 'Personalisierte Produkte von JL Solutions' },
  { image: '/assets/jl-smart-qr-showcase.webp', text: 'Smart QR', alt: 'Restauranttisch mit QR-Menü' },
  { image: '/assets/material-slate.webp', text: 'Schiefer', alt: 'Schiefer als hochwertiges Material' },
  { image: '/assets/material-wood.webp', text: 'Massivholz', alt: 'Massivholz als hochwertiges Material' },
  { image: '/assets/material-bamboo.webp', text: 'Bambus', alt: 'Bambus als hochwertiges Material' },
  { image: '/assets/material-metal.webp', text: 'Metall', alt: 'Metall als hochwertiges Material' },
  { image: '/assets/material-cork.webp', text: 'Kork', alt: 'Kork als hochwertiges Material' }
]

export const materials = [
  { image: '/assets/material-slate.webp', title: 'Schiefer', line: 'Natürlich · markant · hitzebeständig' },
  { image: '/assets/material-wood.webp', title: 'Massivholz', line: 'Warm · hochwertig · individuell' },
  { image: '/assets/material-bamboo.webp', title: 'Bambus', line: 'Leicht · nachhaltig · modern' },
  { image: '/assets/material-metal.webp', title: 'Metall', line: 'Präzise · robust · elegant' },
  { image: '/assets/material-cork.webp', title: 'Kork', line: 'Natürlich · leicht · vielseitig' }
]

export const steps = [
  { title: 'Besprechen', body: 'Sie erzählen uns Ihr Vorhaben.' },
  { title: 'Gestalten', body: 'Wir stimmen die Lösung mit Ihnen ab.' },
  { title: 'Loslegen', body: 'Sie nutzen Ihr Produkt im Alltag.' }
]

export const faqs = [
  {
    q: 'Welches Angebot passt zu mir?',
    a: 'Von individuellen Laserprodukten über Eventdekoration und Foto & Film bis zu digitalen Lösungen: Wir stimmen die passende Kombination mit Ihnen ab.'
  },
  {
    q: 'Brauchen meine Gäste eine App?',
    a: 'Nein. Die Restaurantseite von Smart QR öffnet sich nach dem Scan im Browser.'
  },
  {
    q: 'Wie stelle ich eine Anfrage?',
    a: 'Wählen Sie die Leistungen aus und senden Sie die Anfrage. Der Chat übernimmt die Auswahl. Tragen Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht ein; wir antworten persönlich.'
  }
]

export const quoteNote = 'Kosten und Ablauf klären wir im Angebot.'
export const quoted = 'im Angebot'
export const vatNote = 'Keine Umsatzsteuer. Kleinunternehmer gemäß § 19 UStG.'
