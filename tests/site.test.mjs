import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { parse } from 'yaml';

const root = path.resolve(process.env.SITE_DIST || 'dist');
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isSymbolicLink()
          ? assert.fail(`Symbolic link in published output: ${entry.name}`)
          : entry.isDirectory()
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
  for (const route of [...routes, 'search']) {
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
  const allowed = new Set([
    '.html',
    '.css',
    '.js',
    '.webp',
    '.svg',
    '.ico',
    '.pdf',
    '.bib',
    '.txt',
    '.xml',
  ]);
  for (const file of files) {
    const relative = path.relative(root, file);
    assert.ok(
      relative === '.nojekyll' || allowed.has(path.extname(file)),
      `Unexpected published file: ${relative}`,
    );
    assert.ok(
      !relative.split(path.sep).some((part) => part.startsWith('.') || part === 'legacy') ||
        relative === '.nojekyll',
      `Private or archived path in published output: ${relative}`,
    );
  }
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

test('project paragraphs preserve every word and scientific value from the source', async () => {
  const projects = parse(await readFile('src/content/projects.yml', 'utf8'));
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };
  const decode = (text) =>
    text.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, entity) => entities[entity]);
  for (const project of projects) {
    const html = await readFile(path.join(root, 'projects', project.id, 'index.html'), 'utf8');
    const prose = html.match(/<div class="prose">([\s\S]*?)<\/div>/)[1];
    const rendered = [...prose.matchAll(/<p>([\s\S]*?)<\/p>/g)]
      .map((match) => decode(match[1]))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    assert.equal(
      rendered,
      project.summary.replace(/\s+/g, ' ').trim(),
      `Project ${project.id} text was changed during rendering`,
    );
  }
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

test('research outputs appear in the catalog and on their linked project and researcher pages', async () => {
  const outputs = parse(await readFile('src/content/outputs.yml', 'utf8'));
  const catalog = await readFile(path.join(root, 'publications/index.html'), 'utf8');
  const pages = new Map(
    await Promise.all(
      routes
        .filter((route) => /^(projects|researchers)\//.test(route))
        .map(async (route) => [
          route,
          await readFile(path.join(root, route, 'index.html'), 'utf8'),
        ]),
    ),
  );
  assert.equal((catalog.match(/data-output-id=/g) || []).length, outputs.length);
  assert.match(home, /id="research-outputs-title"/);
  for (const output of outputs) {
    assert.ok(catalog.includes(`id="output-${output.id}"`), output.id);
    for (const project of output.projects) {
      assert.ok(
        pages.get(`projects/${project}`)?.includes(`data-output-id="${output.id}"`),
        `${output.id} is missing from project ${project}`,
      );
    }
    for (const person of output.researchers ?? []) {
      assert.ok(
        pages.get(`researchers/${person}`)?.includes(`data-output-id="${output.id}"`),
        `${output.id} is missing from researcher ${person}`,
      );
    }
  }
});

test('search indexing uses the same canonical base as page links', async () => {
  const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
  const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
  for (const route of routes)
    assert.ok(sitemap.includes(`${canonical.origin}${base}/${route ? route + '/' : ''}</loc>`));
  assert.ok(robots.includes(`Sitemap: ${canonical.origin}${base}/sitemap.xml`));
});
