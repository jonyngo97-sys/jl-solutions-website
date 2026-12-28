import type { Locale } from '@/locale'

export const serviceRoutes = ['gravur', 'events', 'photo-film', 'smart-qr', 'growth-ai', 'digital'] as const
export type ServiceRoute = (typeof serviceRoutes)[number]

export type ServicePageCopy = {
  pageTitle: string
  pageDescription: string
  kicker: string
  title: string
  lead: string
  cta: string
  enquiry: string
  note: string
  points: { title: string; body: string }[]
}

const pages: Record<Locale, Record<ServiceRoute, ServicePageCopy>> = {
  de: {
    gravur: {
      pageTitle: 'Lasergravur & individuelle Produkte in Berlin | JL Solutions',
      pageDescription: 'Individuelle Lasergravuren, Zuschnitte, Schilder und personalisierte Produkte aus Berlin.',
      kicker: 'LASER & CUT',
      title: 'Ihre Idee. Präzise gefertigt.',
      lead: 'Wir fertigen individuelle Schilder, Aufsteller und personalisierte Produkte für Unternehmen, Gastronomie und besondere Anlässe. Material, Gestaltung und Ausführung stimmen wir persönlich mit Ihnen ab.',
      cta: 'Gravur anfragen',
      enquiry: 'gravur',
      note: 'Ich möchte eine Lasergravur anfragen.',
      points: [
        { title: 'Gastronomie & Hotel', body: 'Reserviert-Schilder, Tischaufsteller, Menükarten, Zimmernummern und individuelle Ausstattung.' },
        { title: 'Schiefer & Holz', body: 'Gravuren auf Schiefer, Holz und weiteren Materialien für eine klare Präsentation.' },
        { title: 'Geschenke & Personalisierung', body: 'Namen, Motive oder eine Widmung auf einem passenden Produkt, vor der Fertigung abgestimmt.' }
      ]
    },
    events: {
      pageTitle: 'Events & Decor in Berlin | JL Solutions',
      pageDescription: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen in Berlin.',
      kicker: 'EVENTS & DECOR',
      title: 'Dekoration für Feiern und Hochzeiten.',
      lead: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen. Ablauf und Gestaltung stimmen wir mit Ihnen ab.',
      cta: 'Event anfragen',
      enquiry: 'events',
      note: 'Ich möchte Events & Decor anfragen.',
      points: [
        { title: 'Hochzeiten', body: 'Dekoration und Planung für den Tag, abgestimmt auf Ort und Ablauf.' },
        { title: 'Feiern', body: 'Private Feiern mit einer Gestaltung, die zum Anlass passt.' },
        { title: 'Firmen', body: 'Dekoration für Firmenveranstaltungen in Berlin.' }
      ]
    },
    'photo-film': {
      pageTitle: 'Fotografie & Video in Berlin | JL Solutions',
      pageDescription: 'Fotografie und Video für Gastronomie, Hotels und Events in Berlin.',
      kicker: 'PHOTO & FILM',
      title: 'Fotografie und Video aus Berlin.',
      lead: 'Food-Fotos, Ambiente, Reels und Eventaufnahmen aus echten Berliner Locations.',
      cta: 'Shooting anfragen',
      enquiry: 'photo-film',
      note: 'Ich möchte ein Foto- und Video-Shooting anfragen.',
      points: [
        { title: 'Food-Fotografie', body: 'Gerichte, Drinks und Details für Karte und Social Media.' },
        { title: 'Interior und Ambiente', body: 'Raum, Licht und Stimmung für Restaurants und Cafés.' },
        { title: 'Events und Hotels', body: 'Feiern, Hochzeiten, Hotelräume und Aufenthalte, fotografiert vor Ort.' }
      ]
    },
    'smart-qr': {
      pageTitle: 'Smart QR für Restaurants | JL Solutions',
      pageDescription: 'Smart QR bringt Speisekarte und Gästeinformationen mit einem Scan direkt auf den Tisch.',
      kicker: 'SMART QR',
      title: 'Speisekarte und Gästeinformationen per Scan.',
      lead: 'Die Restaurantseite von Smart QR öffnet sich nach dem Scan im Browser. Gäste brauchen keine App.',
      cta: 'Smart QR anfragen',
      enquiry: 'smart-qr',
      note: 'Ich möchte Smart QR anfragen.',
      points: [
        { title: 'Gästeseite', body: 'Speisekarte, Story und Tagesempfehlung auf dem Smartphone.' },
        { title: 'Verwaltung', body: 'QR-Code, Logo, Speisekarte und Tagesempfehlung an einem Ort.' },
        { title: 'Am Tisch', body: 'Ein Scan öffnet die aktuelle Seite im Browser.' }
      ]
    },
    'growth-ai': {
      pageTitle: 'Growth AI für Restaurants | JL Solutions',
      pageDescription: 'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort.',
      kicker: 'GROWTH AI',
      title: 'Nachrichten, Kalender und Ergebnisse an einem Ort.',
      lead: 'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort.',
      cta: 'Growth AI anfragen',
      enquiry: 'growth-ai',
      note: 'Ich möchte Growth AI anfragen.',
      points: [
        { title: 'Übersicht', body: 'Nachrichten, Kalender und Ergebnisse in einer Ansicht.' },
        { title: 'Für den Betrieb', body: 'Die Oberfläche zeigt Restaurant Muster als Beispiel.' },
        { title: 'Abstimmung', body: 'Kosten und Ablauf klären wir im Angebot.' }
      ]
    },
    digital: {
      pageTitle: 'Smart QR & Growth AI | JL Solutions',
      pageDescription: 'Smart QR, digitale Speisekarten und Growth AI für Ihr Marketing.',
      kicker: 'DIGITAL',
      title: 'Ihr Restaurant. Klar im Blick.',
      lead: 'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort. Smart QR bringt Speisekarte und Gästeinformationen mit einem Scan direkt auf den Tisch.',
      cta: 'Digitale Lösung anfragen',
      enquiry: 'digital',
      note: 'Ich möchte Smart QR oder Growth AI anfragen.',
      points: [
        { title: 'Smart QR', body: 'Speisekarte und Gästeinformationen mit einem Scan.' },
        { title: 'Growth AI', body: 'Nachrichten, Kalender und Ergebnisse an einem Ort.' },
        { title: 'Ohne App', body: 'Die Gästeseite öffnet sich im Browser.' }
      ]
    }
  },
  en: {
    gravur: {
      pageTitle: 'Laser engraving and custom products in Berlin | JL Solutions',
      pageDescription: 'Custom laser engraving, cutting, signs and personalised products from Berlin.',
      kicker: 'LASER & CUT',
      title: 'Your idea, made with precision.',
      lead: 'We make custom signs, stands and personalised products for businesses, restaurants and special occasions. Material, design and finish are agreed with you.',
      cta: 'Request engraving',
      enquiry: 'gravur',
      note: 'I would like to enquire about laser engraving.',
      points: [
        { title: 'Restaurants and hotels', body: 'Reserved signs, table stands, menus, room numbers and custom fittings.' },
        { title: 'Slate and wood', body: 'Engraving on slate, wood and other materials for a clear presentation.' },
        { title: 'Gifts and personalisation', body: 'Names, motifs or a dedication on a suitable product, agreed before production.' }
      ]
    },
    events: {
      pageTitle: 'Events and decor in Berlin | JL Solutions',
      pageDescription: 'Custom decoration and planning for weddings, celebrations and company events in Berlin.',
      kicker: 'EVENTS & DECOR',
      title: 'Decoration for celebrations and weddings.',
      lead: 'Custom decoration and planning for weddings, celebrations and company events. We agree the sequence and the look with you.',
      cta: 'Request an event',
      enquiry: 'events',
      note: 'I would like to enquire about Events & Decor.',
      points: [
        { title: 'Weddings', body: 'Decoration and planning for the day, matched to the venue and the schedule.' },
        { title: 'Celebrations', body: 'Private celebrations with a look that fits the occasion.' },
        { title: 'Companies', body: 'Decoration for company events in Berlin.' }
      ]
    },
    'photo-film': {
      pageTitle: 'Photography and video in Berlin | JL Solutions',
      pageDescription: 'Photography and video for restaurants, hotels and events in Berlin.',
      kicker: 'PHOTO & FILM',
      title: 'Photography and video from Berlin.',
      lead: 'Food photos, interiors, reels and event coverage from real Berlin locations.',
      cta: 'Request a shoot',
      enquiry: 'photo-film',
      note: 'I would like to request a photo and video shoot.',
      points: [
        { title: 'Food photography', body: 'Dishes, drinks and details for menus and social media.' },
        { title: 'Interiors', body: 'Space, light and atmosphere for restaurants and cafés.' },
        { title: 'Events and hotels', body: 'Celebrations, weddings, hotel rooms and stays, photographed on site.' }
      ]
    },
    'smart-qr': {
      pageTitle: 'Smart QR for restaurants | JL Solutions',
      pageDescription: 'Smart QR puts the menu and guest information on the table with a single scan.',
      kicker: 'SMART QR',
      title: 'Menu and guest information with one scan.',
      lead: 'The Smart QR restaurant page opens in the browser after a scan. Guests do not need an app.',
      cta: 'Request Smart QR',
      enquiry: 'smart-qr',
      note: 'I would like to enquire about Smart QR.',
      points: [
        { title: 'Guest page', body: 'Menu, story and daily recommendation on the phone.' },
        { title: 'Admin', body: 'QR code, logo, menu and daily recommendation in one place.' },
        { title: 'At the table', body: 'One scan opens the current page in the browser.' }
      ]
    },
    'growth-ai': {
      pageTitle: 'Growth AI for restaurants | JL Solutions',
      pageDescription: 'Growth AI brings messages, calendar and results together in one place.',
      kicker: 'GROWTH AI',
      title: 'Messages, calendar and results in one place.',
      lead: 'Growth AI brings messages, calendar and results together in one place.',
      cta: 'Request Growth AI',
      enquiry: 'growth-ai',
      note: 'I would like to enquire about Growth AI.',
      points: [
        { title: 'Overview', body: 'Messages, calendar and results in one view.' },
        { title: 'For the business', body: 'The screens show Restaurant Muster as the example.' },
        { title: 'Agreement', body: 'Cost and schedule are set out in the quote.' }
      ]
    },
    digital: {
      pageTitle: 'Smart QR and Growth AI | JL Solutions',
      pageDescription: 'Smart QR, digital menus and Growth AI for your marketing.',
      kicker: 'DIGITAL',
      title: 'Your restaurant, clearly in view.',
      lead: 'Growth AI brings messages, calendar and results together in one place. Smart QR puts the menu and guest information on the table with a single scan.',
      cta: 'Request a digital solution',
      enquiry: 'digital',
      note: 'I would like to enquire about Smart QR or Growth AI.',
      points: [
        { title: 'Smart QR', body: 'Menu and guest information with one scan.' },
        { title: 'Growth AI', body: 'Messages, calendar and results in one place.' },
        { title: 'No app', body: 'The guest page opens in the browser.' }
      ]
    }
  },
  vi: {
    gravur: {
      pageTitle: 'Khắc laser và sản phẩm riêng tại Berlin | JL Solutions',
      pageDescription: 'Khắc laser, cắt, biển hiệu và sản phẩm cá nhân hóa từ Berlin.',
      kicker: 'LASER & CUT',
      title: 'Ý tưởng của bạn, gia công chính xác.',
      lead: 'Chúng tôi làm biển hiệu, kệ để bàn và sản phẩm cá nhân hóa cho doanh nghiệp, nhà hàng và dịp đặc biệt. Chất liệu, thiết kế và hoàn thiện được thống nhất với bạn.',
      cta: 'Hỏi về khắc laser',
      enquiry: 'gravur',
      note: 'Tôi muốn hỏi về khắc laser.',
      points: [
        { title: 'Nhà hàng và khách sạn', body: 'Biển reserved, kệ để bàn, thực đơn, số phòng và đồ dùng riêng.' },
        { title: 'Đá slate và gỗ', body: 'Khắc trên đá slate, gỗ và chất liệu khác để trình bày rõ ràng.' },
        { title: 'Quà tặng và cá nhân hóa', body: 'Tên, họa tiết hoặc lời đề tặng trên sản phẩm phù hợp, thống nhất trước khi làm.' }
      ]
    },
    events: {
      pageTitle: 'Sự kiện và trang trí tại Berlin | JL Solutions',
      pageDescription: 'Trang trí và lên kế hoạch cho đám cưới, buổi tiệc và sự kiện công ty tại Berlin.',
      kicker: 'EVENTS & DECOR',
      title: 'Trang trí cho tiệc và đám cưới.',
      lead: 'Trang trí và lên kế hoạch cho đám cưới, buổi tiệc và sự kiện công ty. Chúng tôi thống nhất trình tự và cách thể hiện cùng bạn.',
      cta: 'Hỏi về sự kiện',
      enquiry: 'events',
      note: 'Tôi muốn hỏi về Events & Decor.',
      points: [
        { title: 'Đám cưới', body: 'Trang trí và lên kế hoạch cho ngày cưới, phù hợp địa điểm và lịch trình.' },
        { title: 'Tiệc', body: 'Tiệc riêng với cách trang trí phù hợp dịp.' },
        { title: 'Công ty', body: 'Trang trí cho sự kiện công ty tại Berlin.' }
      ]
    },
    'photo-film': {
      pageTitle: 'Nhiếp ảnh và video tại Berlin | JL Solutions',
      pageDescription: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.',
      kicker: 'PHOTO & FILM',
      title: 'Nhiếp ảnh và video từ Berlin.',
      lead: 'Ảnh món ăn, không gian, reel và sự kiện từ các địa điểm thật tại Berlin.',
      cta: 'Đặt buổi chụp',
      enquiry: 'photo-film',
      note: 'Tôi muốn đặt buổi chụp ảnh và quay video.',
      points: [
        { title: 'Ảnh món ăn', body: 'Món, đồ uống và chi tiết cho thực đơn và mạng xã hội.' },
        { title: 'Không gian', body: 'Không gian, ánh sáng và không khí cho nhà hàng và quán cà phê.' },
        { title: 'Sự kiện và khách sạn', body: 'Tiệc, đám cưới, phòng khách sạn và kỳ nghỉ, chụp tại chỗ.' }
      ]
    },
    'smart-qr': {
      pageTitle: 'Smart QR cho nhà hàng | JL Solutions',
      pageDescription: 'Smart QR đưa thực đơn và thông tin khách lên bàn chỉ với một lần quét.',
      kicker: 'SMART QR',
      title: 'Thực đơn và thông tin khách bằng một lần quét.',
      lead: 'Trang nhà hàng Smart QR mở trong trình duyệt sau khi quét. Khách không cần ứng dụng.',
      cta: 'Hỏi về Smart QR',
      enquiry: 'smart-qr',
      note: 'Tôi muốn hỏi về Smart QR.',
      points: [
        { title: 'Trang khách', body: 'Thực đơn, story và món đề xuất trong ngày trên điện thoại.' },
        { title: 'Quản lý', body: 'Mã QR, logo, thực đơn và món đề xuất ở một nơi.' },
        { title: 'Tại bàn', body: 'Một lần quét mở trang hiện tại trong trình duyệt.' }
      ]
    },
    'growth-ai': {
      pageTitle: 'Growth AI cho nhà hàng | JL Solutions',
      pageDescription: 'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi.',
      kicker: 'GROWTH AI',
      title: 'Tin nhắn, lịch và kết quả tại một nơi.',
      lead: 'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi.',
      cta: 'Hỏi về Growth AI',
      enquiry: 'growth-ai',
      note: 'Tôi muốn hỏi về Growth AI.',
      points: [
        { title: 'Tổng quan', body: 'Tin nhắn, lịch và kết quả trong một màn hình.' },
        { title: 'Cho nhà hàng', body: 'Các màn hình lấy Restaurant Muster làm ví dụ.' },
        { title: 'Thống nhất', body: 'Chi phí và quy trình được nêu trong báo giá.' }
      ]
    },
    digital: {
      pageTitle: 'Smart QR và Growth AI | JL Solutions',
      pageDescription: 'Smart QR, thực đơn số và Growth AI cho marketing của bạn.',
      kicker: 'DIGITAL',
      title: 'Nhà hàng của bạn, nhìn rõ.',
      lead: 'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi. Smart QR đưa thực đơn và thông tin khách lên bàn chỉ với một lần quét.',
      cta: 'Hỏi về giải pháp số',
      enquiry: 'digital',
      note: 'Tôi muốn hỏi về Smart QR hoặc Growth AI.',
      points: [
        { title: 'Smart QR', body: 'Thực đơn và thông tin khách với một lần quét.' },
        { title: 'Growth AI', body: 'Tin nhắn, lịch và kết quả tại một nơi.' },
        { title: 'Không cần ứng dụng', body: 'Trang khách mở trong trình duyệt.' }
      ]
    }
  }
}

export function isServiceRoute(value: string): value is ServiceRoute {
  return (serviceRoutes as readonly string[]).includes(value)
}

export function serviceFromPath(pathname: string): ServiceRoute | null {
  const bare = pathname.replace(/^\/(en|vi)(?=\/|$)/, '') || '/'
  const slug = bare.replace(/^\//, '').replace(/\/$/, '')
  return isServiceRoute(slug) ? slug : null
}

export function servicePageFor(locale: Locale, route: ServiceRoute) {
  return pages[locale][route]
}
