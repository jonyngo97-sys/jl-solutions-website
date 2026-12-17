import legal from '@/content/legal.json'

const pages = legal as Record<string, { hero: string; article: string }>

export default function Legal({ page }: { page: string }) {
  const entry = pages[page]
  return (
    <main className="legal-copy mx-auto max-w-3xl px-5 pb-24 pt-28">
      <section dangerouslySetInnerHTML={{ __html: entry.hero }} />
      <article className="mt-10" dangerouslySetInnerHTML={{ __html: entry.article }} />
    </main>
  )
}
