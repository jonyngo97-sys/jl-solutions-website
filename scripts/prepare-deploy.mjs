import { cp, mkdir, readdir, readFile, writeFile, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const localizedMeta = {
  en: {
    title: 'JL Solutions | Photography & Video Berlin',
    description: 'Photography and video for restaurants, hotels and events in Berlin.'
  },
  vi: {
    title: 'JL Solutions | Nhiếp ảnh & Video Berlin',
    description: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.'
  }
};

const serviceMeta = {
  gravur: {
    de: { title: 'Lasergravur & individuelle Produkte in Berlin | JL Solutions', description: 'Individuelle Lasergravuren, Zuschnitte, Schilder und personalisierte Produkte aus Berlin.' },
    en: { title: 'Laser engraving and custom products in Berlin | JL Solutions', description: 'Custom laser engraving, cutting, signs and personalised products from Berlin.' },
    vi: { title: 'Khắc laser và sản phẩm riêng tại Berlin | JL Solutions', description: 'Khắc laser, cắt, biển hiệu và sản phẩm cá nhân hóa từ Berlin.' }
  },
  events: {
    de: { title: 'Events & Decor in Berlin | JL Solutions', description: 'Individuelle Dekoration und Planung für Hochzeiten, Feiern und Firmenveranstaltungen in Berlin.' },
    en: { title: 'Events and decor in Berlin | JL Solutions', description: 'Custom decoration and planning for weddings, celebrations and company events in Berlin.' },
    vi: { title: 'Sự kiện và trang trí tại Berlin | JL Solutions', description: 'Trang trí và lên kế hoạch cho đám cưới, buổi tiệc và sự kiện công ty tại Berlin.' }
  },
  'photo-film': {
    de: { title: 'Fotografie & Video in Berlin | JL Solutions', description: 'Fotografie und Video für Gastronomie, Hotels und Events in Berlin.' },
    en: { title: 'Photography and video in Berlin | JL Solutions', description: 'Photography and video for restaurants, hotels and events in Berlin.' },
    vi: { title: 'Nhiếp ảnh và video tại Berlin | JL Solutions', description: 'Nhiếp ảnh và video cho nhà hàng, khách sạn và sự kiện tại Berlin.' }
  },
  'smart-qr': {
    de: { title: 'Smart QR für Restaurants | JL Solutions', description: 'Smart QR bringt Speisekarte und Gästeinformationen mit einem Scan direkt auf den Tisch.' },
    en: { title: 'Smart QR for restaurants | JL Solutions', description: 'Smart QR puts the menu and guest information on the table with a single scan.' },
    vi: { title: 'Smart QR cho nhà hàng | JL Solutions', description: 'Smart QR đưa thực đơn và thông tin khách lên bàn chỉ với một lần quét.' }
  },
  'growth-ai': {
    de: { title: 'Growth AI für Restaurants | JL Solutions', description: 'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort.' },
    en: { title: 'Growth AI for restaurants | JL Solutions', description: 'Growth AI brings messages, calendar and results together in one place.' },
    vi: { title: 'Growth AI cho nhà hàng | JL Solutions', description: 'Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi.' }
  },
  digital: {
    de: { title: 'Smart QR & Growth AI | JL Solutions', description: 'Smart QR, digitale Speisekarten und Growth AI für Ihr Marketing.' },
    en: { title: 'Smart QR and Growth AI | JL Solutions', description: 'Smart QR, digital menus and Growth AI for your marketing.' },
    vi: { title: 'Smart QR và Growth AI | JL Solutions', description: 'Smart QR, thực đơn số và Growth AI cho marketing của bạn.' }
  }
};

function applyMeta(html, meta) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${meta.description}" />`);
}

function localizeHome(html, lang) {
  return applyMeta(html.replace('lang="de"', `lang="${lang}"`), localizedMeta[lang]);
}

function serviceHtml(html, route, lang) {
  return applyMeta(html, serviceMeta[route][lang]);
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);
}

async function assertMissing(path) {
  try {
    await access(path);
  } catch {
    return;
  }
  throw new Error(`${path} should not be published.`);
}

run('npm', ['ci'], 'web');
run('npm', ['run', 'build'], 'web');

const routes = ['impressum', 'datenschutz', 'nutzungsbedingungen'];
for (const route of routes) {
  await mkdir(join('dist', route), { recursive: true });
  await cp('dist/index.html', `dist/${route}.html`);
  await cp('dist/index.html', join('dist', route, 'index.html'));
}

const localizedHomes = [
  ['en', 'en'],
  ['vi', 'vi']
];
for (const [folder, lang] of localizedHomes) {
  await mkdir(join('dist', folder), { recursive: true });
  const localized = localizeHome(await readFile('dist/index.html', 'utf8'), lang);
  await writeFile(join('dist', folder, 'index.html'), localized);
  await writeFile(`dist/${folder}.html`, localized);
}

