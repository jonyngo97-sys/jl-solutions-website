import type { Locale } from '@/locale'
import { eventClubFaq } from '@/content/eventClub'

export type ServiceCopy = {
  title: string
  line: string
  body: string
  alt: string
}

export type Copy = {
  nav: { label: string; href: string }[]
  navAria: string
  pageTitle: string
  pageDescription: string
  heroKicker: string
  heroTitle: string
  heroAccent: string
  heroLead: string
  heroPrimary: string
  heroSecondary: string
  heroWorkshopAlt: string
  heroProductsAlt: string
  heroQrAlt: string
  productionsEyebrow: string
  productionsTitle: string
  productionsLead: string
  productions: { title: string; line: string; image: string; alt: string; href?: string }[]
  moreEyebrow: string
  moreTitle: string
  moreLead: string
  moreLinks: { href: string; label: string }[]
  marquee: [string, string]
  marqueeStatic: string
  servicesEyebrow: string
  servicesTitle: string
  servicesLead: string
  services: Record<'gravur' | 'events' | 'photo-film' | 'digital', ServiceCopy>
  laserEyebrow: string
  laserTitle: string
  laserLead: string
  laserCaptions: Record<string, string>
  videoBadge: string
  photoEyebrow: string
  photoTitle: string
  photoLead: string
  photoShowMore: string
  photoShowLess: string
  photoGalleryLabel: string
  digitalEyebrow: string
  digitalTitle: string
  digitalLead: string
  digitalDashboardAlt: string
  digitalDashboardCaption: string
  digitalQrAlt: string
  digitalQrCaption: string
  digitalFrameLabel: string
  digitalGuestFrameLabel: string
  digitalGuestDesktopAlt: string
  digitalGuestDesktopCaption: string
  digitalPhoneHeroAlt: string
  digitalPhoneStoryAlt: string
  digitalPhoneRecommendAlt: string
  digitalPhoneHeroCaption: string
  digitalPhoneStoryCaption: string
  digitalPhoneRecommendCaption: string
  digitalAdminQrAlt: string
  digitalAdminMenuAlt: string
  digitalAdminRecommendAlt: string
  digitalAdminQrCaption: string
  digitalAdminMenuCaption: string
  digitalAdminRecommendCaption: string
  galleryEyebrow: string
  galleryTitle: string
  galleryCaptions: Record<string, string>
  materialsTitle: string
  materials: Record<string, { title: string; line: string; alt: string }>
  processEyebrow: string
  processTitle: string
  processBack: string
  processNext: string
  processComplete: string
  processBook: string
  consultNote: string
  consultSubject: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  contactEyebrow: string
  contactTitle: string
  contactLead: string
  contactCta: string
  locationLabel: string
  ownerLabel: string
  phoneLabel: string
  emailLabel: string
  quoteNote: string
  vatNote: string
  footerTagline: string
  footerLegal: string
  lightboxClose: string
  lightboxPrev: string
  lightboxNext: string
  instagramLabel: string
  languageAria: string
  googleView: string
  googleReview: string
  mapTitle: string
  mapNote: string
  mapLoad: string
  studioIntro: string
  footerServices: { label: string; href: string }[]
}

