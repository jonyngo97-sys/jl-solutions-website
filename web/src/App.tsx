import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import PillNav from '@/components/PillNav'
import { copyFor } from '@/content/copy'
import { homePath, localeFromPath, localePath, locales } from '@/locale'
import Home from '@/pages/Home'
import Legal from '@/pages/Legal'
import NotFound from '@/pages/NotFound'
import ServicePage from '@/pages/ServicePage'
import { serviceFromPath, servicePageFor } from '@/content/servicePages'

function LanguageSwitch({
  locale,
  pathname,
  hash,
  compact = false
}: {
  locale: ReturnType<typeof localeFromPath>
  pathname: string
  hash: string
  compact?: boolean
}) {
  const copy = copyFor(locale)
  return (
    <nav className={compact ? 'lang-switch lang-switch-compact' : 'lang-switch'} aria-label={copy.languageAria}>
      {locales.map(code => (
        <a
          key={code}
          href={localePath(code, pathname, hash)}
          hrefLang={code}
          lang={code}
          aria-current={code === locale ? 'page' : undefined}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  )
}

function Frame({ children }: { children: ReactNode }) {
  const location = useLocation()
  const locale = localeFromPath(location.pathname)
  const copy = copyFor(locale)

  useEffect(() => {
    document.documentElement.lang = locale
    const service = serviceFromPath(location.pathname)
    const page = service ? servicePageFor(locale, service) : null
    document.title = page?.pageTitle ?? copy.pageTitle
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', page?.pageDescription ?? copy.pageDescription)
  }, [locale, copy.pageTitle, copy.pageDescription, location.pathname])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3">
          <PillNav
            logo="/assets/jl-icon.png"
            logoAlt="JL Solutions"
            logoHref={homePath(locale)}
            theme="dark"
            layout="joined"
            surface="glass"
            size="sm"
            hoverEffect="fill"
            highlightColor="#e0a045"
            highlightTextColor="#1a1208"
            collapse="auto"
            activeHref="#"
            ariaLabel={copy.navAria}
            items={copy.nav.map(link => ({
              label: link.label,
              href: link.href
            }))}
            accessory={
              <LanguageSwitch locale={locale} pathname={location.pathname} hash={location.hash} compact />
            }
            menuExtra={
              <LanguageSwitch locale={locale} pathname={location.pathname} hash={location.hash} compact />
            }
          />
          <div className="absolute right-3 top-3 hidden sm:right-5 sm:top-5 lg:block">
            <LanguageSwitch locale={locale} pathname={location.pathname} hash={location.hash} />
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer px-5 py-14 pb-24 text-sm text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-lg font-medium tracking-tight text-[#f7f1e8]">JL Solutions</p>
              <p className="mt-2 max-w-md leading-relaxed">{copy.footerTagline}</p>
              <p className="mt-3 leading-relaxed">
                Herzbergstraße 128<br />
                Halle 1, Raum 113<br />
                10365 Berlin
              </p>
              <p className="mt-2">
                <a className="footer-link" href="tel:+4915233953121">+49 152 33953121</a>
              </p>
            </div>
            <nav className="flex flex-col gap-2 text-sm" aria-label={locale === 'en' ? 'Services' : locale === 'vi' ? 'Dịch vụ' : 'Leistungen'}>
              {copy.footerServices.map(link => (
                <a key={link.href} className="footer-link" href={link.href}>{link.label}</a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a className="footer-link" href="https://www.instagram.com/jl_solutions.de/" rel="noreferrer" target="_blank">
                Instagram · @jl_solutions.de
              </a>
              <a className="footer-link" href="mailto:jonyngo@jlsolutions.info">jonyngo@jlsolutions.info</a>
              <LanguageSwitch locale={locale} pathname={location.pathname} hash={location.hash} />
            </div>
          </div>
          <div className="flex flex-col gap-4 border-t border-[#e0a045]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 JL Solutions · Berlin</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={copy.footerLegal}>
              <a href="/impressum/">Impressum</a>
              <a href="/datenschutz/">Datenschutz</a>
              <a href="/nutzungsbedingungen/">Nutzungsbedingungen</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  )
}

export function AppRoutes() {
  return (
      <Frame>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/en" element={<Home />} />
          <Route path="/en/" element={<Home />} />
          <Route path="/vi" element={<Home />} />
          <Route path="/vi/" element={<Home />} />
          <Route path="/impressum" element={<Legal page="impressum" />} />
          <Route path="/impressum/" element={<Legal page="impressum" />} />
          <Route path="/impressum.html" element={<Legal page="impressum" />} />
          <Route path="/datenschutz" element={<Legal page="datenschutz" />} />
          <Route path="/datenschutz/" element={<Legal page="datenschutz" />} />
          <Route path="/datenschutz.html" element={<Legal page="datenschutz" />} />
          <Route path="/nutzungsbedingungen" element={<Legal page="nutzungsbedingungen" />} />
          <Route path="/nutzungsbedingungen/" element={<Legal page="nutzungsbedingungen" />} />
          <Route path="/nutzungsbedingungen.html" element={<Legal page="nutzungsbedingungen" />} />
          {['smart-qr', 'growth-ai', 'digital', 'photo-film', 'food-video-berlin', 'eventfotografie-berlin', 'events', 'gravur'].flatMap(route => [
            <Route key={route} path={`/${route}`} element={<ServicePage />} />,
            <Route key={`${route}-slash`} path={`/${route}/`} element={<ServicePage />} />,
            <Route key={`en-${route}`} path={`/en/${route}`} element={<ServicePage />} />,
            <Route key={`en-${route}-slash`} path={`/en/${route}/`} element={<ServicePage />} />,
            <Route key={`vi-${route}`} path={`/vi/${route}`} element={<ServicePage />} />,
            <Route key={`vi-${route}-slash`} path={`/vi/${route}/`} element={<ServicePage />} />
          ])}
          <Route path="*" element={<NotFound />} />
          {['impressum', 'datenschutz', 'nutzungsbedingungen'].flatMap(route => [
            <Route key={`en-${route}`} path={`/en/${route}`} element={<Legal page={route} />} />,
            <Route key={`en-${route}-slash`} path={`/en/${route}/`} element={<Legal page={route} />} />,
            <Route key={`en-${route}-html`} path={`/en/${route}.html`} element={<Legal page={route} />} />,
            <Route key={`vi-${route}`} path={`/vi/${route}`} element={<Legal page={route} />} />,
            <Route key={`vi-${route}-slash`} path={`/vi/${route}/`} element={<Legal page={route} />} />,
            <Route key={`vi-${route}-html`} path={`/vi/${route}.html`} element={<Legal page={route} />} />
          ])}
        </Routes>
      </Frame>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
