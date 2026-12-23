// Copies the static site into dist/fbd-solver/ so Cloudflare serves it at asaiko.work/fbd-solver/.
// Run automatically by `wrangler deploy` (see wrangler.jsonc > build.command).
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = join('dist', 'fbd-solver');
const files = ['index.html', 'favicon.svg', 'apple-touch-icon.png', 'css', 'js', 'examples'];

rmSync('dist', { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of files) cpSync(f, join(out, f), { recursive: true });
console.log(`Built ${files.length} entries into ${out}`);