const de: Copy = {
  nav: [
    { label: 'Food-Fotografie', href: '/photo-film/' },
    { label: 'Food-Video', href: '/food-video-berlin/' },
    { label: 'Eventfoto', href: '/eventfotografie-berlin/' },
    { label: 'Lasergravur', href: '/gravur/' },
    { label: 'Kontakt', href: '/#kontakt' }
  ],
  navAria: 'Hauptnavigation',
  pageTitle: 'JL Solutions | Fotografie & Video Berlin',
  pageDescription: 'Fotografie und Video für Gastronomie, Hotels und Events in Berlin.',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Fotografie & Video',
  heroAccent: 'für Gastronomie, Hotels und Events in Berlin.',
  heroLead: 'Food-Fotos, Ambiente, Reels und Eventaufnahmen aus echten Berliner Locations.',
  heroPrimary: 'Portfolio ansehen',
  heroSecondary: 'Shooting anfragen',
  heroWorkshopAlt: 'Gegrillte Garnelen auf Bananenblatt bei Warung Beruang',
  heroProductsAlt: 'Knusprige Speisen mit Orange und Beeren bei Phở Dô',
  heroQrAlt: 'Warmes Bar-Interieur mit Hockern im Vue Bistro',
  marquee: ['Foto & Film · Gastronomie · Hotels · Events · ', 'Reels · Food-Fotografie · Berlin · '],
  marqueeStatic: 'Foto & Film · Gastronomie · Hotels · Events · Reels · Berlin',
  productionsEyebrow: 'LEISTUNGEN',
  productionsTitle: 'Was wir produzieren',
  productionsLead: 'Fotografie und Video für Restaurants, Hotels, Events und Marken in Berlin.',
  productions: [
    { title: 'Food-Fotografie', line: 'Gerichte, Drinks und Details für Karte und Social Media.', image: '/assets/photo-phodo-dark-hero.webp', alt: 'Knusprige Speisen mit Orange und Beeren bei Phở Dô' },
    { title: 'Interior / Ambiente', line: 'Raum, Licht und Stimmung für Restaurants und Cafés.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Restaurantambiente mit Laternen und Neon bei Phở Dô' },
    { title: 'Reels & Kurzvideos', line: 'Kurze Clips für Social Media, aus dem Shooting vor Ort.', image: '/assets/photo-vue-bistro-bar.webp', alt: 'Bunte Cocktails an der Bar im Vue Bistro' },
    { title: 'Event- und Hochzeitsfotografie', line: 'Feiern, Hochzeiten und besondere Anlässe.', image: '/assets/event-wedding-couple.webp', alt: 'Brautpaar unter den Steinbögen bei einer Hochzeit' },
    { title: 'Hotel', line: 'Räume, Bars und Aufenthalte, fotografiert vor Ort.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Restaurantambiente mit Laternen und Neon bei Phở Dô' },
    { title: 'Events', line: 'Clubnights, Konzerte und Firmenevents – Stimmung, Acts und Crowd in Foto und Video.', image: '/assets/event-club-01.webp', alt: 'Konzert-Fotografie Berlin: Publikum mit Handylichtern und Schildern im Club', href: '/eventfotografie-berlin/' }
  ],
  moreEyebrow: 'WEITERE LEISTUNGEN',
  moreTitle: 'Laser, Events und Digital.',
  moreLead: 'Neben Foto und Film bleiben Laser & Cut, Events & Decor, Smart QR und Growth AI erreichbar.',
  moreLinks: [
    { href: '/gravur', label: 'Laser & Cut' },
    { href: '/events', label: 'Events & Decor' },
    { href: '/smart-qr', label: 'Smart QR' },
    { href: '/growth-ai', label: 'Growth AI' }
  ],
  servicesEyebrow: 'LEISTUNGEN',
  servicesTitle: 'Was wir produzieren',
  servicesLead: 'Fotografie und Video für Restaurants, Hotels, Events und Marken in Berlin.',
  services: {
    gravur: {
      title: 'Laser & Cut',
      line: 'Gravuren · Zuschnitte · Schilder',
      body: 'Individuelle Gravuren, Zuschnitte, Schilder und personalisierte Produkte.',
      alt: 'Personalisierte lasergeschnittene Holz-Rentiere auf dem Laserbett'
    },
    events: {
      title: 'Events & Decor',
      line: 'Hochzeiten · Feiern · Firmen',
      body: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen.',
      alt: 'Brautpaar unter den Steinbögen bei einer Hochzeit'
    },
    'photo-film': {
      title: 'Photo & Film',
      line: 'Gastronomie · Hotels · Events',
      body: 'Fotografie und Video für Restaurants, Hotels, Events und Marken.',
      alt: 'Dunkles Food-Foto eines angerichteten Tellers im Vue Bistro'
    },
    digital: {
      title: 'Digital',
      line: 'Smart QR · Growth AI',
      body: 'Smart QR, digitale Speisekarten und Growth AI für Ihr Marketing.',
      alt: 'Smart-QR-Gästeseite von Restaurant Muster auf dem Desktop'
    }
  },
  laserEyebrow: 'LASER & CUT',
  laserTitle: 'Echte Laserarbeiten aus der Werkstatt.',
  laserLead: 'Gravuren, Zuschnitte und personalisierte Stücke: Schiefer, Holz und laufende Laserarbeit.',
  laserCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Holzornament',
    Familienfiguren: 'Familienfiguren',
    Lasergravur: 'Lasergravur',
    Laserzuschnitt: 'Laserzuschnitt'
  },
  videoBadge: 'Werkstattvideo',
  photoEyebrow: 'PHOTO & FILM',
  photoTitle: 'Portfolio aus Berlin.',
  photoLead: 'Echte Aufnahmen aus Berliner Restaurants und Cafés: Gerichte, Drinks, Ambiente und Events.',
  photoShowMore: 'Mehr anzeigen',
  photoShowLess: 'Weniger anzeigen',
  photoGalleryLabel: 'Gastronomie-Fotografie',
  digitalEyebrow: 'SMART QR · GROWTH AI',
  digitalTitle: 'Ihr Restaurant. Klar im Blick.',
  digitalLead:
    'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort. Smart QR bringt Speisekarte und Gästeinformationen mit einem Scan direkt auf den Tisch.',
  digitalDashboardAlt: 'Growth-AI-Dashboard mit Übersicht, Nachrichten und Kalender für Restaurant Muster',
  digitalDashboardCaption: 'Growth AI · Übersicht',
  digitalQrAlt: 'Smart-QR-Gästeseite von Restaurant Muster auf dem Smartphone',
  digitalQrCaption: 'Smart QR · Gästeseite',
  digitalFrameLabel: 'Growth AI',
  digitalGuestFrameLabel: 'Smart QR',
  digitalGuestDesktopAlt: 'Smart-QR-Gästeseite von Restaurant Muster auf dem Desktop',
  digitalGuestDesktopCaption: 'Smart QR · Gästeseite',
  digitalPhoneHeroAlt: 'Smart-QR-Gästeseite von Restaurant Muster auf dem Smartphone',
  digitalPhoneStoryAlt: 'Smart-QR-Storybereich der Gästeseite auf dem Smartphone',
  digitalPhoneRecommendAlt: 'Tagesempfehlung auf der Smart-QR-Gästeseite',
  digitalPhoneHeroCaption: 'Gästeseite',
  digitalPhoneStoryCaption: 'Story',
  digitalPhoneRecommendCaption: 'Empfehlung',
  digitalAdminQrAlt: 'Smart-QR-Verwaltung mit QR-Code für Restaurant Muster',
  digitalAdminMenuAlt: 'Smart-QR-Verwaltung zum Hochladen von Logo und Speisekarte',
  digitalAdminRecommendAlt: 'Smart-QR-Editor für die Tagesempfehlung',
  digitalAdminQrCaption: 'QR-Code',
  digitalAdminMenuCaption: 'Speisekarte',
  digitalAdminRecommendCaption: 'Tagesempfehlung',
  galleryEyebrow: 'ARBEITEN',
  galleryTitle: 'Ausgewählte Arbeiten.',
  galleryCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Holzornament',
    Familienfiguren: 'Familienfiguren',
    Lasergravur: 'Lasergravur',
    Laserzuschnitt: 'Laserzuschnitt',
    'Smart QR': 'Smart QR'
  },
  materialsTitle: 'Echte Laserarbeiten.',
  materials: {
    Schiefer: { title: 'Schiefer', line: 'Sushi House · Logo · QR-Code', alt: 'Lasergravierter Schiefer-Untersetzer für Sushi House' },
    Massivholz: { title: 'Massivholz', line: 'Christbaumschmuck · Name · Schneeflocken', alt: 'Lasergeschnittener Holz-Christbaumschmuck mit dem Namen Linh' },
    Holzfiguren: { title: 'Holzfiguren', line: 'Personalisiert · lasergeschnitten · graviert', alt: 'Personalisierte lasergeschnittene Holz-Rentiere' },
    Lasergravur: { title: 'Lasergravur', line: 'Werkstatt · Metall · Präzision', alt: 'Lasergravur von Schraubenschlüsseln in der Werkstatt' },
    Laserzuschnitt: { title: 'Laserzuschnitt', line: 'Holz · Figuren · Serienfertigung', alt: 'Laserzuschnitt personalisierter Holz-Rentiere' }
  },
  processEyebrow: 'JL SOLUTIONS · BERLIN',
  processTitle: 'So läuft ein Shooting.',
  processBack: 'Zurück',
  processNext: 'Weiter',
  processComplete: 'Gespräch buchen',
  processBook: 'Shooting anfragen',
  consultNote: 'Ich möchte ein Foto- und Video-Shooting anfragen.',
  consultSubject: 'JL Solutions – Shooting',
  faqTitle: 'Häufige Fragen zu Shootings in Berlin.',
  faqs: [
    {
      q: 'Für welche Betriebe macht JL Solutions Food-Fotos in Berlin?',
      a: 'Wir fotografieren und filmen für Restaurants, Cafés, Bars und andere Gastronomiebetriebe in Berlin. Dazu gehören Gerichte, Drinks, Details und das Ambiente Ihrer Räume.'
    },
    {
      q: 'Wo findet das Shooting statt?',
      a: 'Die Aufnahmen entstehen direkt in Ihrem Betrieb in Berlin. So zeigen die Fotos Ihre Gerichte und Räume in ihrem echten Umfeld.'
    },
    {
      q: 'Wie läuft ein Restaurant-Shooting ab?',
      a: 'Sie nennen uns Ort, Wunschtermin und die gewünschten Motive. Danach stimmen wir Ablauf, Licht und Motive ab. Anschließend nehmen wir Fotos und Videos auf und bearbeiten sie für Sie.'
    },
    {
      q: 'Kann ich Fotos und Reels im selben Termin aufnehmen lassen?',
      a: 'Ja, Foto und Video lassen sich in einem Termin kombinieren. Schreiben Sie uns, welche Bilder und Videos Sie benötigen, dann planen wir den Ablauf entsprechend.'
    },
    {
      q: 'Für welche Kanäle eignen sich die Aufnahmen?',
      a: 'Für Ihre Speisekarte, Website, Lieferdienst-Profile, Ihr Google-Profil und Social Media wie Instagram und TikTok.'
    },
    {
      q: 'Was kostet ein Food-Shooting in Berlin?',
      a: 'Das hängt vom Umfang, der Anzahl der Motive und davon ab, ob Sie Fotos, Videos oder beides benötigen. Sie erhalten vorab ein individuelles Angebot.'
    },
    {
      q: 'Wie bereite ich mein Restaurant auf das Shooting vor?',
      a: 'Wählen Sie vorab die wichtigsten Gerichte und Getränke aus und vereinbaren Sie möglichst einen Termin außerhalb der Hauptgeschäftszeit. Weitere Einzelheiten stimmen wir gemeinsam ab.'
    },
    {
      q: 'Welche Nutzungsrechte erhalte ich an den Bildern?',
      a: 'Nennen Sie uns bei der Anfrage, wo Sie die Aufnahmen verwenden möchten. Die Nutzungsrechte halten wir im Angebot fest.'
    },
    {
      q: 'Fotografiert JL Solutions auch Events?',
      a: eventClubFaq('de')
    },
    {
      q: 'Wie kann ich ein Shooting anfragen?',
      a: 'Über den Chat auf jlsolutions.info, per E-Mail an jonyngo@jlsolutions.info oder per Telefon/WhatsApp unter +49 152 33953121. Nennen Sie uns bitte Ort, Termin und gewünschte Motive.'
    },
    {
      q: 'Brauchen meine Gäste eine App?',
      a: 'Nein. Die Restaurantseite von Smart QR öffnet sich nach dem Scan im Browser.'
    }
  ],
  contactEyebrow: 'KONTAKT',
  contactTitle: 'Shooting anfragen.',
  contactLead: 'Erzählen Sie uns kurz Ort, Termin und was Sie zeigen möchten. Im Chat geben Sie Name und E-Mail an; wir antworten persönlich.',
  contactCta: 'Shooting anfragen',
  locationLabel: 'STANDORT',
  ownerLabel: 'GESCHÄFTSFÜHRER',
  phoneLabel: 'TELEFON / WHATSAPP',
  emailLabel: 'E-MAIL',
  quoteNote: 'Kosten und Ablauf klären wir im Angebot.',
  vatNote: 'Keine Umsatzsteuer. Kleinunternehmer gemäß § 19 UStG.',
  footerTagline: 'Fotografie und Video für Gastronomie, Hotels und Events in Berlin.',
  footerLegal: 'Rechtliches',
  lightboxClose: 'Vorschau schließen',
  lightboxPrev: 'Vorheriges Bild',
  lightboxNext: 'Nächstes Bild',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Sprache wählen',
  googleView: 'Auf Google ansehen',
  googleReview: 'Bewertung schreiben',
  mapTitle: 'JL Solutions auf Google Maps',
  mapNote: 'Die Karte wird erst nach Ihrem Klick von Google geladen. Dabei kann Google Ihre IP-Adresse verarbeiten.',
  mapLoad: 'Karte laden',
  studioIntro: 'JL Solutions ist ein Foto- und Videostudio von Jony Ngo in Berlin-Lichtenberg. Wir fotografieren und filmen Gerichte, Drinks und Räume für Restaurants, Cafés und Bars in Berlin. Zusätzlich bieten wir Eventfotografie, Eventvideo und Lasergravur an.',
  footerServices: [
    { label: 'Food-Fotografie in Berlin', href: '/photo-film/' },
    { label: 'Food-Videos und Reels in Berlin', href: '/food-video-berlin/' },
    { label: 'Eventfotografie in Berlin', href: '/eventfotografie-berlin/' },
    { label: 'Lasergravur in Berlin', href: '/gravur/' }
  ]
}

