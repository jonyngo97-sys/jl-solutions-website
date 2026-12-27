import type { ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import PillNav from '@/components/PillNav'
import Home from '@/pages/Home'
import Legal from '@/pages/Legal'

const links = [
  { label: 'Leistungen', hash: '#leistungen' },
  { label: 'Laser & Cut', hash: '#laser-cut' },
  { label: 'Photo & Film', hash: '#photo-film' },
  { label: 'Digital', hash: '#digital' },
  { label: 'Arbeiten', hash: '#galerie' },
  { label: 'Ablauf', hash: '#ablauf' },
  { label: 'Kontakt', hash: '#kontakt' }
]

function Frame({ children }: { children: ReactNode }) {
  const home = useLocation().pathname === '/'
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-5">
        <PillNav
          logo="/assets/jl-icon.png"
          logoAlt="JL Solutions"
          logoHref="/"
          theme="dark"
          layout="joined"
          surface="glass"
          size="sm"
          hoverEffect="fill"
          highlightColor="#5227FF"
          highlightTextColor="#ffffff"
          collapse="auto"
          activeHref="#"
          ariaLabel="Hauptnavigation"
          items={links.map(link => ({
            label: link.label,
            href: home ? link.hash : `/${link.hash}`
          }))}
        />
      </header>
      {children}
      <footer className="border-t border-white/10 px-5 py-10 text-sm text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 JL Solutions · Berlin</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Rechtliches">
            <a href="/impressum.html">Impressum</a>
            <a href="/datenschutz.html">Datenschutz</a>
            <a href="/nutzungsbedingungen.html">Nutzungsbedingungen</a>
          </nav>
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
