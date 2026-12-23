// Every icon index.html uses must exist and be copied by the build, otherwise it is a 404 on the site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);

test('icons in index.html exist and are part of the build', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const build = readFileSync(new URL('scripts/build-cloudflare.mjs', root), 'utf8');
  const icons = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(icons.length, 2);
  for (const f of icons) {
    assert.ok(existsSync(new URL(f, root)), f);
    assert.ok(build.includes(`'${f}'`), `${f} is missing from build-cloudflare.mjs`);
  }
});