const en: Copy = {
  nav: [
    { label: 'Food photography', href: '/en/photo-film/' },
    { label: 'Food video', href: '/en/food-video-berlin/' },
    { label: 'Event photo', href: '/en/eventfotografie-berlin/' },
    { label: 'Laser engraving', href: '/en/gravur/' },
    { label: 'Contact', href: '/en/#kontakt' }
  ],
  navAria: 'Main navigation',
  pageTitle: 'JL Solutions | Photography & Video Berlin',
  pageDescription: 'Photography and video for restaurants, hotels and events in Berlin.',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Photography & video',
  heroAccent: 'for restaurants, hotels and events in Berlin.',
  heroLead: 'Food photos, interiors, reels and event coverage from real Berlin locations.',
  heroPrimary: 'View portfolio',
  heroSecondary: 'Request a shoot',
  heroWorkshopAlt: 'Grilled prawns on a banana leaf at Warung Beruang',
  heroProductsAlt: 'Crisp dishes with orange and berries at Phở Dô',
  heroQrAlt: 'Warm bar interior with stools at Vue Bistro',
  marquee: ['Photo & Film · Restaurants · Hotels · Events · ', 'Reels · Food photography · Berlin · '],
  marqueeStatic: 'Photo & Film · Restaurants · Hotels · Events · Reels · Berlin',
  productionsEyebrow: 'SERVICES',
  productionsTitle: 'What we produce',
  productionsLead: 'Photography and video for restaurants, hotels, events and brands in Berlin.',
  productions: [
    { title: 'Food photography', line: 'Dishes, drinks and details for menus and social media.', image: '/assets/photo-phodo-dark-hero.webp', alt: 'Crisp dishes with orange and berries at Phở Dô' },
    { title: 'Interior / atmosphere', line: 'Room, light and mood for restaurants and cafés.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Restaurant atmosphere with lanterns and neon at Phở Dô' },
    { title: 'Reels & short videos', line: 'Short clips for social media, shot on location.', image: '/assets/photo-vue-bistro-bar.webp', alt: 'Colourful cocktails at the bar at Vue Bistro' },
    { title: 'Event and wedding photography', line: 'Celebrations, weddings and special occasions.', image: '/assets/event-wedding-couple.webp', alt: 'Bride and groom beneath the stone arches on their wedding day' },
    { title: 'Hotel', line: 'Rooms, bars and stays, photographed on location.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Restaurant atmosphere with lanterns and neon at Phở Dô' },
    { title: 'Events', line: 'Club nights, concerts and company events — atmosphere, acts and crowd in photo and video.', image: '/assets/event-club-01.webp', alt: 'Concert photography Berlin: crowd with phone lights and signs in the club', href: '/eventfotografie-berlin/' }
  ],
  moreEyebrow: 'MORE SERVICES',
  moreTitle: 'Laser, events and digital.',
  moreLead: 'Alongside photo and film, Laser & Cut, Events & Decor, Smart QR and Growth AI stay available.',
  moreLinks: [
    { href: '/gravur', label: 'Laser & Cut' },
    { href: '/events', label: 'Events & Decor' },
    { href: '/smart-qr', label: 'Smart QR' },
    { href: '/growth-ai', label: 'Growth AI' }
  ],
  servicesEyebrow: 'SERVICES',
  servicesTitle: 'What we produce',
  servicesLead: 'Photography and video for restaurants, hotels, events and brands in Berlin.',
  services: {
    gravur: {
      title: 'Laser & Cut',
      line: 'Engraving · Cutting · Signs',
      body: 'Custom engraving, cutting, signs and personalised products.',
      alt: 'Personalised laser-cut wooden reindeer figures on the laser bed'
    },
    events: {
      title: 'Events & Decor',
      line: 'Weddings · Celebrations · Business',
      body: 'Individual decoration and planning for weddings, celebrations and business events.',
      alt: 'Bride and groom beneath stone arches at a wedding'
    },
    'photo-film': {
      title: 'Photo & Film',
      line: 'Restaurants · Hotels · Events',
      body: 'Photography and video for restaurants, hotels, events and brands.',
      alt: 'Dark plated dish photographed at Vue Bistro'
    },
    digital: {
      title: 'Digital',
      line: 'Smart QR · Growth AI',
      body: 'Smart QR, digital menus and Growth AI for your marketing.',
      alt: 'Smart QR guest page for Restaurant Muster on desktop'
    }
  },
  laserEyebrow: 'LASER & CUT',
  laserTitle: 'Real laser work from the workshop.',
  laserLead: 'Engraving, cutting and personalised pieces: slate, wood and live laser work.',
  laserCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Wooden ornament',
    Familienfiguren: 'Family figures',
    Lasergravur: 'Laser engraving',
    Laserzuschnitt: 'Laser cutting'
  },
  videoBadge: 'Workshop video',
  photoEyebrow: 'PHOTO & FILM',
  photoTitle: 'Portfolio from Berlin.',
  photoLead: 'Real photographs from Berlin restaurants and cafés: dishes, drinks, interiors and events.',
  photoShowMore: 'Show more',
  photoShowLess: 'Show less',
  photoGalleryLabel: 'Restaurant photography',
  digitalEyebrow: 'SMART QR · GROWTH AI',
  digitalTitle: 'Your restaurant, clearly in view.',
  digitalLead:
    'Growth AI brings messages, calendar and results together in one place. Smart QR puts the menu and guest information on the table with a single scan.',
  digitalDashboardAlt: 'Growth AI dashboard overview with messages and calendar for Restaurant Muster',
  digitalDashboardCaption: 'Growth AI · Overview',
  digitalQrAlt: 'Smart QR guest page for Restaurant Muster on a phone',
  digitalQrCaption: 'Smart QR · Guest page',
  digitalFrameLabel: 'Growth AI',
  digitalGuestFrameLabel: 'Smart QR',
  digitalGuestDesktopAlt: 'Smart QR guest page for Restaurant Muster on desktop',
  digitalGuestDesktopCaption: 'Smart QR · Guest page',
  digitalPhoneHeroAlt: 'Smart QR guest page for Restaurant Muster on a phone',
  digitalPhoneStoryAlt: 'Smart QR story section of the guest page on a phone',
  digitalPhoneRecommendAlt: 'Daily recommendation on the Smart QR guest page',
  digitalPhoneHeroCaption: 'Guest page',
  digitalPhoneStoryCaption: 'Story',
  digitalPhoneRecommendCaption: 'Recommendation',
  digitalAdminQrAlt: 'Smart QR admin view with the QR code for Restaurant Muster',
  digitalAdminMenuAlt: 'Smart QR admin view for uploading a logo and menu',
  digitalAdminRecommendAlt: 'Smart QR editor for the daily recommendation',
  digitalAdminQrCaption: 'QR code',
  digitalAdminMenuCaption: 'Menu',
  digitalAdminRecommendCaption: 'Daily recommendation',
  galleryEyebrow: 'WORK',
  galleryTitle: 'Selected work.',
  galleryCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Wooden ornament',
    Familienfiguren: 'Family figures',
    Lasergravur: 'Laser engraving',
    Laserzuschnitt: 'Laser cutting',
    'Smart QR': 'Smart QR'
  },
  materialsTitle: 'Real laser work.',
  materials: {
    Schiefer: { title: 'Slate', line: 'Sushi House · Logo · QR code', alt: 'Laser-engraved slate coaster for Sushi House' },
    Massivholz: { title: 'Solid wood', line: 'Christmas ornament · Name · Snowflakes', alt: 'Laser-cut wooden Christmas ornament engraved with the name Linh' },
    Holzfiguren: { title: 'Wooden figures', line: 'Personalised · laser-cut · engraved', alt: 'Personalised laser-cut wooden reindeer figures' },
    Lasergravur: { title: 'Laser engraving', line: 'Workshop · Metal · Precision', alt: 'Laser engraving of wrenches in the workshop' },
    Laserzuschnitt: { title: 'Laser cutting', line: 'Wood · Figures · Series production', alt: 'Laser cutting of personalised wooden reindeer' }
  },
  processEyebrow: 'JL SOLUTIONS · BERLIN',
  processTitle: 'How a shoot works.',
  processBack: 'Back',
  processNext: 'Next',
  processComplete: 'Book a call',
  processBook: 'Request a shoot',
  consultNote: 'I would like to request a photo and video shoot.',
  consultSubject: 'JL Solutions – Shoot',
  faqTitle: 'Common questions about shoots in Berlin.',
  faqs: [
    {
      q: 'Which businesses does JL Solutions photograph in Berlin?',
      a: 'We photograph and film for restaurants, cafés, bars and other food businesses in Berlin. That includes dishes, drinks, details and the atmosphere of your rooms.'
    },
    {
      q: 'Where does the shoot take place?',
      a: 'The pictures are taken in your business in Berlin, so the photos show your dishes and rooms in their real setting.'
    },
    {
      q: 'How does a restaurant shoot work?',
      a: 'You tell us the place, the preferred date and the shots you want. We then agree the sequence, the light and the motifs. After that we take the photos and videos and edit them for you.'
    },
    {
      q: 'Can photos and reels be made in the same appointment?',
      a: 'Yes. Photo and video can be combined in one appointment. Tell us which images and videos you need, and we will plan the sequence accordingly.'
    },
    {
      q: 'Which channels are the pictures for?',
      a: 'For your menu, website, delivery profiles, Google profile and social media such as Instagram and TikTok.'
    },
    {
      q: 'What does a food shoot in Berlin cost?',
      a: 'It depends on the scope, the number of shots and whether you need photos, videos or both. You receive an individual quote in advance.'
    },
    {
      q: 'How do I prepare my restaurant for the shoot?',
      a: 'Choose the most important dishes and drinks in advance and, if possible, book a time outside the busiest service. We agree the other details together.'
    },
    {
      q: 'What usage rights do I receive for the images?',
      a: 'Tell us in your enquiry where you want to use the pictures. The usage rights are set out in the quote.'
    },
    {
      q: 'Does JL Solutions also photograph events?',
      a: eventClubFaq('en')
    },
    {
      q: 'How can I request a shoot?',
      a: 'Via the chat on jlsolutions.info, by email to jonyngo@jlsolutions.info or by phone/WhatsApp on +49 152 33953121. Please include the place, the date and the shots you want.'
    },
    {
      q: 'Do guests need an app?',
      a: 'No. The Smart QR restaurant page opens in a browser after scanning.'
    }
  ],
  contactEyebrow: 'CONTACT',
  contactTitle: 'Request a shoot.',
  contactLead: 'Tell us the place, the date and what you want to show. Enter your name and email in the chat; we reply personally.',
  contactCta: 'Request a shoot',
  locationLabel: 'LOCATION',
  ownerLabel: 'OWNER',
  phoneLabel: 'PHONE / WHATSAPP',
  emailLabel: 'EMAIL',
  quoteNote: 'We clarify the process and costs in your quote.',
  vatNote: 'No VAT is shown. Small business under § 19 UStG.',
  footerTagline: 'Photography and video for restaurants, hotels and events in Berlin.',
  footerLegal: 'Legal',
  lightboxClose: 'Close preview',
  lightboxPrev: 'Previous image',
  lightboxNext: 'Next image',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Choose language',
  googleView: 'View on Google',
  googleReview: 'Write a review',
  mapTitle: 'JL Solutions on Google Maps',
  mapNote: 'The map loads from Google only after you click. Google may then process your IP address.',
  mapLoad: 'Load map',
  studioIntro: 'JL Solutions is a photo and video studio run by Jony Ngo in Berlin-Lichtenberg. We photograph and film dishes, drinks and rooms for restaurants, cafés and bars in Berlin. We also offer event photography, event video and laser engraving.',
  footerServices: [
    { label: 'Food photography in Berlin', href: '/en/photo-film/' },
    { label: 'Food videos and reels in Berlin', href: '/en/food-video-berlin/' },
    { label: 'Event photography in Berlin', href: '/en/eventfotografie-berlin/' },
    { label: 'Laser engraving in Berlin', href: '/en/gravur/' }
  ]
}

