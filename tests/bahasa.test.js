import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { KAMUS, t, isi } from '../js/teks.js';
import { solve } from '../js/solver.js';
import { solveTruss } from '../js/truss.js';
import { normalizeProblem } from '../js/model.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => readFileSync(path.join(ROOT, f), 'utf8');

const dekode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function lengkap(k, asal) {
  assert.ok(KAMUS[k], `${asal}: key "${k}" is missing from js/teks.js`);
  assert.ok(KAMUS[k].id && KAMUS[k].en, `${asal}: key "${k}" needs id and en`);
}

test('index.html: every data-i18n key exists and its text equals KAMUS.id', () => {
  const html = baca('index.html');
  let n = 0;
  for (const [, , k, inner] of html.matchAll(/<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi)) {
    n++;
    lengkap(k, 'index.html');
    assert.ok(!inner.includes('<'), `"${k}" must contain text only`);
    assert.equal(dekode(inner), KAMUS[k].id, `text of "${k}"`);
  }
  for (const [, attrs, spec] of html.matchAll(/<[a-z0-9]+\b([^>]*\sdata-i18n-attr="([^"]+)"[^>]*)>/gi)) {
    for (const [name, k] of spec.split(';').map((p) => p.split(':').map((x) => x.trim())).filter((p) => p[0] && p[1])) {
      n++;
      lengkap(k, 'index.html');
      const m = new RegExp(`\\s${name}="([^"]*)"`).exec(attrs);
      assert.ok(m, `attribute ${name} for "${k}" is missing`);
      assert.equal(dekode(m[1]), KAMUS[k].id, `${name} of "${k}"`);
    }
  }
  assert.ok(n > 40, `only ${n} translated items`);
  assert.match(html, /<html lang="id">/);
});

test('index.html loads bahasa.js in the head', () => {
  const head = baca('index.html').split('</head>')[0];
  assert.ok(head.includes('<script src="/assets/js/bahasa.js"></script>'));
});

test('every key literal used in js/ exists in KAMUS', () => {
  const prefixes = new Set(Object.keys(KAMUS).map((k) => k.split('.')[0]));
  const used = new Set();
  for (const f of readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js') && f !== 'teks.js')) {
    for (const m of baca(`js/${f}`).matchAll(/['`]([a-z]+)\.([a-zA-Z.]+)['`]/g)) {
      if (prefixes.has(m[1])) used.add(`${m[1]}.${m[2]}`);
    }
  }
  assert.ok(used.size > 50, `only ${used.size} keys found`);
  for (const k of used) lengkap(k, 'js/');
});

test('Indonesian placeholders are a subset of the English ones', () => {
  const ph = (s) => new Set([...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
  for (const [k, v] of Object.entries(KAMUS)) {
    const en = ph(v.en);
    for (const p of ph(v.id)) assert.ok(en.has(p), `${k}: {${p}} is not in en`);
  }
});

test('isi fills placeholders and leaves unknown ones', () => {
  assert.equal(isi('{a} + {b}', { a: 1 }), '1 + {b}');
});

test('messages follow the active language', () => {
  const beam = normalizeProblem({
    members: [{ x1: 0, y1: 0, x2: 6, y2: 0 }],
    supports: [{ type: 'pin', x: 0, y: 0 }, { type: 'roller', x: 6, y: 0, angle: 90 }],
    forces: [{ x: 2, y: 0, magnitude: 12, angle: -90 }],
  });
  globalThis.FBD_BAHASA = 'id';
  assert.equal(solve(beam).message, 'Statis tertentu: 3 besaran tak diketahui, 3 persamaan. Benda dalam keseimbangan.');
  assert.equal(t('hasil.reaksi'), 'Reaksi');
  globalThis.FBD_BAHASA = 'en';
  assert.equal(solve(beam).message, 'Statically determinate: 3 unknowns, 3 equations. The body is in equilibrium.');
  globalThis.FBD_BAHASA = 'id';
  const bad = normalizeProblem({ mode: 'truss', members: [{ x1: 0, y1: 0, x2: 4, y2: 0 }], hinges: [{ x: 2, y: 0 }], supports: [{ type: 'fixed', x: 0, y: 0 }] });
  assert.match(solveTruss(bad).message, /Hapus engsel, tumpuan jepit, atau beralih ke Portal\./);
  assert.throws(() => normalizeProblem({ mode: 'x' }), /mode harus salah satu dari: frame, truss\./);
});

test('window.Bahasa language wins over FBD_BAHASA', () => {
  globalThis.FBD_BAHASA = 'id';
  globalThis.Bahasa = { aktif: () => 'en' };
  try {
    assert.equal(t('hasil.reaksi'), 'Reactions');
  } finally {
    delete globalThis.Bahasa;
  }
});

test('examples stay valid problems', () => {
  for (const f of readdirSync(path.join(ROOT, 'examples'))) normalizeProblem(JSON.parse(baca(`examples/${f}`)));
});
