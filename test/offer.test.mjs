import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('quote builder uses existing wording and invents no euro prices', async () => {
  for (const [file, heading] of [
    ['index.html', 'Welches Angebot'],
    ['en/index.html', 'Which offer'],
    ['vi/index.html', 'Giải pháp nào']
  ]) {
    const html = await read(file);
    assert.ok(html.includes('class="offer-calc"'), file);
    assert.ok(html.includes(heading), file);
    assert.ok(html.includes('src="/offer.js"'), file);
    const block = html.slice(html.indexOf('class="offer-calc"'), html.indexOf('id="kontakt"'));
    assert.equal(block.includes('€'), false, file);
  }
});

test('photo and film pages have a swipeable gallery of existing photographs', async () => {
  for (const file of ['photo-film.html', 'en/photo-film.html', 'vi/photo-film.html']) {
    const html = await read(file);
    assert.ok(html.includes('class="film-track"'), file);
    assert.ok(html.includes('/assets/jl-workshop-engraving.webp'), file);
    assert.ok(html.includes('/assets/jl-hero-products.webp'), file);
    assert.ok(html.includes('src="/offer.js"'), file);
  }
});
