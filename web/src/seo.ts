import { eventClubName } from './content/eventClub'

export const siteOrigin = 'https://jlsolutions.info'

export type SeoPage = {
  path: string
  locale: 'de' | 'en' | 'vi'
  title: string
  description: string
  canonicalPath: string
  noindex?: boolean
}

const legal = {
  impressum: {
    de: { title: 'Impressum | JL Solutions', description: 'Anbieterkennzeichnung von JL Solutions, Herzbergstraße 128, 10365 Berlin.' },
    en: { title: 'Imprint | JL Solutions', description: 'Legal notice for JL Solutions, Herzbergstraße 128, 10365 Berlin.' },
    vi: { title: 'Impressum | JL Solutions', description: 'Thông tin nhà cung cấp của JL Solutions, Herzbergstraße 128, 10365 Berlin.' }
  },
  datenschutz: {
    de: { title: 'Datenschutz | JL Solutions', description: 'Datenschutzerklärung von JL Solutions für Website, Chat und geschäftliche Profile.' },
    en: { title: 'Privacy | JL Solutions', description: 'Privacy notice of JL Solutions for the website, chat and business profiles.' },
    vi: { title: 'Bảo mật | JL Solutions', description: 'Thông báo bảo mật của JL Solutions cho website, chat và hồ sơ doanh nghiệp.' }
  },
  nutzungsbedingungen: {
    de: { title: 'Nutzungsbedingungen | JL Solutions', description: 'Nutzungsbedingungen für die Website und die geschäftlichen Auftritte von JL Solutions.' },
    en: { title: 'Terms of use | JL Solutions', description: 'Terms of use for the JL Solutions website and business profiles.' },
    vi: { title: 'Điều khoản sử dụng | JL Solutions', description: 'Điều khoản sử dụng website và hồ sơ doanh nghiệp của JL Solutions.' }
  }
} as const

