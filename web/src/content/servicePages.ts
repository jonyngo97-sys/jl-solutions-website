import type { Locale } from '@/locale'
import { eventClubName } from '@/content/eventClub'

export const serviceRoutes = ['gravur', 'events', 'photo-film', 'food-video-berlin', 'eventfotografie-berlin', 'smart-qr', 'growth-ai', 'digital'] as const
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
      pageTitle: 'Food-Fotografie Berlin | JL Solutions',
      pageDescription: 'Food-Fotografie und Restaurantfotografie für Gastronomie in Berlin: Gerichte, Drinks und Ambiente.',
      kicker: 'FOOD-FOTOGRAFIE',
      title: 'Food-Fotografie in Berlin.',
      lead: 'JL Solutions fotografiert Gerichte, Drinks und Räume für Restaurants, Cafés und Bars in Berlin.',
      cta: 'Shooting anfragen',
      enquiry: 'photo-film',
      note: 'Ich möchte ein Foto- und Video-Shooting anfragen.',
      points: [
        { title: 'Food-Fotografie', body: 'Gerichte, Drinks und Details für Karte und Social Media.' },
        { title: 'Interior und Ambiente', body: 'Raum, Licht und Stimmung für Restaurants und Cafés.' },
        { title: 'Events und Hotels', body: 'Feiern, Hochzeiten, Hotelräume und Aufenthalte, fotografiert vor Ort.' }
      ]
    },
    'food-video-berlin': {
      pageTitle: 'Food-Video und Reels Berlin | JL Solutions',
      pageDescription: 'Food-Video und Reels für Restaurants, Cafés und Bars in Berlin.',
      kicker: 'FOOD-VIDEO',
      title: 'Food-Video und Reels in Berlin.',
      lead: 'JL Solutions filmt Gerichte, Drinks und kurze Abläufe für Gastronomiebetriebe in Berlin.',
      cta: 'Video anfragen',
      enquiry: 'photo-film',
      note: 'Ich möchte Food-Video und Reels anfragen.',
      points: [
        { title: 'Reels', body: 'Kurze Clips für Social Media, gedreht im Betrieb.' },
        { title: 'Gerichte und Drinks', body: 'Bewegung und Anrichten, festgehalten vor Ort.' },
        { title: 'Foto und Video', body: 'Standbilder und Clips können in einem Termin entstehen.' }
      ]
    },
    'eventfotografie-berlin': {
      pageTitle: 'Eventfotografie Berlin | JL Solutions',
      pageDescription: `Eventfotografie und Eventvideo in Berlin, unter anderem für Club-Events im ${eventClubName}.`,
      kicker: 'EVENTFOTOGRAFIE',
      title: 'Eventfotografie und Videografie in Berlin.',
      lead: 'JL Solutions fotografiert und filmt Events in Berlin, zum Beispiel Seminare und Feiern.',
      cta: 'Eventaufnahme anfragen',
      enquiry: 'photo-film',
      note: 'Ich möchte Eventfotografie oder Eventvideo anfragen.',
      points: [
        { title: 'Seminare', body: 'Raum, Programm und Ablauf, festgehalten vor Ort.' },
        { title: 'Feiern', body: 'Private Feiern, fotografiert und gefilmt nach Absprache.' },
        { title: 'Firmen', body: 'Firmenveranstaltungen in Berlin, mit Foto oder Video.' }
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
      pageTitle: 'Food photography Berlin | JL Solutions',
      pageDescription: 'Food and restaurant photography for restaurants, cafés and bars in Berlin.',
      kicker: 'FOOD PHOTOGRAPHY',
      title: 'Food photography in Berlin.',
      lead: 'JL Solutions photographs dishes, drinks and rooms for restaurants, cafés and bars in Berlin.',
      cta: 'Request a shoot',
      enquiry: 'photo-film',
      note: 'I would like to request a photo and video shoot.',
      points: [
        { title: 'Food photography', body: 'Dishes, drinks and details for menus and social media.' },
        { title: 'Interiors', body: 'Space, light and atmosphere for restaurants and cafés.' },
        { title: 'Events and hotels', body: 'Celebrations, weddings, hotel rooms and stays, photographed on site.' }
      ]
    },
    'food-video-berlin': {
      pageTitle: 'Food video and reels Berlin | JL Solutions',
      pageDescription: 'Food video and reels for restaurants, cafés and bars in Berlin.',
      kicker: 'FOOD VIDEO',
      title: 'Food video and reels in Berlin.',
      lead: 'JL Solutions films dishes, drinks and short sequences for food businesses in Berlin.',
      cta: 'Request a video',
      enquiry: 'photo-film',
      note: 'I would like to enquire about food video and reels.',
      points: [
        { title: 'Reels', body: 'Short clips for social media, filmed in the business.' },
        { title: 'Dishes and drinks', body: 'Movement and plating, recorded on site.' },
        { title: 'Photo and video', body: 'Still pictures and clips can be made in one appointment.' }
      ]
    },
    'eventfotografie-berlin': {
      pageTitle: 'Event photography Berlin | JL Solutions',
      pageDescription: `Event photography and video in Berlin, including club events at ${eventClubName}.`,
      kicker: 'EVENT PHOTOGRAPHY',
      title: 'Event photography and videography in Berlin.',
      lead: 'JL Solutions photographs and films events in Berlin, for example seminars and celebrations.',
      cta: 'Request event coverage',
      enquiry: 'photo-film',
      note: 'I would like to enquire about event photography or event video.',
      points: [
        { title: 'Seminars', body: 'Room, programme and sequence, recorded on site.' },
        { title: 'Celebrations', body: 'Private celebrations, photographed and filmed as agreed.' },
        { title: 'Companies', body: 'Company events in Berlin, with photo or video.' }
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
      pageTitle: 'Chụp ảnh món ăn Berlin | JL Solutions',
      pageDescription: 'Chụp ảnh món ăn và nhà hàng cho quán ăn, cà phê và bar tại Berlin.',
      kicker: 'ẢNH MÓN ĂN',
      title: 'Chụp ảnh món ăn tại Berlin.',
      lead: 'JL Solutions chụp món ăn, đồ uống và không gian cho nhà hàng, quán cà phê và quán bar tại Berlin.',
      cta: 'Đặt buổi chụp',
      enquiry: 'photo-film',
      note: 'Tôi muốn đặt buổi chụp ảnh và quay video.',
      points: [
        { title: 'Ảnh món ăn', body: 'Món, đồ uống và chi tiết cho thực đơn và mạng xã hội.' },
        { title: 'Không gian', body: 'Không gian, ánh sáng và không khí cho nhà hàng và quán cà phê.' },
        { title: 'Sự kiện và khách sạn', body: 'Tiệc, đám cưới, phòng khách sạn và kỳ nghỉ, chụp tại chỗ.' }
      ]
    },
    'food-video-berlin': {
      pageTitle: 'Video món ăn và reel Berlin | JL Solutions',
      pageDescription: 'Video món ăn và reel cho nhà hàng, quán cà phê và quán bar tại Berlin.',
      kicker: 'VIDEO MÓN ĂN',
      title: 'Video món ăn và reel tại Berlin.',
      lead: 'JL Solutions quay món ăn, đồ uống và những đoạn ngắn cho cơ sở ẩm thực tại Berlin.',
      cta: 'Hỏi về video',
      enquiry: 'photo-film',
      note: 'Tôi muốn hỏi về video món ăn và reel.',
      points: [
        { title: 'Reel', body: 'Clip ngắn cho mạng xã hội, quay tại cơ sở.' },
        { title: 'Món ăn và đồ uống', body: 'Chuyển động và cách bày món, ghi lại tại chỗ.' },
        { title: 'Ảnh và video', body: 'Ảnh tĩnh và clip có thể thực hiện trong một buổi.' }
      ]
    },
    'eventfotografie-berlin': {
      pageTitle: 'Chụp ảnh sự kiện Berlin | JL Solutions',
      pageDescription: `Chụp ảnh và quay video sự kiện tại Berlin, trong đó có các đêm nhạc tại ${eventClubName}.`,
      kicker: 'ẢNH SỰ KIỆN',
      title: 'Chụp ảnh và quay video sự kiện tại Berlin.',
      lead: 'JL Solutions chụp ảnh và quay phim sự kiện tại Berlin, ví dụ hội thảo và buổi tiệc.',
      cta: 'Hỏi về sự kiện',
      enquiry: 'photo-film',
      note: 'Tôi muốn hỏi về ảnh hoặc video sự kiện.',
      points: [
        { title: 'Hội thảo', body: 'Không gian, chương trình và trình tự, ghi lại tại chỗ.' },
        { title: 'Tiệc', body: 'Tiệc riêng, chụp và quay theo thỏa thuận.' },
        { title: 'Công ty', body: 'Sự kiện công ty tại Berlin, với ảnh hoặc video.' }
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
