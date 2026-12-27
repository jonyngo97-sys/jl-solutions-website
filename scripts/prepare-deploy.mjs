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

function localizeHome(html, lang) {
  const meta = localizedMeta[lang];
  return html
    .replace('lang="de"', `lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${meta.description}" />`);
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
for (const route of productRoutes) {
  await mkdir(join('dist', route), { recursive: true });
  await cp('dist/index.html', `dist/${route}.html`);
  await cp('dist/index.html', join('dist', route, 'index.html'));
}
for (const [folder, lang] of localizedHomes) {
  const localized = localizeHome(await readFile('dist/index.html', 'utf8'), lang);
  for (const route of localizedRoutes) {
    await mkdir(join('dist', folder, route), { recursive: true });
    await writeFile(join('dist', folder, `${route}.html`), localized);
    await writeFile(join('dist', folder, route, 'index.html'), localized);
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

const index = await readFile('dist/index.html', 'utf8');
if (!index.includes('src="/chat.js"')) throw new Error('dist/index.html bindet chat.js nicht ein.');
if (!index.includes('lang="de"')) throw new Error('dist/index.html ist nicht auf Deutsch.');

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
  'Jony Ngo'
]) {
  if (!bundle.includes(needle)) throw new Error(`Der Build enthält nicht: ${needle}`);
}
if (bundle.includes('€')) throw new Error('Der Build enthält ein Eurozeichen.');
if (bundle.includes('Noch keine Leistung gewählt.')) throw new Error('Der Preisrechner ist noch im Build.');

run(process.execPath, ['--check', 'dist/chat.js']);
console.log('React-Build nach dist/ geschrieben. Rechtsseiten sind als eigene HTML-Dateien erreichbar.');