const vi: Copy = {
  nav: [
    { label: 'Ảnh món ăn', href: '/vi/photo-film/' },
    { label: 'Video món ăn', href: '/vi/food-video-berlin/' },
    { label: 'Ảnh sự kiện', href: '/vi/eventfotografie-berlin/' },
    { label: 'Khắc laser', href: '/vi/gravur/' },
    { label: 'Liên hệ', href: '/vi/#kontakt' }
  ],
  navAria: 'Điều hướng chính',
  pageTitle: 'JL Solutions | Nhiếp ảnh & Video Berlin',
  pageDescription: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Nhiếp ảnh & video',
  heroAccent: 'cho nhà hàng, khách sạn và sự kiện tại Berlin.',
  heroLead: 'Ảnh món ăn, không gian, reel và sự kiện từ những địa điểm thật tại Berlin.',
  heroPrimary: 'Xem portfolio',
  heroSecondary: 'Đặt buổi chụp',
  heroWorkshopAlt: 'Tôm nướng trên lá chuối tại Warung Beruang',
  heroProductsAlt: 'Món chiên với cam và quả mọng tại Phở Dô',
  heroQrAlt: 'Không gian quầy bar ấm với ghế cao tại Vue Bistro',
  marquee: ['Photo & Film · Nhà hàng · Khách sạn · Sự kiện · ', 'Reel · Ảnh món ăn · Berlin · '],
  marqueeStatic: 'Photo & Film · Nhà hàng · Khách sạn · Sự kiện · Reel · Berlin',
  productionsEyebrow: 'DỊCH VỤ',
  productionsTitle: 'Chúng tôi sản xuất gì',
  productionsLead: 'Nhiếp ảnh và video cho nhà hàng, khách sạn, sự kiện và thương hiệu tại Berlin.',
  productions: [
    { title: 'Ảnh món ăn', line: 'Món ăn, đồ uống và chi tiết cho thực đơn và mạng xã hội.', image: '/assets/photo-phodo-dark-hero.webp', alt: 'Món chiên với cam và quả mọng tại Phở Dô' },
    { title: 'Không gian / nội thất', line: 'Không gian, ánh sáng và không khí cho nhà hàng và quán cà phê.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Không gian nhà hàng với đèn lồng và neon tại Phở Dô' },
    { title: 'Reel và video ngắn', line: 'Clip ngắn cho mạng xã hội, quay tại địa điểm.', image: '/assets/photo-vue-bistro-bar.webp', alt: 'Cocktail nhiều màu tại quầy bar Vue Bistro' },
    { title: 'Ảnh sự kiện và cưới', line: 'Tiệc, đám cưới và những dịp đặc biệt.', image: '/assets/event-wedding-couple.webp', alt: 'Cô dâu và chú rể dưới những mái vòm đá trong ngày cưới' },
    { title: 'Khách sạn', line: 'Phòng, quầy bar và không gian lưu trú, chụp tại chỗ.', image: '/assets/photo-phodo-ambiance.webp', alt: 'Không gian nhà hàng với đèn lồng và neon tại Phở Dô' },
    { title: 'Sự kiện', line: 'Đêm club, hòa nhạc và sự kiện công ty — không khí, nghệ sĩ và khán giả qua ảnh và video.', image: '/assets/event-club-01.webp', alt: 'Ảnh hòa nhạc Berlin: khán giả với đèn điện thoại và biển hiệu trong club', href: '/eventfotografie-berlin/' }
  ],
  moreEyebrow: 'DỊCH VỤ KHÁC',
  moreTitle: 'Laser, sự kiện và digital.',
  moreLead: 'Bên cạnh ảnh và phim, Laser & Cut, Events & Decor, Smart QR và Growth AI vẫn có thể xem.',
  moreLinks: [
    { href: '/gravur', label: 'Laser & Cut' },
    { href: '/events', label: 'Events & Decor' },
    { href: '/smart-qr', label: 'Smart QR' },
    { href: '/growth-ai', label: 'Growth AI' }
  ],
  servicesEyebrow: 'DỊCH VỤ',
  servicesTitle: 'Chúng tôi sản xuất gì',
  servicesLead: 'Nhiếp ảnh và video cho nhà hàng, khách sạn, sự kiện và thương hiệu tại Berlin.',
  services: {
    gravur: {
      title: 'Laser & Cut',
      line: 'Khắc · Cắt · Biển hiệu',
      body: 'Khắc, cắt, biển hiệu và sản phẩm cá nhân hóa theo yêu cầu.',
      alt: 'Những chú tuần lộc gỗ cắt laser được cá nhân hóa trên bàn máy'
    },
    events: {
      title: 'Events & Decor',
      line: 'Đám cưới · Tiệc · Doanh nghiệp',
      body: 'Trang trí và lên kế hoạch cho đám cưới, buổi tiệc và sự kiện doanh nghiệp.',
      alt: 'Cô dâu chú rể dưới những vòm đá trong ngày cưới'
    },
    'photo-film': {
      title: 'Photo & Film',
      line: 'Nhà hàng · Khách sạn · Sự kiện',
      body: 'Nhiếp ảnh và video cho nhà hàng, khách sạn, sự kiện và thương hiệu.',
      alt: 'Ảnh món ăn tối màu tại Vue Bistro'
    },
    digital: {
      title: 'Digital',
      line: 'Smart QR · Growth AI',
      body: 'Smart QR, thực đơn số và Growth AI hỗ trợ marketing.',
      alt: 'Trang khách Smart QR của Restaurant Muster trên máy tính'
    }
  },
  laserEyebrow: 'LASER & CUT',
  laserTitle: 'Sản phẩm laser thật từ xưởng.',
  laserLead: 'Khắc, cắt và sản phẩm cá nhân hóa: đá slate, gỗ và quá trình laser đang chạy.',
  laserCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Đồ trang trí gỗ',
    Familienfiguren: 'Tượng gia đình',
    Lasergravur: 'Khắc laser',
    Laserzuschnitt: 'Cắt laser'
  },
  videoBadge: 'Video xưởng',
  photoEyebrow: 'PHOTO & FILM',
  photoTitle: 'Portfolio từ Berlin.',
  photoLead: 'Ảnh thật từ nhà hàng và quán cà phê tại Berlin: món ăn, đồ uống, không gian và sự kiện.',
  photoShowMore: 'Xem thêm',
  photoShowLess: 'Thu gọn',
  photoGalleryLabel: 'Nhiếp ảnh ẩm thực',
  digitalEyebrow: 'SMART QR · GROWTH AI',
  digitalTitle: 'Nhà hàng của bạn, rõ trong tầm mắt.',
  digitalLead:
    'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi. Smart QR đưa thực đơn và thông tin cho khách lên bàn chỉ với một lần quét.',
  digitalDashboardAlt: 'Bảng điều khiển Growth AI với tổng quan, tin nhắn và lịch cho Restaurant Muster',
  digitalDashboardCaption: 'Growth AI · Tổng quan',
  digitalQrAlt: 'Trang khách Smart QR của Restaurant Muster trên điện thoại',
  digitalQrCaption: 'Smart QR · Trang khách',
  digitalFrameLabel: 'Growth AI',
  digitalGuestFrameLabel: 'Smart QR',
  digitalGuestDesktopAlt: 'Trang khách Smart QR của Restaurant Muster trên máy tính',
  digitalGuestDesktopCaption: 'Smart QR · Trang khách',
  digitalPhoneHeroAlt: 'Trang khách Smart QR của Restaurant Muster trên điện thoại',
  digitalPhoneStoryAlt: 'Phần câu chuyện trên trang khách Smart QR trên điện thoại',
  digitalPhoneRecommendAlt: 'Món gợi ý trong ngày trên trang khách Smart QR',
  digitalPhoneHeroCaption: 'Trang khách',
  digitalPhoneStoryCaption: 'Câu chuyện',
  digitalPhoneRecommendCaption: 'Gợi ý',
  digitalAdminQrAlt: 'Trang quản trị Smart QR với mã QR cho Restaurant Muster',
  digitalAdminMenuAlt: 'Trang quản trị Smart QR để tải logo và thực đơn',
  digitalAdminRecommendAlt: 'Trình chỉnh sửa món gợi ý trong ngày của Smart QR',
  digitalAdminQrCaption: 'Mã QR',
  digitalAdminMenuCaption: 'Thực đơn',
  digitalAdminRecommendCaption: 'Gợi ý trong ngày',
  galleryEyebrow: 'TÁC PHẨM',
  galleryTitle: 'Tác phẩm chọn lọc.',
  galleryCaptions: {
    'Sushi House': 'Sushi House',
    Holzornament: 'Đồ trang trí gỗ',
    Familienfiguren: 'Tượng gia đình',
    Lasergravur: 'Khắc laser',
    Laserzuschnitt: 'Cắt laser',
    'Smart QR': 'Smart QR'
  },
  materialsTitle: 'Sản phẩm laser thật.',
  materials: {
    Schiefer: { title: 'Đá slate', line: 'Sushi House · Logo · Mã QR', alt: 'Đế lót ly đá slate khắc laser cho Sushi House' },
    Massivholz: { title: 'Gỗ nguyên khối', line: 'Đồ trang trí Noel · Tên · Bông tuyết', alt: 'Đồ trang trí cây thông gỗ cắt laser với tên Linh' },
    Holzfiguren: { title: 'Tượng gỗ', line: 'Cá nhân hóa · cắt laser · khắc', alt: 'Những chú tuần lộc gỗ cắt laser được cá nhân hóa' },
    Lasergravur: { title: 'Khắc laser', line: 'Xưởng · Kim loại · Chính xác', alt: 'Khắc laser cờ lê trong xưởng' },
    Laserzuschnitt: { title: 'Cắt laser', line: 'Gỗ · Tượng · Sản xuất hàng loạt', alt: 'Cắt laser tuần lộc gỗ cá nhân hóa' }
  },
  processEyebrow: 'JL SOLUTIONS · BERLIN',
  processTitle: 'Một buổi chụp diễn ra thế nào.',
  processBack: 'Quay lại',
  processNext: 'Tiếp',
  processComplete: 'Đặt lịch trao đổi',
  processBook: 'Đặt buổi chụp',
  consultNote: 'Tôi muốn đặt một buổi chụp ảnh và quay video.',
  consultSubject: 'JL Solutions – Buổi chụp',
  faqTitle: 'Câu hỏi thường gặp về buổi chụp tại Berlin.',
  faqs: [
    {
      q: 'JL Solutions chụp ảnh món ăn tại Berlin cho những cơ sở nào?',
      a: 'Chúng tôi chụp ảnh và quay phim cho nhà hàng, quán cà phê, quán bar và các cơ sở ẩm thực khác tại Berlin. Nội dung gồm món ăn, đồ uống, chi tiết và không gian của bạn.'
    },
    {
      q: 'Buổi chụp diễn ra ở đâu?',
      a: 'Ảnh được chụp ngay tại cơ sở của bạn ở Berlin, để món ăn và không gian hiện lên trong bối cảnh thật.'
    },
    {
      q: 'Một buổi chụp nhà hàng diễn ra thế nào?',
      a: 'Bạn cho chúng tôi biết địa điểm, thời gian mong muốn và những cảnh cần chụp. Sau đó chúng tôi thống nhất trình tự, ánh sáng và chủ đề. Tiếp theo chúng tôi chụp ảnh, quay video và chỉnh sửa cho bạn.'
    },
    {
      q: 'Có thể chụp ảnh và làm reel trong cùng một buổi không?',
      a: 'Có. Ảnh và video có thể kết hợp trong một buổi. Hãy cho chúng tôi biết bạn cần những hình ảnh và video nào, rồi chúng tôi lên kế hoạch phù hợp.'
    },
    {
      q: 'Ảnh dùng được cho những kênh nào?',
      a: 'Cho thực đơn, website, hồ sơ trên ứng dụng giao đồ ăn, hồ sơ Google và mạng xã hội như Instagram và TikTok.'
    },
    {
      q: 'Một buổi chụp món ăn tại Berlin có giá bao nhiêu?',
      a: 'Điều đó phụ thuộc vào phạm vi, số lượng cảnh và việc bạn cần ảnh, video hay cả hai. Bạn nhận báo giá riêng trước khi thực hiện.'
    },
    {
      q: 'Tôi chuẩn bị nhà hàng cho buổi chụp thế nào?',
      a: 'Hãy chọn trước những món ăn và đồ uống quan trọng nhất, và nếu có thể hãy đặt lịch ngoài giờ cao điểm. Các chi tiết khác chúng tôi thống nhất cùng bạn.'
    },
    {
      q: 'Tôi nhận quyền sử dụng hình ảnh như thế nào?',
      a: 'Khi gửi yêu cầu, hãy cho chúng tôi biết bạn muốn dùng ảnh ở đâu. Quyền sử dụng được ghi trong báo giá.'
    },
    {
      q: 'JL Solutions có chụp sự kiện không?',
      a: eventClubFaq('vi')
    },
    {
      q: 'Làm sao để đặt một buổi chụp?',
      a: 'Qua chat trên jlsolutions.info, email jonyngo@jlsolutions.info hoặc điện thoại/WhatsApp +49 152 33953121. Vui lòng ghi địa điểm, thời gian và những cảnh bạn muốn.'
    },
    {
      q: 'Khách có cần ứng dụng không?',
      a: 'Không. Trang nhà hàng của Smart QR mở trên trình duyệt sau khi quét.'
    }
  ],
  contactEyebrow: 'LIÊN HỆ',
  contactTitle: 'Đặt buổi chụp.',
  contactLead: 'Hãy kể ngắn địa điểm, thời gian và điều bạn muốn thể hiện. Trong chat, bạn điền tên và email; chúng tôi trả lời trực tiếp.',
  contactCta: 'Đặt buổi chụp',
  locationLabel: 'ĐỊA ĐIỂM',
  ownerLabel: 'CHỦ DOANH NGHIỆP',
  phoneLabel: 'ĐIỆN THOẠI / WHATSAPP',
  emailLabel: 'EMAIL',
  quoteNote: 'Chi phí và quy trình được làm rõ trong báo giá.',
  vatNote: 'Không tính thuế GTGT. Doanh nghiệp nhỏ theo § 19 UStG.',
  footerTagline: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.',
  footerLegal: 'Pháp lý',
  lightboxClose: 'Đóng xem trước',
  lightboxPrev: 'Ảnh trước',
  lightboxNext: 'Ảnh tiếp theo',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Chọn ngôn ngữ',
  googleView: 'Xem trên Google',
  googleReview: 'Viết đánh giá',
  mapTitle: 'JL Solutions trên Google Maps',
  mapNote: 'Bản đồ chỉ được tải từ Google sau khi bạn bấm. Khi đó Google có thể xử lý địa chỉ IP của bạn.',
  mapLoad: 'Tải bản đồ',
  studioIntro: 'JL Solutions là studio ảnh và video của Jony Ngo tại Berlin-Lichtenberg. Chúng tôi chụp và quay món ăn, đồ uống và không gian cho nhà hàng, quán cà phê và quán bar tại Berlin. Ngoài ra chúng tôi nhận ảnh sự kiện, video sự kiện và khắc laser.',
  footerServices: [
    { label: 'Chụp ảnh món ăn tại Berlin', href: '/vi/photo-film/' },
    { label: 'Video món ăn và reel tại Berlin', href: '/vi/food-video-berlin/' },
    { label: 'Chụp ảnh sự kiện tại Berlin', href: '/vi/eventfotografie-berlin/' },
    { label: 'Khắc laser tại Berlin', href: '/vi/gravur/' }
  ]
}

export const copies: Record<Locale, Copy> = { de, en, vi }

export function copyFor(locale: Locale) {
  return copies[locale]
}
