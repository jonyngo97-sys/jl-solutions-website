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
    'jl-hero-products.webp',
    'jl-smart-qr-showcase.webp',
    'material-slate.webp'
  ]) {
    assert.match(combined, new RegExp(image));
  }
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
