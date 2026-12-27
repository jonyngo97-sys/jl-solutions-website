import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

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
  assert.match(combined, /0178 4806907/);
  assert.equal(combined.includes('€'), false);
  for (const image of [
    'jl-workshop-engraving.webp',
    'jl-smart-qr-showcase.webp',
    'laser-sushi-house-slate.webp',
    'laser-linh-ornament.webp',
    'laser-family-reindeer.webp',
    'laser-family-reindeer-wide.webp',
    'laser-engrave-wrenches.mp4',
    'laser-engrave-reindeer.mp4',
    'photo-vue-bistro-dark-hero.webp',
    'photo-phodo-dark-hero.webp',
    'photo-lac-atelier-drinks.webp',
    'event-wedding-couple.webp',
    'growth-ai-dashboard.webp'
  ]) {
    assert.match(combined, new RegExp(image));
  }
  const laserCard = site.split("key: 'gravur'")[1].split("key: 'events'")[0];
  assert.match(laserCard, /laser-family-reindeer-wide\.webp/);
  assert.equal(laserCard.includes('laser-sushi-house-slate'), false);
  assert.equal(laserCard.includes('jl-hero-products'), false);
  assert.equal(laserCard.includes('jl-workshop-engraving'), false);
  const eventsCard = site.split("key: 'events'")[1].split("key: 'photo-film'")[0];
  assert.match(eventsCard, /event-wedding-couple\.webp/);
  assert.equal(eventsCard.includes('stock-events'), false);
  const photoFilmCard = site.split("key: 'photo-film'")[1].split("key: 'digital'")[0];
  assert.match(photoFilmCard, /photo-vue-bistro-dark-hero\.webp/);
  assert.equal(photoFilmCard.includes('jl-workshop-engraving'), false);
  assert.equal(photoFilmCard.includes('laser-'), false);
  assert.match(home, /id="laser-cut"/);
  assert.match(home, /laserPhotos/);
  assert.match(home, /laserVideos/);
  assert.match(home, /id="photo-film"/);
  assert.match(home, /photoFilmGallery/);
  assert.match(home, /id="digital"/);
  assert.match(home, /growth-ai-dashboard\.webp/);
  const photoFilmSection = home.split('id="photo-film"')[1].split('id="digital"')[0];
  assert.equal(photoFilmSection.includes('laser-'), false);
  assert.equal(photoFilmSection.includes('jl-workshop-engraving'), false);
  assert.equal(photoFilmCard.includes('Menschen, Marken und Veranstaltungen'), false);
  assert.match(photoFilmCard, /Restaurants und Cafés/);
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
  assert.match(home, /width=\{1905\}/);
});

test('homepage is assembled from the free React Bits components', async () => {
  const home = await read('web/src/pages/Home.tsx');
  for (const component of [
    'Aurora',
    'SplitText',
    'ShinyText',
    'BlurText',
    'ScrollVelocity',
    'SpotlightCard',
    'CircularGallery',
    'Stepper',
    'ClickSpark',
    'Magnet'
  ]) {
    assert.match(home, new RegExp(`components/${component}`));
  }
});
