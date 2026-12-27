import type { Locale } from '@/locale'

export type ServiceCopy = {
  title: string
  line: string
  body: string
  alt: string
}

export type Copy = {
  nav: { label: string; hash: string }[]
  navAria: string
  heroKicker: string
  heroTitle: string
  heroAccent: string
  heroLead: string
  heroPrimary: string
  heroSecondary: string
  heroWorkshopAlt: string
  heroProductsAlt: string
  heroQrAlt: string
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
}

const de: Copy = {
  nav: [
    { label: 'Leistungen', hash: '#leistungen' },
    { label: 'Laser & Cut', hash: '#laser-cut' },
    { label: 'Photo & Film', hash: '#photo-film' },
    { label: 'Digital', hash: '#digital' },
    { label: 'Arbeiten', hash: '#galerie' },
    { label: 'Ablauf', hash: '#ablauf' },
    { label: 'Kontakt', hash: '#kontakt' }
  ],
  navAria: 'Hauptnavigation',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Handwerk und Gestaltung.',
  heroAccent: 'Aus Berlin.',
  heroLead: 'Lasergravur, Eventdekoration, Foto & Film und digitale Lösungen für Ihr Projekt.',
  heroPrimary: 'Leistungen entdecken',
  heroSecondary: 'Projekt besprechen',
  heroWorkshopAlt: 'Personalisierte lasergeschnittene Holz-Rentiere auf dem Laserbett',
  heroProductsAlt: 'Lasergravierter Schiefer-Untersetzer für Sushi House mit Logo und QR-Code',
  heroQrAlt: 'Smart-QR-Gästeseite von Restaurant Muster auf dem Desktop',
  marquee: ['Laser & Cut · Events & Decor · Photo & Film · ', 'Smart QR · Growth AI · Berlin · '],
  marqueeStatic: 'Laser & Cut · Events & Decor · Photo & Film · Smart QR · Growth AI',
  servicesEyebrow: 'LEISTUNGEN',
  servicesTitle: 'Vier Geschäftsbereiche. Ein Partner in Berlin.',
  servicesLead: 'Persönlich abgestimmt – von der ersten Idee bis zum fertigen Ergebnis.',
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
      line: 'Gastronomie · Gerichte · Ambiente',
      body: 'Fotografie und Film für Restaurants und Cafés: Gerichte, Drinks und Raumstimmung.',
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
  photoTitle: 'Gastronomie-Fotografie aus Berlin.',
  photoLead: 'Echte Aufnahmen aus Berliner Restaurants und Cafés: Gerichte, Drinks und Ambiente.',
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
  processTitle: 'Eine Idee reicht für den Anfang.',
  processBack: 'Zurück',
  processNext: 'Weiter',
  processComplete: 'Gespräch buchen',
  processBook: 'Kostenloses Erstgespräch buchen',
  consultNote: 'Ich möchte ein kostenloses Erstgespräch buchen.',
  consultSubject: 'JL Solutions – Erstgespräch',
  faqTitle: 'Ihr Einstieg, kurz erklärt.',
  faqs: [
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
      a: 'Schreiben Sie uns im Chat oder per E-Mail. Tragen Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht ein; wir antworten persönlich.'
    }
  ],
  contactEyebrow: 'KONTAKT',
  contactTitle: 'Lassen Sie uns Ihr Vorhaben besprechen.',
  contactLead: 'Erzählen Sie uns kurz, was Sie brauchen. Im Chat geben Sie Name und E-Mail an; wir antworten persönlich.',
  contactCta: 'Persönlich beraten lassen',
  locationLabel: 'STANDORT',
  ownerLabel: 'GESCHÄFTSFÜHRER',
  phoneLabel: 'TELEFON / WHATSAPP',
  emailLabel: 'E-MAIL',
  quoteNote: 'Kosten und Ablauf klären wir im Angebot.',
  vatNote: 'Keine Umsatzsteuer. Kleinunternehmer gemäß § 19 UStG.',
  footerTagline: 'Handwerk, Gestaltung und digitale Lösungen aus Berlin.',
  footerLegal: 'Rechtliches',
  lightboxClose: 'Vorschau schließen',
  lightboxPrev: 'Vorheriges Bild',
  lightboxNext: 'Nächstes Bild',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Sprache wählen'
}

