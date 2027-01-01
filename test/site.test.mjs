import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('the React site keeps the real offer, contact and legal facts', async () => {
  const home = await read('web/src/pages/Home.tsx');
  const site = await read('web/src/content/site.ts');
  const legal = await read('web/src/content/legal.json');
  const html = await read('web/index.html');
  const combined = home + site + legal;
  assert.match(html, /lang="de"/);
  assert.match(html, /src="\/chat\.js"/);
  assert.match(combined, /jonyngo@jlsolutions\.info/);
  assert.match(combined, /\+49 152 33953121/);
  assert.match(combined, /Kosten und Ablauf klären wir im Angebot\./);
  assert.match(combined, /Kleinunternehmer gemäß § 19 UStG/);
  assert.match(home, /\{quoteNote\}/);
  assert.match(home, /\{vatNote\}/);
  assert.equal(home.includes('id="angebot"'), false);
  assert.equal(home.includes('#angebot'), false);
  const calculator = await read('web/src/components/QuoteCalculator.tsx');
  assert.match(combined, /im Angebot/);
  assert.match(calculator, /\{quoted\}/);
  assert.equal(calculator.includes('€'), false);
  assert.equal(home.includes('QuoteCalculator'), false);
  assert.match(combined, /Herzbergstraße 128/);
  assert.match(combined, /Halle 1, Raum 113/);
  assert.match(combined, /10365 Berlin/);
  assert.equal(combined.includes('0178 4806907'), false);
  assert.equal(legal.includes('0178 4806907'), false);
  assert.equal(combined.includes('€'), false);
  for (const image of [
    'laser-family-reindeer-wide.webp',
    'more-card-smartqr.webp',
    'laser-sushi-house-slate.webp',
    'laser-linh-ornament.webp',
    'laser-family-reindeer.webp',
    'laser-family-reindeer-wide.webp',
    'laser-engrave-wrenches.mp4',
    'laser-engrave-reindeer.mp4',
    'photo-phodo-dark-hero.webp',
    'photo-phodo-dark-hero.webp',
    'photo-lac-atelier-drinks.webp',
    'event-wedding-couple.webp',
    'more-card-growth.webp',
    'more-card-smartqr.webp',
    'smartqr-guest-desktop.webp'
  ]) {
    assert.match(combined, new RegExp(image));
  }
  await access(new URL('../web/public/assets/smartqr-admin-qr.webp', import.meta.url));
  await access(new URL('../web/public/assets/smartqr-guest-mobile-story.webp', import.meta.url));
  const laserCard = site.split("key: 'gravur'")[1].split("key: 'events'")[0];
  assert.match(laserCard, /laser-family-reindeer-wide\.webp/);
  assert.equal(laserCard.includes('laser-sushi-house-slate'), false);
  assert.equal(laserCard.includes('jl-hero-products'), false);
  assert.equal(laserCard.includes('jl-workshop-engraving'), false);
  const eventsCard = site.split("key: 'events'")[1].split("key: 'photo-film'")[0];
  assert.match(eventsCard, /event-wedding-couple\.webp/);
  assert.equal(eventsCard.includes('stock-events'), false);
  const photoFilmCard = site.split("key: 'photo-film'")[1].split("key: 'digital'")[0];
  assert.match(photoFilmCard, /photo-phodo-dark-hero\.webp/);
  assert.equal(photoFilmCard.includes('jl-workshop-engraving'), false);
  assert.equal(photoFilmCard.includes('laser-'), false);
  assert.match(home, /id="laser-cut"/);
  assert.match(home, /id="weitere"/);
  assert.match(home, /id="photo-film"/);
  assert.match(home, /photoFilmGallery/);
  assert.equal(home.includes('jl-hero-products'), false);
  assert.equal(home.includes('jl-workshop-engraving'), false);
  assert.match(home, /photo-phodo-dark-hero\.webp/);
  assert.equal(home.includes('photo-lac-atelier-cafe-hero'), false);
  assert.equal(home.includes('photo-vue-bistro-dark-hero'), false);
  assert.match(home, /more-card-events\.webp/);
  assert.match(await read('web/src/content/copy.ts'), /event-wedding-couple\.webp/);
  assert.match(home, /hero-photo/);
  assert.equal(home.includes('€'), false);
  await assert.rejects(() => access(new URL('../web/public/assets/jl-hero-products.webp', import.meta.url)));
  await assert.rejects(() => access(new URL('../web/public/assets/jl-workshop-engraving.webp', import.meta.url)));
  await assert.rejects(() => access(new URL('../web/public/assets/material-wood.webp', import.meta.url)));
  assert.match(home, /PhotoFilmGallery/);
  assert.match(home, /id="digital"/);
  assert.match(home, /more-card-growth\.webp/);
  const photoFilmSection = home.split('id="photo-film"')[1].split('id="leistungen"')[0];
  assert.equal(photoFilmSection.includes('laser-'), false);
  assert.equal(photoFilmSection.includes('jl-workshop-engraving'), false);
  assert.equal(photoFilmCard.includes('Menschen, Marken und Veranstaltungen'), false);
  assert.match(await read('web/src/content/copy.ts'), /Was wir produzieren/);
  assert.match(await read('web/src/content/copy.ts'), /Portfolio ansehen/);
  assert.match(await read('web/src/content/copy.ts'), /Shooting anfragen/);
  const gallery = await read('web/src/components/PhotoFilmGallery.tsx');
  const css = await read('web/src/index.css');
  const copy = await read('web/src/content/copy.ts');
  assert.match(gallery, /photo-carousel/);
  assert.match(gallery, /loading=\{eager \? 'eager' : 'lazy'\}/);
  assert.match(css, /scroll-snap-type:\s*x mandatory/);
  assert.match(css, /flex:\s*0 0 92%/);
  assert.match(css, /object-fit:\s*contain/);
  assert.match(css, /\.photo-carousel \.photo-frame \{[\s\S]*aspect-ratio:\s*4 \/ 5/);
  assert.match(css, /\.photo-carousel \.photo-frame img \{[\s\S]*object-fit:\s*cover/);
  assert.match(gallery, /photo-masonry/);
  const curated = await read('web/src/content/site.ts');
  const galleryBlock = curated.split('export const photoFilmGallery = [')[1].split('] as const')[0];
  assert.equal((galleryBlock.match(/image:/g) || []).length, 10);
  assert.equal(galleryBlock.includes('photo-phodo-bright-dishes.webp'), false);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(copy, /Mehr anzeigen/);
  assert.match(copy, /Show more/);
  assert.match(copy, /Xem thêm/);
});

test('Digital copy is benefit-driven in German, English and Vietnamese', async () => {
  const copy = await read('web/src/content/copy.ts');
  const home = await read('web/src/pages/Home.tsx');
  assert.equal(home.includes('Die Übersicht für Restaurant Muster'), false);
  assert.equal(home.includes('Daneben der Smart-QR-Aufsteller'), false);
  assert.match(copy, /Growth AI bündelt Nachrichten, Kalender und Ergebnisse an einem Ort/);
  assert.match(copy, /Growth AI brings messages, calendar and results together in one place/);
  assert.match(copy, /Growth AI gom tin nhắn, lịch và kết quả marketing tại một nơi/);
  assert.match(copy, /Kosten und Ablauf klären wir im Angebot\./);
  assert.match(home, /more-card-smartqr\.webp/);
  assert.match(home, /more-card-growth\.webp/);
  assert.match(home, /more-card-laser\.webp/);
  assert.match(home, /more-card-events\.webp/);
  assert.equal(home.includes('smartqr-guest-mobile-hero.webp'), false);
  assert.equal(home.includes('growth-ai-dashboard.webp'), false);
  assert.equal(home.includes('jl-smart-qr-showcase'), false);
  assert.equal(home.includes('stock-qr'), false);
  assert.equal(home.includes('/JL0001/menu'), false);
  const site = await read('web/src/content/site.ts');
  assert.equal(site.includes('jl-smart-qr-showcase'), false);
  const stock = await read('STOCK-PHOTOS.md');
  assert.match(stock, /smartqr-guest-/);
  assert.match(stock, /studio mockup/);
  for (const page of [
    'smart-qr.html',
    'growth-ai.html',
    'digital.html',
    'en/smart-qr.html',
    'en/growth-ai.html',
    'en/digital.html',
    'vi/smart-qr.html',
    'vi/growth-ai.html',
    'vi/digital.html',
    'index.html',
    'en/index.html',
    'vi/index.html'
  ]) {
    const html = await read(page);
    assert.equal(html.includes('jl-smart-qr-showcase'), false, page);
    assert.equal(html.includes('stock-qr'), false, page);
    assert.equal(html.includes('/JL0001/menu'), false, page);
    assert.equal(html.includes('Mai Garden'), false, page);
  }
  assert.match(await read('smart-qr.html'), /smartqr-guest-mobile-hero\.webp/);
  assert.match(await read('growth-ai.html'), /growth-ai-dashboard\.webp/);
  assert.match(await read('digital.html'), /smartqr-guest-desktop\.webp/);
  await assert.rejects(() => access(new URL('../assets/jl-smart-qr-showcase.webp', import.meta.url)));
  await assert.rejects(() => access(new URL('../web/public/assets/jl-smart-qr-showcase.webp', import.meta.url)));
});

test('homepage section links keep the English and Vietnamese locale', async () => {
  const app = await read('web/src/App.tsx');
  const home = await read('web/src/pages/Home.tsx');
  const locale = await read('web/src/locale.ts');
  assert.match(locale, /locale === 'de' \? '\/' : `\/\$\{locale\}\/`/);
  assert.match(locale, /export function localePath/);
  assert.match(app, /href: link\.href/);
  assert.match(await read('web/src/content/copy.ts'), /\/photo-film\//);
  assert.match(await read('web/src/content/copy.ts'), /\/food-video-berlin\//);
  assert.match(app, /localePath\(code, pathname, hash\)/);
  assert.match(app, /lang-switch-compact/);
  assert.match(app, /accessory=/);
  assert.match(app, /menuExtra=/);
  const css = await read('web/src/index.css');
  assert.match(css, /min-width:\s*40px/);
  assert.match(css, /min-height:\s*40px/);
  assert.equal(app.includes('home ? link.hash'), false);
  assert.match(home, /homePath\(locale, '#photo-film'\)/);
  assert.match(home, /homePath\(locale, '#kontakt'\)/);
  assert.equal(home.includes('href="#leistungen"'), false);
  assert.equal(home.includes('href="#kontakt"'), false);
});

test('lightbox traps focus and can browse a gallery', async () => {
  const lightbox = await read('web/src/components/MediaLightbox.tsx');
  assert.match(lightbox, /closeRef\.current\?\.focus\(\)/);
  assert.match(lightbox, /triggerRef\.current\?\.focus\(\)/);
  assert.match(lightbox, /event\.key !== 'Tab'/);
  assert.match(lightbox, /ArrowRight/);
  assert.match(lightbox, /ArrowLeft/);
  assert.match(lightbox, /index \+ 1\} \/ \{items\.length/);
});

test('Ablauf keeps the numbered process cards without a repeated stepper', async () => {
  const home = await read('web/src/pages/Home.tsx');
  const ablauf = home.split('id="ablauf"')[1].split('id="kontakt"')[0];
  assert.match(ablauf, /process-grid/);
  assert.match(ablauf, /processBook/);
  assert.equal(ablauf.includes('Stepper'), false);
  assert.equal(home.includes('components/Stepper'), false);
});

test('service routes render their own pages instead of the photography homepage', async () => {
  const app = await read('web/src/App.tsx');
  const page = await read('web/src/pages/ServicePage.tsx');
  const routes = await read('web/src/content/servicePages.ts');
  assert.match(app, /element=\{<ServicePage \/>\}/);
  assert.equal(app.includes("path={`/${route}`} element={<Home />}"), false);
  for (const route of ['gravur', 'events', 'photo-film', 'smart-qr', 'growth-ai', 'digital']) {
    assert.match(routes, new RegExp(`'${route}'`));
  }
  assert.match(page, /Ihre Idee|page\.title/);
  assert.match(page, /laser-sushi-house-slate\.webp|laserPhotos/);
  assert.match(page, /event-wedding-couple\.webp/);
  assert.match(page, /smartqr-guest-mobile-hero\.webp/);
  assert.match(page, /growth-ai-dashboard\.webp/);
  await access(new URL('../web/public/assets/smartqr-guest-mobile-hero.webp', import.meta.url));
  await access(new URL('../web/public/assets/growth-ai-dashboard.webp', import.meta.url));
  assert.match(page, /PhotoFilmGallery/);
  assert.match(routes, /Ihre Idee\. Präzise gefertigt\./);
  assert.match(routes, /Your idea, made with precision\./);
  assert.match(routes, /Ý tưởng của bạn, gia công chính xác\./);
  assert.match(routes, /Speisekarte und Gästeinformationen per Scan\./);
  assert.match(routes, /Messages, calendar and results in one place\./);
});

test('local business schema and Google contact links are present without prices', async () => {
  const html = await read('web/index.html');
  const home = await read('web/src/pages/Home.tsx');
  const copy = await read('web/src/content/copy.ts');
  const map = await read('web/src/components/GoogleMapEmbed.tsx');
  const footer = await read('web/src/App.tsx');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'JSON-LD script is missing');
  const data = JSON.parse(match[1]);
  assert.equal(data['@type'], 'LocalBusiness');
  assert.deepEqual(data.additionalType, [
    'https://schema.org/ProfessionalService',
    'https://schema.org/Photographer'
  ]);
  assert.equal(data.name, 'JL Solutions');
  assert.equal(data.url, 'https://jlsolutions.info');
  assert.equal(data.telephone, '+49 152 33953121');
  assert.equal(data.email, 'jonyngo@jlsolutions.info');
  assert.equal(data.foundingDate, '2026-12-15');
  assert.equal(data.address.streetAddress, 'Herzbergstraße 128, Halle 1, Raum 113');
  assert.equal(data.address.postalCode, '10365');
  assert.equal(data.address.addressLocality, 'Berlin');
  assert.equal(data.address.addressCountry, 'DE');
  assert.equal(data.areaServed.name, 'Berlin');
  assert.deepEqual(data.openingHoursSpecification[0].dayOfWeek, [
    'Monday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ]);
  assert.equal(data.openingHoursSpecification[0].opens, '10:00');
  assert.equal(data.openingHoursSpecification[0].closes, '20:00');
  assert.deepEqual(data.sameAs, [
    'https://www.instagram.com/jl_solutions.de/',
    'https://share.google/4CabWwFON6zTH44FG'
  ]);
  assert.equal('priceRange' in data, false);
  assert.equal('offers' in data, false);
  assert.match(html, /jl-logo-transparent\.png/);
  assert.match(html, /photo-phodo-dark-hero\.webp/);
  assert.match(home, /GoogleMapEmbed/);
  assert.match(home, /https:\/\/share\.google\/4CabWwFON6zTH44FG/);
  assert.match(home, /https:\/\/g\.page\/r\/CW0xmfSWgDxQEBM\/review/);
  assert.match(map, /maps\.google\.com\/maps\?q=/);
  assert.match(map, /JL Solutions, Herzbergstraße 128, 10365 Berlin/);
  assert.match(map, /loading="lazy"/);
  assert.match(map, /setLoaded\(true\)/);
  assert.equal(map.includes('maps.googleapis.com'), false);
  assert.match(copy, /Auf Google ansehen/);
  assert.match(copy, /Bewertung schreiben/);
  assert.match(copy, /View on Google/);
  assert.match(copy, /Write a review/);
  assert.match(copy, /Xem trên Google/);
  assert.match(copy, /Viết đánh giá/);
  assert.match(footer, /Herzbergstraße 128/);
  assert.match(footer, /\+49 152 33953121/);
  assert.match(await read('web/src/content/legal.json'), /\+49 152 33953121/);
  await access(new URL('../web/public/assets/jl-logo-transparent.png', import.meta.url));
});

test('event pages carry the club gallery without mixing it into the gastro portfolio', async () => {
  const page = await read('web/src/pages/ServicePage.tsx');
  const site = await read('web/src/content/site.ts');
  const club = await read('web/src/content/eventClub.ts');
  const seo = await read('web/src/seo.ts');
  const home = await read('web/src/pages/Home.tsx');
  const galleryBlock = site.split('export const eventClubGallery = [')[1].split('] as const')[0];
  assert.equal((galleryBlock.match(/image:/g) || []).length, 12);
  assert.match(club, /export const eventClubName = 'CODE9 Club'/);
  assert.match(club, /2024 wurden wir als Freelancer im \$\{eventClubName\} sehr oft/);
  assert.match(page, /eventClubIntro/);
  assert.match(page, /eventClubGallery/);
  assert.match(page, /event-club-reel\.mp4/);
  assert.match(seo, /eventClubName/);
  const gastro = site.split('export const photoFilmGallery = [')[1].split('] as const')[0];
  assert.equal(gastro.includes('event-club-'), false);
  assert.equal(home.includes('event-club-'), false);
  await access(new URL('../web/public/assets/event-club-01.webp', import.meta.url));
  await access(new URL('../web/public/assets/event-club-01.avif', import.meta.url));
  await access(new URL('../web/public/assets/event-club-reel.mp4', import.meta.url));
  await access(new URL('../web/public/assets/event-club-reel-poster.webp', import.meta.url));
});

test('the productions grid has six cards and the Events card links to event photography', async () => {
  const copy = await read('web/src/content/copy.ts');
  const home = await read('web/src/pages/Home.tsx');
  const blocks = [...copy.matchAll(/productions: \[([\s\S]*?)\n  \],/g)].map(match => match[1]);
  assert.equal(blocks.length, 3);
  for (const block of blocks) {
    assert.equal((block.match(/title:/g) || []).length, 6);
    assert.match(block, /event-club-01\.webp/);
    assert.match(block, /href:\s*'\/eventfotografie-berlin\/'/);
  }
  assert.match(copy, /Clubnights, Konzerte und Firmenevents/);
  assert.match(copy, /Club nights, concerts and company events/);
  assert.match(copy, /Đêm club, hòa nhạc và sự kiện công ty/);
  assert.match(home, /pagePath\(locale, item\.href\)/);
  assert.match(home, /lg:grid-cols-3/);
});

test('the homepage marquee uses a CSS transform loop and pauses offscreen', async () => {
  const home = await read('web/src/pages/Home.tsx');
  const marquee = await read('web/src/components/CssMarquee.tsx');
  const css = await read('web/src/index.css');
  assert.equal(home.includes('ScrollVelocity'), false);
  assert.match(home, /CssMarquee/);
  assert.match(marquee, /IntersectionObserver/);
  assert.match(marquee, /is-paused/);
  assert.match(css, /translate3d\(-50%, 0, 0\)/);
  assert.match(css, /will-change:\s*transform/);
  assert.match(css, /animation-play-state:\s*paused/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.equal(css.includes('css-marquee-track') && /\.css-marquee-track[\s\S]*drop-shadow/.test(css), false);
});

test('photo captions no longer name venues, and partners are listed once on the homepage', async () => {
  const site = await read('web/src/content/site.ts');
  const copy = await read('web/src/content/copy.ts');
  const home = await read('web/src/pages/Home.tsx');
  const gallery = site.split('export const photoFilmGallery = [')[1].split('] as const')[0];
  for (const name of ['Phở Dô', 'Warung Beruang', 'WeiDaoJia', 'Lạc Atelier', 'Vue Bistro']) {
    assert.equal(gallery.includes(name), false, name);
    assert.equal(copy.includes(name), false, name);
  }
  assert.equal(site.includes("text: 'Sushi House'"), false);
  assert.equal(site.includes("name: 'Sushi House'"), false);
  assert.match(home, /id="partner"/);
  assert.match(copy, /Partner & Kunden/);
  assert.match(copy, /Partners & Clients/);
  assert.match(copy, /Đối tác & khách hàng/);
  assert.match(site, /partner-pho-do\.webp/);
  assert.match(site, /partner-weidaojia\.webp/);
  assert.match(site, /partner-warung-beruang\.webp/);
  assert.match(site, /partner-lac-atelier\.webp/);
  await access(new URL('../web/public/assets/partner-pho-do.webp', import.meta.url));
  await access(new URL('../web/public/assets/partner-weidaojia.webp', import.meta.url));
  await access(new URL('../web/public/assets/partner-warung-beruang.webp', import.meta.url));
  await access(new URL('../web/public/assets/partner-lac-atelier.webp', import.meta.url));
});

test('homepage is assembled from the free React Bits components', async () => {
  const home = await read('web/src/pages/Home.tsx');
  for (const component of [
    'Aurora',
    'SplitText',
    'ShinyText',
    'BlurText',
    'CssMarquee',
    'SpotlightCard',
    'ClickSpark',
    'Magnet'
  ]) {
    assert.match(home, new RegExp(`components/${component}`));
  }
});
