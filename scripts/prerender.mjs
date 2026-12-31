import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const origin = 'https://jlsolutions.info';
const routes = ['/', '/en/', '/vi/'];
const pages = ['photo-film', 'food-video-berlin', 'eventfotografie-berlin', 'events', 'gravur', 'digital', 'smart-qr', 'growth-ai', 'impressum', 'datenschutz', 'nutzungsbedingungen'];
for (const page of pages) {
  routes.push(`/${page}/`, `/en/${page}/`, `/vi/${page}/`);
}

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function headFor(seo, alternates) {
  const canonical = `${origin}${seo.canonicalPath}`;
  const locale = seo.locale === 'en' ? 'en_GB' : seo.locale === 'vi' ? 'vi_VN' : 'de_DE';
  const robots = seo.noindex ? '<meta name="robots" content="noindex,follow" />' : '';
  return `
    <title>${escapeAttr(seo.title)}</title>
    <meta name="description" content="${escapeAttr(seo.description)}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="de" href="${alternates.de}" />
    <link rel="alternate" hreflang="en" href="${alternates.en}" />
    <link rel="alternate" hreflang="vi" href="${alternates.vi}" />
    <link rel="alternate" hreflang="x-default" href="${alternates.xDefault}" />
    <meta property="og:title" content="${escapeAttr(seo.title)}" />
    <meta property="og:description" content="${escapeAttr(seo.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${locale}" />
    <meta property="og:image" content="${origin}/assets/photo-phodo-dark-hero.webp" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />
    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />
    <meta name="twitter:image" content="${origin}/assets/photo-phodo-dark-hero.webp" />
    ${robots}
  `;
}

function applyHead(template, seo, alternates, body, lang) {
  let html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/<meta name="description" content="[^"]*" \/>/, '')
    .replace(/<meta property="og:title" content="[^"]*" \/>/, '')
    .replace(/<meta property="og:description" content="[^"]*" \/>/, '')
    .replace(/<meta property="og:image" content="[^"]*" \/>/, '')
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, '')
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\s*/g, '')
    .replace('</head>', `${headFor(seo, alternates)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

const template = await readFile('dist/index.html', 'utf8');
const server = await import(pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href);
async function seoFor(pathname) {
  return server.seoFor(pathname);
}

async function alternatesFor(path) {
  return server.alternates(path);
}

for (const route of routes) {
  const seo = await seoFor(route);
  const legal = /\/(impressum|datenschutz|nutzungsbedingungen)\/$/.test(seo.canonicalPath);
  const alternates = legal
    ? { de: `${origin}${seo.canonicalPath}`, en: `${origin}${seo.canonicalPath}`, vi: `${origin}${seo.canonicalPath}`, xDefault: `${origin}${seo.canonicalPath}` }
    : await alternatesFor(seo.canonicalPath);
  const body = server.render(route);
  if (!body.includes('<h1') && !body.includes('<h1 ')) throw new Error(`${route} ohne H1`);
  const html = applyHead(template, seo, alternates, body, seo.locale);
  const file = route === '/' ? 'dist/index.html' : join('dist', route, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const notFoundSeo = {
  locale: 'de',
  title: 'Seite nicht gefunden | JL Solutions',
  description: 'Diese Seite gibt es nicht.',
  canonicalPath: '/404.html',
  noindex: true
};
const notFound = applyHead(
  template,
  notFoundSeo,
  { de: `${origin}/`, en: `${origin}/`, vi: `${origin}/`, xDefault: `${origin}/` },
  server.render('/seite-nicht-gefunden/'),
  'de'
);
await writeFile('dist/404.html', notFound);
console.log(`Vorgezeichnet: ${routes.length} Seiten und 404.html`);
