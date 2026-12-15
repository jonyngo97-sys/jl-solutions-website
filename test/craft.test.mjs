import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const pages = ['', 'en/', 'vi/'].flatMap(prefix =>
  ['index.html', 'gravur.html', 'events.html', 'photo-film.html', 'digital.html', 'smart-qr.html', 'growth-ai.html'].map(file => prefix + file)
).concat(['impressum.html', 'datenschutz.html', 'nutzungsbedingungen.html']);

test('craft layer is linked on every page and respects reduced motion', async () => {
  assert.ok(pages.length >= 24);
  for (const page of pages) {
    const html = await read(page);
    assert.ok(html.includes('href="/craft.css"'), page);
    assert.ok(html.includes('src="/craft.js"'), page);
    assert.ok(html.includes('Cormorant+Garamond:ital'), page);
  }
  const js = await read('craft.js');
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /IntersectionObserver/);
  const css = await read('craft.css');
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*\.craft-rv \{/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*\.craft-rv \{ opacity: 1 !important/);
});

test('brand photographs replace generic material and product shots', async () => {
  for (const prefix of ['', 'en/', 'vi/']) {
    const home = await read(prefix + 'index.html');
    assert.ok(home.includes('src="/assets/stock-berlin.jpg"'));
    assert.ok(home.includes('src="/assets/jl-hero-products.webp"'));
    assert.ok(home.includes('src="/assets/material-wood.webp"'));
    const gravur = await read(prefix + 'gravur.html');
    assert.ok(gravur.includes('src="/assets/jl-workshop-engraving.webp"'));
    assert.ok(gravur.includes('src="/assets/material-slate.webp"'));
    const qr = await read(prefix + 'smart-qr.html');
    assert.ok(qr.includes('src="/assets/jl-smart-qr-showcase.webp"'));
  }
});
