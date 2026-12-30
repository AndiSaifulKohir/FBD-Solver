// Copies the static site into dist/fbd-solver/ so Cloudflare serves it at asaiko.work/fbd-solver/.
// Run automatically by `wrangler deploy` (see wrangler.jsonc > build.command).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = join('dist', 'fbd-solver');
const files = ['index.html', 'favicon.svg', 'apple-touch-icon.png', 'css', 'js', 'examples', 'changelog'];

rmSync('dist', { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of files) cpSync(f, join(out, f), { recursive: true });
// The footer shows the version of this repo (package.json).
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const page = join(out, 'index.html'), slot = '<span id="versi"></span>', html = readFileSync(page, 'utf8');
if (!version || !html.includes(slot)) throw new Error('Version or its place in the footer was not found');
writeFileSync(page, html.replace(slot, `<span id="versi">v${version}</span>`));
console.log(`Built ${files.length} entries into ${out}, v${version}`);
