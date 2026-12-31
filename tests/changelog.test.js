import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const halaman = readFileSync(new URL('../changelog/index.html', import.meta.url), 'utf8').replaceAll('\r\n', '\n');

test('changelog: tiap entri punya teks id dan en, tanpa tanggal', () => {
  const entri = [...halaman.matchAll(/<li[^>]*><h3>([^<]+)<\/h3>(.*?)<\/li>/g)];
  assert.ok(entri.length > 1);
  for (const [, versi, isi] of entri) assert.match(isi, /<p lang="id">.+<\/p><p lang="en">.+<\/p>/, versi);
  assert.doesNotMatch(halaman, /\d{4}-\d{2}-\d{2}|\d{1,2} (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)/);
  assert.doesNotMatch(halaman, /<script>|<style| style=| on\w+="/); // CSP: tanpa skrip atau gaya di dalam halaman
});

test('changelog: versinya berurutan tanpa celah di tiap minor', () => {
  for (const [, minor, isi] of halaman.matchAll(/<details class="versi" id="v([\d.]+)"[^>]*>(.*?)<\/details>/gs)) {
    let sebelum = null;
    for (const [, versi] of isi.matchAll(/<h3>([^<]+)<\/h3>/g)) {
      const [awal, akhir = awal] = versi.split('–'), patch = (v) => Number(v.split('.')[2]);
      assert.ok(awal.startsWith(`${minor}.`) && akhir.startsWith(`${minor}.`) && patch(awal) <= patch(akhir), versi);
      if (sebelum !== null) assert.equal(patch(akhir), sebelum - 1, versi);
      sebelum = patch(awal);
    }
  }
});

test('changelog: versi sekarang sudah punya entri', () => {
  const versi = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
  const [, terbaru] = halaman.match(/<h3>(?:[\d.]+–)?([\d.]+)<\/h3>/);
  assert.equal(terbaru, versi, 'tambah entri ID + EN di changelog/index.html');
});
