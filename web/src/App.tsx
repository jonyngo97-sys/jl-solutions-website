import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import PillNav from '@/components/PillNav'
import { copyFor } from '@/content/copy'
import { homePath, isHomePath, localeFromPath, locales } from '@/locale'
import Home from '@/pages/Home'
import Legal from '@/pages/Legal'

function LanguageSwitch({ locale }: { locale: ReturnType<typeof localeFromPath> }) {
  const copy = copyFor(locale)
  return (
    <nav className="lang-switch" aria-label={copy.languageAria}>
      {locales.map(code => (
        <a
          key={code}
          href={homePath(code)}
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
  const home = isHomePath(location.pathname)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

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
              href: home ? link.hash : homePath(locale, link.hash)
            }))}
          />
          <div className="absolute right-3 top-3 hidden sm:right-5 sm:top-5 lg:block">
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t border-white/10 px-5 py-12 pb-24 text-sm text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-base font-medium text-zinc-200">JL Solutions · Berlin</p>
              <p className="mt-1">{copy.footerTagline}</p>
            </div>
            <LanguageSwitch locale={locale} />
          </div>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 JL Solutions · Berlin</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={copy.footerLegal}>
              <a href="/impressum.html">Impressum</a>
              <a href="/datenschutz.html">Datenschutz</a>
              <a href="/nutzungsbedingungen.html">Nutzungsbedingungen</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Frame>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/en" element={<Home />} />
          <Route path="/en/" element={<Home />} />
          <Route path="/vi" element={<Home />} />
          <Route path="/vi/" element={<Home />} />
          <Route path="/impressum" element={<Legal page="impressum" />} />
          <Route path="/impressum.html" element={<Legal page="impressum" />} />
          <Route path="/datenschutz" element={<Legal page="datenschutz" />} />
          <Route path="/datenschutz.html" element={<Legal page="datenschutz" />} />
          <Route path="/nutzungsbedingungen" element={<Legal page="nutzungsbedingungen" />} />
          <Route path="/nutzungsbedingungen.html" element={<Legal page="nutzungsbedingungen" />} />
        </Routes>
      </Frame>
    </BrowserRouter>
  )
}