export function seoFor(pathname: string): SeoPage {
  const clean = pathname.endsWith('/') || pathname === '/' ? pathname : `${pathname}/`
  const locale = clean.startsWith('/en/') ? 'en' : clean.startsWith('/vi/') ? 'vi' : 'de'
  const bare = locale === 'de' ? clean : clean.replace(/^\/(en|vi)/, '') || '/'
  const prefix = locale === 'de' ? '' : `/${locale}`

  const pages: Record<string, { title: string; description: string }> = {
    '/': locale === 'en'
      ? { title: 'JL Solutions | Photography & Video Berlin', description: 'Photography and video for restaurants, hotels and events in Berlin.' }
      : locale === 'vi'
        ? { title: 'JL Solutions | Nhiếp ảnh & Video Berlin', description: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.' }
        : { title: 'JL Solutions | Fotografie & Video Berlin', description: 'Fotografie und Video für Gastronomie, Hotels und Events in Berlin.' },
    '/photo-film/': locale === 'en'
      ? { title: 'Food photography Berlin | JL Solutions', description: 'Food and restaurant photography for restaurants, cafés and bars in Berlin.' }
      : locale === 'vi'
        ? { title: 'Chụp ảnh món ăn Berlin | JL Solutions', description: 'Chụp ảnh món ăn và nhà hàng cho quán ăn, cà phê và bar tại Berlin.' }
        : { title: 'Food-Fotografie Berlin | JL Solutions', description: 'Food-Fotografie und Restaurantfotografie für Gastronomie in Berlin: Gerichte, Drinks und Ambiente.' },
    '/food-video-berlin/': locale === 'en'
      ? { title: 'Food video and reels Berlin | JL Solutions', description: 'Food video and reels for restaurants, cafés and bars in Berlin.' }
      : locale === 'vi'
        ? { title: 'Video món ăn và reel Berlin | JL Solutions', description: 'Video món ăn và reel cho nhà hàng, quán cà phê và quán bar tại Berlin.' }
        : { title: 'Food-Video und Reels Berlin | JL Solutions', description: 'Food-Video und Reels für Restaurants, Cafés und Bars in Berlin.' },
    '/eventfotografie-berlin/': locale === 'en'
      ? { title: 'Event photography Berlin | JL Solutions', description: `Event photography and video in Berlin, including club events at ${eventClubName}.` }
      : locale === 'vi'
        ? { title: 'Chụp ảnh sự kiện Berlin | JL Solutions', description: `Chụp ảnh và quay video sự kiện tại Berlin, trong đó có các đêm nhạc tại ${eventClubName}.` }
        : { title: 'Eventfotografie Berlin | JL Solutions', description: `Eventfotografie und Eventvideo in Berlin, unter anderem für Club-Events im ${eventClubName}.` },
    '/events/': locale === 'en'
      ? { title: 'Events and decor in Berlin | JL Solutions', description: 'Custom decoration and planning for weddings, celebrations and company events in Berlin.' }
      : locale === 'vi'
        ? { title: 'Sự kiện và trang trí tại Berlin | JL Solutions', description: 'Trang trí và lên kế hoạch cho đám cưới, buổi tiệc và sự kiện công ty tại Berlin.' }
        : { title: 'Events & Decor in Berlin | JL Solutions', description: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen in Berlin.' },
    '/gravur/': locale === 'en'
      ? { title: 'Laser engraving and custom products in Berlin | JL Solutions', description: 'Custom laser engraving, cutting, signs and personalised products from Berlin.' }
      : locale === 'vi'
        ? { title: 'Khắc laser và sản phẩm riêng tại Berlin | JL Solutions', description: 'Khắc laser, cắt, biển hiệu và sản phẩm cá nhân hóa từ Berlin.' }
        : { title: 'Lasergravur & individuelle Produkte in Berlin | JL Solutions', description: 'Individuelle Lasergravuren, Zuschnitte, Schilder und personalisierte Produkte aus Berlin.' },
    '/digital/': locale === 'en'
      ? { title: 'Smart QR and Growth AI | JL Solutions', description: 'Smart QR, digital menus and Growth AI for your marketing.' }
      : locale === 'vi'
        ? { title: 'Smart QR và Growth AI | JL Solutions', description: 'Smart QR, thực đơn số và Growth AI cho marketing của bạn.' }
        : { title: 'Smart QR & Growth AI | JL Solutions', description: 'Smart QR, digitale Speisekarten und Growth AI für Ihr Marketing.' },
    '/smart-qr/': locale === 'en'
      ? { title: 'Smart QR for restaurants | JL Solutions', description: 'Smart QR puts the menu and guest information on the table with a single scan.' }
      : locale === 'vi'
        ? { title: 'Smart QR cho nhà hàng | JL Solutions', description: 'Smart QR đưa thực đơn và thông tin khách lên bàn chỉ với một lần quét.' }
        : { title: 'Smart QR für Restaurants | JL Solutions', description: 'Smart QR bringt Speisekarte und Gästeinformationen mit einem Scan direkt auf den Tisch.' },
    '/growth-ai/': locale === 'en'
      ? { title: 'Growth AI for restaurants | JL Solutions', description: 'Growth AI brings messages, calendar and results together in one place.' }
      : locale === 'vi'
        ? { title: 'Growth AI cho nhà hàng | JL Solutions', description: 'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi.' }
        : { title: 'Growth AI für Restaurants | JL Solutions', description: 'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort.' }
  }

  for (const key of ['impressum', 'datenschutz', 'nutzungsbedingungen'] as const) {
    if (bare === `/${key}/`) {
      const meta = legal[key][locale]
      return {
        path: clean,
        locale,
        title: meta.title,
        description: meta.description,
        canonicalPath: locale === 'de' ? `/${key}/` : `/${key}/`,
        noindex: locale !== 'de'
      }
    }
  }

  const meta = pages[bare] ?? {
    title: locale === 'en' ? 'Page not found | JL Solutions' : locale === 'vi' ? 'Không tìm thấy trang | JL Solutions' : 'Seite nicht gefunden | JL Solutions',
    description: locale === 'en' ? 'This page does not exist.' : locale === 'vi' ? 'Trang này không tồn tại.' : 'Diese Seite gibt es nicht.'
  }

  return {
    path: clean,
    locale,
    title: meta.title,
    description: meta.description,
    canonicalPath: `${prefix}${bare === '/' ? '/' : bare}`
  }
}

export function alternates(canonicalPath: string) {
  const bare = canonicalPath.replace(/^\/(en|vi)(?=\/|$)/, '') || '/'
  const normalized = bare === '/' ? '/' : bare.endsWith('/') ? bare : `${bare}/`
  return {
    de: `${siteOrigin}${normalized}`,
    en: `${siteOrigin}/en${normalized === '/' ? '/' : normalized}`,
    vi: `${siteOrigin}/vi${normalized === '/' ? '/' : normalized}`,
    xDefault: `${siteOrigin}${normalized}`
  }
}
