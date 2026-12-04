// Zero-dependency static build for the Slipstream 11727 site.
//   node build.mjs            → writes ./dist
//   node build.mjs --serve    → builds, serves http://localhost:4321 and rebuilds on change
import { copyFile, mkdir, readdir, rm, writeFile, readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const dist = join(root, 'dist');

// Copy public/ into dist/, skipping files that are already up to date. Re-copying every photo on
// each save gave OneDrive (which syncs this folder) chances to lock a file mid-build and stall it.
async function syncDir(from, to) {
  await mkdir(to, { recursive: true });
  for (const e of await readdir(from, { withFileTypes: true })) {
    const s = join(from, e.name), d = join(to, e.name);
    if (e.isDirectory()) { await syncDir(s, d); continue; }
    const [a, b] = await Promise.all([stat(s), stat(d).catch(() => null)]);
    if (!b || b.size !== a.size || b.mtimeMs < a.mtimeMs) await copyFile(s, d);
  }
}

async function build() {
  const { page } = await import(pathToFileURL(join(root, 'src/layout.mjs')));
  // Overwrite dist/ in place rather than deleting it first: OneDrive (or an open preview) can hold
  // files there, and a failed delete used to leave the site half-built. Pages and assets are
  // rewritten every build; a page whose source was deleted is removed below.
  await syncDir(join(root, 'public'), dist);
  const files = (await readdir(join(root, 'src/pages'))).filter((f) => f.endsWith('.mjs'));
  for (const f of files) {
    const mod = await import(pathToFileURL(join(root, 'src/pages', f)));
    const slug = f.replace(/\.mjs$/, '');
    await writeFile(join(dist, `${slug}.html`), page({ slug, ...mod.default }));
  }
  const pages = new Set(files.map((f) => f.replace(/\.mjs$/, '.html')));
  for (const f of await readdir(dist)) {
    if (f.endsWith('.html') && !pages.has(f)) await rm(join(dist, f), { force: true }).catch(() => {});
  }
  await writeFile(join(dist, '.nojekyll'), '');
  console.log(`built ${files.length} pages → dist/`);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json',
};

function serve(port = 4321) {
  createServer(async (req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (p.endsWith('/')) p += 'index.html';
    let file = join(dist, p);
    if (!file.startsWith(dist)) return res.writeHead(403).end();
    try {
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404, { 'content-type': types['.html'] });
      res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
    }
  }).listen(port, () => console.log(`http://localhost:${port}`));
}

if (process.argv.includes('--serve')) {
  await build();
  serve();
  let t, running = false, again = false;
  // Rebuild in a child process so edited modules are re-imported fresh. One build at a time:
  // two overlapping builds both wipe dist/ and leave it half-empty.
  const run = () => {
    if (running) { again = true; return; }
    running = true;
    spawn(process.execPath, [fileURLToPath(import.meta.url)], { stdio: 'inherit' }).on('exit', () => {
      running = false;
      if (again) { again = false; run(); }
    });
  };
  const rebuild = () => { clearTimeout(t); t = setTimeout(run, 120); };
  for (const dir of ['src', 'public']) watch(join(root, dir), { recursive: true }, rebuild);
} else {
  await build();
}
