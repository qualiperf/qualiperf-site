import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';

const root = path.resolve(process.env.SITE_DIST || 'dist');
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? filesIn(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
const files = await filesIn(root);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const home = await readFile(path.join(root, 'index.html'), 'utf8');
const canonical = new URL(home.match(/rel="canonical" href="([^"]+)"/)[1]);
const base = canonical.pathname.replace(/\/$/, '');
const routes = [
  '',
  'projects',
  'researchers',
  'publications',
  'tour',
  'lab',
  'experiments',
  'modeling',
  'dataintegration',
  'clinics',
  ...Array.from({ length: 9 }, (_, i) => `projects/P${i + 1}`),
  'projects/QuaLiPerF',
  'projects/Coordination',
  'projects/DMP',
  ...[
    'Christ',
    'Dahmen',
    'Herrmann',
    'Koenig',
    'Marz',
    'Radde',
    'Reichenbach',
    'Ricken',
    'Schwen',
    'Tautenhahn',
  ].map((id) => `researchers/${id}`),
];

test('every preserved route has complete static HTML and unique metadata', async () => {
  const titles = new Set();
  for (const route of routes) {
    const html = await readFile(path.join(root, route, 'index.html'), 'utf8');
    assert.match(html, /<html lang="en"/);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route}: one main heading`);
    assert.match(html, /<main id="main">[\s\S]{100,}<\/main>/);
    assert.match(html, /<meta name="description" content="[^"]{30,}"/);
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    assert.ok(!titles.has(title), `Duplicate title: ${title}`);
    titles.add(title);
    assert.ok(
      html.includes(
        `rel="canonical" href="${canonical.origin}${base}/${route ? route + '/' : ''}"`,
      ),
      `Canonical URL: ${route}`,
    );
    assert.doesNotMatch(html, /(?:undefined|\[object Object\]|\\textbf|\\textgreek)/);
  }
});

test('every local link, image and script resolves under the deployment base', async () => {
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const route = path.relative(root, file).replace(/index\.html$/, '');
    for (const [, attribute, target] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
      if (/^(?:https?:|data:|mailto:|tel:)/.test(target)) continue;
      const url = new URL(target.replaceAll('&amp;', '&'), `${canonical.origin}${base}/${route}`);
      assert.ok(url.pathname.startsWith(`${base}/`), `${route}: link escapes base: ${target}`);
      const local = decodeURIComponent(url.pathname.slice(base.length + 1));
      let destination = path.join(root, local);
      if (url.pathname.endsWith('/')) destination = path.join(destination, 'index.html');
      assert.ok(files.includes(destination), `${route}: broken ${attribute} ${target}`);
      if (attribute === 'href' && url.hash && destination.endsWith('.html')) {
        const content = await readFile(destination, 'utf8');
        assert.ok(
          content.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
          `Missing anchor: ${target}`,
        );
      }
    }
    for (const [, alt] of html.matchAll(/<img\b[^>]*\balt="([^"]*)"/g))
      assert.ok(alt !== 'undefined');
    assert.equal(
      (html.match(/<img\b/g) || []).length,
      (html.match(/<img\b[^>]*\balt=/g) || []).length,
      `${route}: every image has alt`,
    );
  }
});

test('videos and legacy runtime stay outside the published artifact', async () => {
  assert.ok(files.every((file) => !/\.(?:mp4|mov|webm|py|svelte|ya?ml)$/i.test(file)));
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    assert.doesNotMatch(
      html,
      /<video\b|content\/videos|video\.js|materialize|fonts\.googleapis|legacy\//i,
    );
  }
  let total = 0;
  for (const file of files) {
    const { size } = await stat(file);
    assert.ok(size < 1024 * 1024, `Oversized published file: ${path.relative(root, file)}`);
    total += size;
  }
  assert.ok(total < 5 * 1024 * 1024, `Static site exceeds 5 MiB: ${total}`);
});

test('catalogs work as static documents before Vue loads', async () => {
  const projects = await readFile(path.join(root, 'projects/index.html'), 'utf8');
  const publications = await readFile(path.join(root, 'publications/index.html'), 'utf8');
  assert.equal((projects.match(/class="project-code">P\d</g) || []).length, 9);
  assert.ok((publications.match(/class="publication-year"/g) || []).length >= 119);
  assert.doesNotMatch(publications, /class="publication-year">0</);
  assert.match(publications, /class="publication-year">in revision</);
  assert.match(projects, /<noscript>/);
  assert.match(publications, /<noscript>/);
  assert.match(await readFile(path.join(root, '404.html'), 'utf8'), /Page not found/);
});

test('search indexing uses the same canonical base as page links', async () => {
  const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
  const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
  for (const route of routes)
    assert.ok(sitemap.includes(`${canonical.origin}${base}/${route ? route + '/' : ''}</loc>`));
  assert.ok(robots.includes(`Sitemap: ${canonical.origin}${base}/sitemap.xml`));
});
