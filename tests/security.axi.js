const assert = (await import('node:assert/strict')).default;
const fs = await import('node:fs/promises');
const require = (await import('node:module')).createRequire(`${process.cwd()}/package.json`);
const { parse } = require('yaml');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4321/qualiperf-site/';

await page.open(origin);
const protection = await page.eval(async () => {
  const violation = new Promise((resolve) => {
    const listener = (event) => {
      if (!event.effectiveDirective.startsWith('script-src')) return;
      document.removeEventListener('securitypolicyviolation', listener);
      resolve(event.effectiveDirective);
    };
    document.addEventListener('securitypolicyviolation', listener);
    setTimeout(() => {
      document.removeEventListener('securitypolicyviolation', listener);
      resolve(null);
    }, 1000);
  });
  const script = document.createElement('script');
  script.textContent = 'window.__securityInlineProbe = true';
  document.body.append(script);
  script.remove();
  return {
    blocked: await violation,
    executed: window.__securityInlineProbe === true,
    referrer: document.querySelector('meta[name="referrer"]')?.content,
  };
});
assert.ok(protection.blocked, 'Browser did not enforce script CSP');
assert.equal(protection.executed, false, 'Injected inline script executed');
assert.equal(protection.referrer, 'no-referrer');
await page.click('.hero-copy .button-primary');
assert.equal(await page.eval(() => document.referrer), '', 'Navigation leaked the referring page');

const projects = parse(await fs.readFile(`${process.cwd()}/src/content/projects.yml`, 'utf8'));
for (const project of projects) {
  await page.open(new URL(`projects/${project.id}/`, origin).href);
  const rendered = await page.eval(() =>
    [...document.querySelectorAll('.prose > p')]
      .map((node) => node.textContent)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
  assert.equal(
    rendered,
    project.summary.replace(/\s+/g, ' ').trim(),
    `Lost project text: ${project.id}`,
  );
}

for (const route of ['projects/', 'publications/']) {
  await page.open(new URL(route, origin).href);
  await page.wait('astro-island:not([ssr])');
  await page.fill('input[type=search]', '<img src=x onerror=alert(1)>');
  const state = await page.eval(() => ({
    injected: document.querySelectorAll('img[src=x]').length,
    empty: !!document.querySelector('.empty-state'),
  }));
  assert.equal(state.injected, 0);
  assert.equal(state.empty, true);
}
await page.open(new URL('researchers/Schwen/', origin).href);
const links = await page.eval(() =>
  [...document.querySelectorAll('.profile-links a')]
    .map((link) => link.href)
    .filter((href) => new URL(href).origin !== location.origin),
);
assert.ok(links.length >= 3);
assert.ok(links.every((link) => new URL(link).protocol === 'https:'));
console.log(
  JSON.stringify({
    csp: 'enforced',
    projectText: `${projects.length} preserved`,
    searchInjection: 'blocked',
    externalLinks: 'https',
  }),
);