const en: Copy = {
  nav: [
    { label: 'Services', hash: '#leistungen' },
    { label: 'Laser & Cut', hash: '#laser-cut' },
    { label: 'Photo & Film', hash: '#photo-film' },
    { label: 'Digital', hash: '#digital' },
    { label: 'Work', hash: '#galerie' },
    { label: 'Process', hash: '#ablauf' },
    { label: 'Contact', hash: '#kontakt' }
  ],
  navAria: 'Main navigation',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Craft and design.',
  heroAccent: 'Made in Berlin.',
  heroLead: 'Laser engraving, event decor, photography, film and digital solutions for your project.',
  heroPrimary: 'Explore services',
  heroSecondary: 'Discuss your project',
  heroWorkshopAlt: 'Personalised laser-cut wooden reindeer figures on the laser bed',
  heroProductsAlt: 'Laser-engraved slate coaster for Sushi House with logo and QR code',
  heroQrAlt: 'Smart QR guest page for Restaurant Muster on desktop',
  marquee: ['Laser & Cut · Events & Decor · Photo & Film · ', 'Smart QR · Growth AI · Berlin · '],
  marqueeStatic: 'Laser & Cut · Events & Decor · Photo & Film · Smart QR · Growth AI',
  servicesEyebrow: 'SERVICES',
  servicesTitle: 'Four specialist areas. One partner in Berlin.',
  servicesLead: 'Discussed with you personally – from the first idea to the finished result.',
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
      line: 'Dining · Dishes · Atmosphere',
      body: 'Photography and film for restaurants and cafés: dishes, drinks and room atmosphere.',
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
  photoTitle: 'Restaurant photography from Berlin.',
  photoLead: 'Real photographs from Berlin restaurants and cafés: dishes, drinks and atmosphere.',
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
  processTitle: 'An idea is all you need to start.',
  processBack: 'Back',
  processNext: 'Next',
  processComplete: 'Book a call',
  processBook: 'Book a free first consultation',
  consultNote: 'I would like to book a free first consultation.',
  consultSubject: 'JL Solutions – Consultation',
  faqTitle: 'Getting started, explained.',
  faqs: [
    {
      q: 'Which offer fits my needs?',
      a: 'From custom laser products to event decoration, photography, film and digital solutions, we can discuss a combination that suits your project.'
    },
    {
      q: 'Do guests need an app?',
      a: 'No. The Smart QR restaurant page opens in a browser after scanning.'
    },
    {
      q: 'How do I make an enquiry?',
      a: 'Write to us in the chat or by email. Enter your name, email address and message, and we will reply personally.'
    }
  ],
  contactEyebrow: 'CONTACT',
  contactTitle: 'Let’s discuss your project.',
  contactLead: 'Tell us briefly what you need. Enter your name and email in the chat; we reply personally.',
  contactCta: 'Talk to us',
  locationLabel: 'LOCATION',
  ownerLabel: 'OWNER',
  phoneLabel: 'PHONE / WHATSAPP',
  emailLabel: 'EMAIL',
  quoteNote: 'We clarify the process and costs in your quote.',
  vatNote: 'No VAT is shown. Small business under § 19 UStG.',
  footerTagline: 'Craft, design and digital solutions from Berlin.',
  footerLegal: 'Legal',
  lightboxClose: 'Close preview',
  lightboxPrev: 'Previous image',
  lightboxNext: 'Next image',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Choose language'
}

