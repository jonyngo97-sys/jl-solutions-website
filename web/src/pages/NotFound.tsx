import { useLocation } from 'react-router-dom'
import { copyFor } from '@/content/copy'
import { homePath, localeFromPath } from '@/locale'

export default function NotFound() {
  const locale = localeFromPath(useLocation().pathname)
  const copy = copyFor(locale)
  const title = locale === 'en' ? 'Page not found' : locale === 'vi' ? 'Không tìm thấy trang' : 'Seite nicht gefunden'
  const lead = locale === 'en'
    ? 'This address is not a page of JL Solutions. Use the links below to return to the homepage or a service.'
    : locale === 'vi'
      ? 'Địa chỉ này không phải là một trang của JL Solutions. Hãy dùng các liên kết bên dưới để về trang chủ hoặc một dịch vụ.'
      : 'Diese Adresse ist keine Seite von JL Solutions. Über die Links unten gelangen Sie zur Startseite oder zu einer Leistung.'

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
      <p className="text-xs tracking-[0.22em] text-zinc-400">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-4 text-zinc-300">{lead}</p>
      <nav className="mt-8 flex flex-col gap-3">
        <a className="btn-gold w-fit" href={homePath(locale)}>{locale === 'en' ? 'Homepage' : locale === 'vi' ? 'Trang chủ' : 'Startseite'}</a>
        {copy.footerServices.map(link => (
          <a key={link.href} className="text-[#f0d7a4]" href={link.href}>{link.label}</a>
        ))}
      </nav>
    </main>
  )
}
