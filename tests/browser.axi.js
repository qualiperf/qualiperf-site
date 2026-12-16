const assert = (await import('node:assert/strict')).default;
const fs = await import('node:fs/promises');
const source = await fs.readFile(`${process.cwd()}/node_modules/axe-core/axe.min.js`, 'utf8');
const { createRequire } = await import('node:module');
const { parse } = createRequire(`${process.cwd()}/package.json`)('yaml');
const researchers = parse(await fs.readFile('src/content/researchers.yml', 'utf8'));
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4321/qualiperf-site/';
const results = [];

async function checkPage(route) {
  const { status } = await page.open(new URL(route, origin).href);
  assert.equal(status, 200, route);
  await page.wait('h1');
  const state = await page.eval(async () => {
    const broken = (
      await Promise.all(
        [...document.images].map(async (image) => {
          image.loading = 'eager';
          try {
            await image.decode();
            return null;
          } catch {
            return image.src;
          }
        }),
      )
    ).filter(Boolean);
    return {
      overflow: document.documentElement.scrollWidth > innerWidth,
      broken,
      heading: document.querySelector('h1')?.innerText,
      videos: document.querySelectorAll('video').length,
    };
  });
  assert.ok(state.heading, `${route}: missing heading`);
  assert.equal(state.overflow, false, `${route}: horizontal overflow`);
  assert.deepEqual(state.broken, [], `${route}: broken images`);
  assert.equal(state.videos, 0, `${route}: hosted video`);
  assert.ok(
    await page.eval(() =>
      [...document.querySelectorAll('.project-card, .person-card')].every(
        (card) => card.matches('a[href]') && !card.querySelector('a, button'),
      ),
    ),
    `${route}: each card has a single link around its contents`,
  );
  if (!route) {
    const overview = await page.eval(() => ({
      headings: [...document.querySelectorAll('.dashboard > section')].map((section) =>
        section.getAttribute('aria-labelledby'),
      ),
      areas: document.querySelectorAll('.dashboard-intro .area-card').length,
      projects: [...document.querySelectorAll('.project-card .project-code')].map((node) =>
        node.textContent.trim(),
      ),
      width: document.querySelector('.dashboard').getBoundingClientRect().width,
      viewport: innerWidth,
    }));
    assert.deepEqual(overview.headings, [
      'research-question-title',
      'research-projects-title',
      'research-team-title',
      'research-outputs-title',
    ]);
    assert.equal(overview.areas, 4);
    assert.deepEqual(
      overview.projects,
      Array.from({ length: 9 }, (_, i) => `P${i + 1}`),
    );
    assert.ok(overview.width >= overview.viewport - 64, 'overview uses the available width');
  }
  if (!route || route === 'researchers/') {
    const team = await page.eval(() =>
      [...document.querySelectorAll('.person-card')].map((card) => ({
        name: card.querySelector('h3').textContent.trim(),
        profile: card.getAttribute('href'),
        portrait: Boolean(card.querySelector('img')?.checkVisibility()),
        portraitWidth: card.querySelector('img')?.getBoundingClientRect().width,
      })),
    );
    assert.equal(team[0]?.name, 'Uta Dahmen', `${route}: Uta Dahmen is listed first`);
    assert.equal(team.length, researchers.length, `${route}: every researcher is listed`);
    for (const person of researchers) {
      const card = team.find((member) => member.name === person.name);
      assert.ok(card?.portrait, `${route}: visible portrait for ${person.name}`);
      assert.ok(card.portraitWidth <= 80, `${route}: compact portrait for ${person.name}`);
      assert.ok(
        card.profile.endsWith(`/researchers/${person.id}/`),
        `${route}: profile link for ${person.name}`,
      );
    }
  }
  await page.eval(`() => { ${source}\nreturn typeof window.axe; }`);
  const violations = await page.eval(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
    });
    return result.violations.map((violation) => ({
      id: violation.id,
      nodes: violation.nodes.map((node) => node.html),
    }));
  });
  assert.deepEqual(violations, [], `${route}: accessibility violations`);
  results.push(route || 'home');
}

for (const route of [
  '',
  'projects/',
  'projects/P3/',
  'projects/QuaLiPerF/',
  'researchers/',
  'researchers/Christ/',
  'researchers/Koenig/',
  'publications/',
  'search/',
  'tour/',
  'lab/',
  'clinics/',
]) {
  await checkPage(route);
}

await page.open(new URL('projects/', origin).href);
await page.wait('astro-island:not([ssr])');
await page.click('.filter-buttons button:nth-child(3)');
assert.equal(
  await page.eval(() => document.querySelector('[role=status]').textContent),
  '3 projects',
);
await page.click('.filter-buttons button:first-child');
assert.equal(
  await page.eval(() => document.querySelector('[role=status]').textContent),
  '9 projects',
);

await page.click('.project-card .card-bottom');
await page.wait('h1');
assert.ok(await page.eval(() => location.pathname.endsWith('/projects/P1/')));

await page.open(origin);
await page.click('.person-card .person-info p');
await page.wait('h1');
assert.equal(await page.eval(() => document.querySelector('h1').textContent.trim()), 'Uta Dahmen');

await page.open(new URL('publications/', origin).href);
await page.wait('astro-island:not([ssr])');
const initial = await page.eval(() => document.querySelectorAll('.publication-list > li').length);
assert.ok(initial >= 119);
assert.equal(await page.eval(() => document.querySelectorAll('input[type=search]').length), 1);
await page.fill('#site-search', 'Matthias Konig');
await page.click('.navbar-search button');
await page.wait('[data-search-group]:not([hidden])');
assert.ok(
  await page.eval(() =>
    Boolean(
      document.querySelector('[data-search-entry]:not([hidden]) a[href$="/researchers/Koenig/"]'),
    ),
  ),
);

await page.open(new URL('publications/', origin).href);
await page.wait('astro-island:not([ssr])');
const firstYear = await page.eval(() => document.querySelector('select').options[1].value);
await page.fill('select', firstYear);
const yearFilter = await page.eval(() => ({
  selected: document.querySelector('select').value,
  years: [...document.querySelectorAll('.publication-year')].map((node) => node.textContent.trim()),
}));
assert.ok(yearFilter.selected);
assert.ok(yearFilter.years.length > 0);
assert.ok(yearFilter.years.every((year) => year === yearFilter.selected));

await page.open(origin);
const mobile = await page.eval(() => innerWidth <= 600);
if (mobile) {
  await page.click('.mobile-nav summary');
  assert.ok(await page.eval(() => document.querySelector('.mobile-nav').open));
  await page.click('.mobile-nav nav a:nth-child(2)');
  assert.ok(await page.eval(() => location.pathname.endsWith('/projects/')));
}
console.log(
  JSON.stringify({ pages: results.length, accessibility: 'passed', filters: 'passed', mobile }),
);
