export type Locale = 'de' | 'en' | 'vi'

export const locales: Locale[] = ['de', 'en', 'vi']

export function localeFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en'
  if (pathname === '/vi' || pathname.startsWith('/vi/')) return 'vi'
  return 'de'
}

export function homePath(locale: Locale, hash = '') {
  const base = locale === 'de' ? '/' : `/${locale}/`
  if (!hash) return base
  return `${base}${hash.startsWith('#') ? hash : `#${hash}`}`
}

export function isHomePath(pathname: string) {
  return pathname === '/' || pathname === '/en' || pathname === '/en/' || pathname === '/vi' || pathname === '/vi/'
}