const vi: Copy = {
  nav: [
    { label: 'Dịch vụ', hash: '#leistungen' },
    { label: 'Laser & Cut', hash: '#laser-cut' },
    { label: 'Photo & Film', hash: '#photo-film' },
    { label: 'Digital', hash: '#digital' },
    { label: 'Tác phẩm', hash: '#galerie' },
    { label: 'Quy trình', hash: '#ablauf' },
    { label: 'Liên hệ', hash: '#kontakt' }
  ],
  navAria: 'Điều hướng chính',
  heroKicker: 'JL SOLUTIONS · BERLIN',
  heroTitle: 'Chế tác và thiết kế.',
  heroAccent: 'Từ Berlin.',
  heroLead: 'Khắc laser, trang trí sự kiện, nhiếp ảnh, quay phim và giải pháp số cho dự án của bạn.',
  heroPrimary: 'Khám phá dịch vụ',
  heroSecondary: 'Trao đổi về dự án',
  heroWorkshopAlt: 'Tượng tuần lộc gỗ cắt laser cá nhân hóa trên bàn máy laser',
  heroProductsAlt: 'Đế lót đá phiến khắc laser cho Sushi House với logo và mã QR',
  heroQrAlt: 'Trang khách Smart QR của Restaurant Muster trên máy tính',
  marquee: ['Laser & Cut · Events & Decor · Photo & Film · ', 'Smart QR · Growth AI · Berlin · '],
  marqueeStatic: 'Laser & Cut · Events & Decor · Photo & Film · Smart QR · Growth AI',
  servicesEyebrow: 'DỊCH VỤ',
  servicesTitle: 'Bốn lĩnh vực. Một đối tác tại Berlin.',
  servicesLead: 'Trao đổi trực tiếp với bạn – từ ý tưởng đầu tiên đến kết quả hoàn thiện.',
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
      line: 'Ẩm thực · Món ăn · Không gian',
      body: 'Nhiếp ảnh và quay phim cho nhà hàng và quán cà phê: món ăn, đồ uống và không gian.',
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
  photoTitle: 'Nhiếp ảnh ẩm thực từ Berlin.',
  photoLead: 'Ảnh thật từ nhà hàng và quán cà phê tại Berlin: món ăn, đồ uống và không gian.',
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
  processTitle: 'Một ý tưởng là đủ để bắt đầu.',
  processBack: 'Quay lại',
  processNext: 'Tiếp',
  processComplete: 'Đặt lịch trao đổi',
  processBook: 'Đặt buổi tư vấn đầu tiên miễn phí',
  consultNote: 'Tôi muốn đặt buổi tư vấn đầu tiên miễn phí.',
  consultSubject: 'JL Solutions – Tư vấn',
  faqTitle: 'Bắt đầu, giải thích ngắn.',
  faqs: [
    {
      q: 'Gói nào phù hợp với tôi?',
      a: 'Từ sản phẩm laser theo yêu cầu đến trang trí sự kiện, nhiếp ảnh, quay phim và giải pháp số: chúng tôi thống nhất phương án phù hợp với dự án của bạn.'
    },
    {
      q: 'Khách có cần ứng dụng không?',
      a: 'Không. Trang nhà hàng của Smart QR mở trên trình duyệt sau khi quét.'
    },
    {
      q: 'Làm sao để gửi yêu cầu?',
      a: 'Nhắn trong chat hoặc gửi email. Điền tên, địa chỉ email và nội dung; chúng tôi sẽ trả lời trực tiếp.'
    }
  ],
  contactEyebrow: 'LIÊN HỆ',
  contactTitle: 'Hãy cùng trao đổi về dự án của bạn.',
  contactLead: 'Hãy kể ngắn gọn bạn cần gì. Trong chat, bạn điền tên và email; chúng tôi trả lời trực tiếp.',
  contactCta: 'Tư vấn trực tiếp',
  locationLabel: 'ĐỊA ĐIỂM',
  ownerLabel: 'CHỦ DOANH NGHIỆP',
  phoneLabel: 'ĐIỆN THOẠI / WHATSAPP',
  emailLabel: 'EMAIL',
  quoteNote: 'Chi phí và quy trình được làm rõ trong báo giá.',
  vatNote: 'Không tính thuế GTGT. Doanh nghiệp nhỏ theo § 19 UStG.',
  footerTagline: 'Chế tác, thiết kế và giải pháp số từ Berlin.',
  footerLegal: 'Pháp lý',
  lightboxClose: 'Đóng xem trước',
  lightboxPrev: 'Ảnh trước',
  lightboxNext: 'Ảnh tiếp theo',
  instagramLabel: 'INSTAGRAM',
  languageAria: 'Chọn ngôn ngữ'
}

export const copies: Record<Locale, Copy> = { de, en, vi }

export function copyFor(locale: Locale) {
  return copies[locale]
}
