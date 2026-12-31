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

export function stripLocalePrefix(pathname: string) {
  if (pathname === '/en' || pathname === '/vi') return '/'
  if (pathname.startsWith('/en/') || pathname.startsWith('/vi/')) {
    const rest = pathname.slice(3)
    return rest.startsWith('/') ? rest : `/${rest}`
  }
  return pathname || '/'
}

export function localePath(locale: Locale, pathname: string, hash = '') {
  const bare = stripLocalePrefix(pathname)
  const suffix = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : ''
  if (bare === '/' || bare === '') return homePath(locale, hash)
  const prefix = locale === 'de' ? '' : `/${locale}`
  const path = bare.endsWith('/') ? bare : `${bare}/`
  return `${prefix}${path}${suffix}`
}

export function isHomePath(pathname: string) {
  return pathname === '/' || pathname === '/en' || pathname === '/en/' || pathname === '/vi' || pathname === '/vi/'
}