const productRoutes = ['smart-qr', 'growth-ai', 'digital', 'photo-film', 'events', 'gravur'];
const localizedRoutes = ['impressum', 'datenschutz', 'nutzungsbedingungen', ...productRoutes];
const homeHtml = await readFile('dist/index.html', 'utf8');
for (const route of productRoutes) {
  await mkdir(join('dist', route), { recursive: true });
  const html = serviceHtml(homeHtml, route, 'de');
  await writeFile(`dist/${route}.html`, html);
  await writeFile(join('dist', route, 'index.html'), html);
}
for (const [folder, lang] of localizedHomes) {
  const localized = localizeHome(homeHtml, lang);
  for (const route of localizedRoutes) {
    await mkdir(join('dist', folder, route), { recursive: true });
    const html = productRoutes.includes(route) ? serviceHtml(localized, route, lang) : localized;
    await writeFile(join('dist', folder, `${route}.html`), html);
    await writeFile(join('dist', folder, route, 'index.html'), html);
  }
}

await access('dist/index.html');
await access('dist/chat.js');
await access('dist/assets/laser-sushi-house-slate.webp');
await access('dist/assets/laser-family-reindeer-wide.webp');
await assertMissing('dist/assets/jl-hero-products.webp');
await assertMissing('dist/assets/jl-workshop-engraving.webp');
await assertMissing('dist/assets/material-wood.webp');
await access('dist/assets/photo-vue-bistro-dark-hero.webp');
await access('dist/assets/photo-phodo-dark-hero.webp');
await access('dist/assets/laser-sushi-house-slate.webp');
await access('dist/assets/laser-family-reindeer-wide.webp');
await access('dist/assets/event-wedding-couple.webp');
await access('dist/assets/growth-ai-dashboard.webp');
await access('dist/assets/smartqr-guest-mobile-hero.webp');
await access('dist/assets/more-card-laser.webp');
await access('dist/assets/more-card-events.webp');
await access('dist/assets/more-card-smartqr.webp');
await access('dist/assets/more-card-growth.webp');
await access('dist/assets/smartqr-guest-desktop.webp');
await access('dist/assets/smartqr-admin-qr.webp');
await access('dist/assets/smartqr-guest-mobile-hero.avif');
await access('dist/assets/growth-ai-dashboard.avif');
await access('dist/assets/smartqr-admin-qr.avif');
await access('dist/assets/smartqr-guest-desktop.avif');
await assertMissing('dist/assets/jl-smart-qr-showcase.webp');
await access('dist/assets/laser-engrave-wrenches.mp4');
await access('dist/assets/laser-engrave-reindeer.mp4');
await access('dist/assets/jl-icon.png');
await access('dist/assets/jl-logo-transparent.png');
await access('dist/assets/photo-phodo-dark-hero.webp');

const index = await readFile('dist/index.html', 'utf8');
if (!index.includes('src="/chat.js"')) throw new Error('dist/index.html bindet chat.js nicht ein.');
if (!index.includes('lang="de"')) throw new Error('dist/index.html ist nicht auf Deutsch.');
if (!index.includes('application/ld+json')) throw new Error('dist/index.html enthält kein JSON-LD.');
if (!index.includes('"telephone": "+49 152 33953121"')) throw new Error('JSON-LD enthält nicht die einheitliche Telefonnummer.');
if (index.includes('priceRange') || index.includes('"offers"')) throw new Error('JSON-LD darf keine Preise enthalten.');

const scripts = (await readdir('dist/assets')).filter(name => name.endsWith('.js'));
let bundle = '';
for (const file of scripts) bundle += await readFile(join('dist/assets', file), 'utf8');
for (const needle of [
  'Fotografie & Video',
  'Photography & video',
  'Nhiếp ảnh & video',
  'Portfolio ansehen',
  'Shooting anfragen',
  'Kosten und Ablauf klären wir im Angebot.',
  'Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort.',
  'Kleinunternehmer gemäß § 19 UStG',
  'jonyngo@jlsolutions.info',
  'jl:enquiry',
  'Jony Ngo',
  'Ihre Idee. Präzise gefertigt.',
  'Speisekarte und Gästeinformationen per Scan.',
  'Nachrichten, Kalender und Ergebnisse an einem Ort.'
]) {
  if (!bundle.includes(needle)) throw new Error(`Der Build enthält nicht: ${needle}`);
}
if (bundle.includes('€')) throw new Error('Der Build enthält ein Eurozeichen.');
if (bundle.includes('Noch keine Leistung gewählt.')) throw new Error('Der Preisrechner ist noch im Build.');

run(process.execPath, ['--check', 'dist/chat.js']);
console.log('React-Build nach dist/ geschrieben. Rechtsseiten sind als eigene HTML-Dateien erreichbar.');
