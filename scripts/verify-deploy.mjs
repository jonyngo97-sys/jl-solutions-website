import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const hash = value => createHash('sha256').update(value).digest('hex');
const release = (process.env.GITHUB_SHA || 'latest').slice(0, 12);
const origin = 'https://jlsolutions.info';

const index = await readFile('dist/index.html', 'utf8');
const chat = await readFile('dist/chat.js', 'utf8');
const chatHash = hash(chat);
const scriptName = (await readdir('dist/assets')).find(name => name.endsWith('.js'));
const script = await readFile(join('dist/assets', scriptName), 'utf8');
const scriptHash = hash(script);

async function load(path) {
  return fetch(`${origin}/${path}?release=${release}`, {
    headers: { 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(15000)
  });
}

async function verify() {
  const home = await load('');
  if (!home.ok) return false;
  const html = await home.text();
  if (!html.includes('src="/chat.js"') || !html.includes('JL Solutions')) return false;
  const liveChat = await load('chat.js');
  if (!liveChat.ok || hash(await liveChat.text()) !== chatHash) return false;
  const liveScript = await load(`assets/${scriptName}`);
  if (!liveScript.ok || hash(await liveScript.text()) !== scriptHash) return false;
  for (const route of ['impressum.html', 'datenschutz.html', 'nutzungsbedingungen.html']) {
    const page = await load(route);
    if (!page.ok) return false;
    const body = await page.text();
    if (!body.includes('src="/chat.js"')) return false;
  }
  const retired = await load('assets/jl-smart-qr-showcase.webp');
  if (retired.ok) return false;
  for (const retiredImage of ['jl-workshop-engraving.webp', 'jl-hero-products.webp', 'material-wood.webp', 'stock-berlin.jpg']) {
    const retiredAsset = await load(`assets/${retiredImage}`);
    if (retiredAsset.ok) return false;
  }
  for (const image of ['laser-sushi-house-slate.webp', 'laser-family-reindeer-wide.webp', 'growth-ai-dashboard.webp', 'smartqr-guest-mobile-hero.webp', 'smartqr-admin-qr.webp', 'jl-icon.png']) {
    const asset = await load(`assets/${image}`);
    if (!asset.ok) return false;
    const bytes = new Uint8Array(await asset.arrayBuffer());
    if (bytes.length < 500) return false;
  }
  return script.includes('Kleinunternehmer gemäß § 19 UStG') && !script.includes('Noch keine Leistung gewählt.') && index.includes('lang="de"');
}

for (let attempt = 1; attempt <= 18; attempt++) {
  try {
    if (await verify()) {
      console.log('Verifiziert: Startseite, Rechtsseiten, Chat und Bilder auf jlsolutions.info sind aktuell.');
      process.exit(0);
    }
  } catch {
    console.log('Die Veröffentlichung ist noch nicht vollständig erreichbar.');
  }
  console.log(`Live-Prüfung ${attempt}/18: Die erwartete Website-Version ist noch nicht bestätigt.`);
  if (attempt < 18) await new Promise(resolve => setTimeout(resolve, 10000));
}
console.error('::error::Die Veröffentlichung der Website konnte nicht bestätigt werden. Prüfe den Cloudflare-Produktionsbuild und seine Repository-Zuordnung.');
process.exit(1);
