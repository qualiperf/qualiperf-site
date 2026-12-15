import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { test } from 'node:test';
import { parse } from 'yaml';
import { requireHttpsUrl, splitParagraphs } from '../src/lib/content-utils.ts';

test('content links reject executable schemes, insecure navigation and misleading credentials', () => {
  for (const value of [
    'javascript:alert(1)',
    'java\nscript:alert(1)',
    'data:text/html,hello',
    'vbscript:msgbox(1)',
    'file:///etc/passwd',
    '//example.org',
    '/relative',
    'http://example.org',
    'https:example.org',
    'https:/example.org',
    'https://user:password@example.org',
    'https://good.org@evil.org',
    'https://good.org\\@evil.org',
    ' https://example.org',
    'https://example.org/with space',
    'https://example.org/\u0000',
    '',
  ]) {
    assert.throws(() => requireHttpsUrl(value, 'Test link'), /absolute HTTPS URL/);
  }
  assert.equal(
    requireHttpsUrl('https://example.org/path?q=1#section'),
    'https://example.org/path?q=1#section',
  );
  assert.equal(requireHttpsUrl('HTTPS://EXAMPLE.ORG'), 'https://example.org/');
});

test('sentence grouping preserves decimals, abbreviations, punctuation and the full source', () => {
  const source =
    'MRI at 9.4T measures the liver, e.g., after (e)PHx. Values of 0.05 and 3.14 remain exact! Dr. Smith studies CYP3A4.';
  assert.equal(splitParagraphs(source, 35).join(' '), source);
  assert.deepEqual(splitParagraphs(''), []);
  assert.deepEqual(splitParagraphs('No final punctuation'), ['No final punctuation']);
});

const root = path.resolve(process.env.SITE_DIST || 'dist');
async function htmlFiles(directory) {
  return (
    await Promise.all(
      (await readdir(directory, { withFileTypes: true })).map((entry) =>
        entry.isDirectory()
          ? htmlFiles(path.join(directory, entry.name))
          : entry.name.endsWith('.html')
            ? [path.join(directory, entry.name)]
            : [],
      ),
    )
  ).flat();
}
const files = await htmlFiles(root);
const unescapeAttribute = (value) =>
  value.replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');

test('every page enforces CSP before resources, hashes inline scripts and suppresses referrers', async () => {
  for (const file of files) {
    const html = await readFile(file, 'utf8');
    const meta = html.match(
      /<meta[^>]+http-equiv="content-security-policy"[^>]+content="([^"]+)"[^>]*>/i,
    );
    assert.ok(meta, `Missing CSP: ${file}`);
    const policy = unescapeAttribute(meta[1]);
    for (const directive of [
      "default-src 'self'",
      "base-uri 'none'",
      "object-src 'none'",
      "frame-src 'none'",
      "form-action 'none'",
      "script-src-attr 'none'",
      "style-src-attr 'none'",
    ])
      assert.ok(policy.includes(directive), `${file}: missing ${directive}`);
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval|\*/);
    assert.ok(
      html.indexOf(meta[0]) < html.search(/<script\b|<style\b|<link[^>]+rel="stylesheet"/),
      `Late CSP: ${file}`,
    );
    assert.match(html, /<meta name="referrer" content="no-referrer"/);
    assert.doesNotMatch(html, /\son[a-z]+\s*=/i);
    for (const [, attributes, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (!script.trim() || /\bsrc=/.test(attributes)) continue;
      const hash = createHash('sha256').update(script).digest('base64');
      assert.ok(policy.includes(`'sha256-${hash}'`), `Inline script without CSP hash: ${file}`);
    }
    for (const [, target] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const value = unescapeAttribute(target);
      assert.doesNotMatch(
        value,
        /^(?:javascript|vbscript|data|file|http):|^\/\//i,
        `Unsafe URL in ${file}`,
      );
      if (/^[a-z][a-z\d+.-]*:/i.test(value)) assert.equal(new URL(value).protocol, 'https:');
    }
  }
});

test('deployment keeps immutable actions and credentials away from build scripts', async () => {
  const workflow = parse(await readFile('.github/workflows/pages.yml', 'utf8'));
  for (const job of Object.values(workflow.jobs))
    for (const step of job.steps) {
      if (step.uses) assert.match(step.uses, /^actions\/[a-z-]+@[a-f0-9]{40}$/);
      if (step.uses?.startsWith('actions/checkout@'))
        assert.equal(step.with['persist-credentials'], false);
    }
  const deploy = workflow.jobs.deploy;
  assert.match(deploy.if, /github\.ref == 'refs\/heads\/develop'/);
  assert.match(deploy.if, /github\.event_name != 'pull_request'/);
  assert.deepEqual(deploy.permissions, { pages: 'write', 'id-token': 'write' });
  assert.equal(workflow.jobs.build.permissions.contents, 'read');
  assert.ok(
    workflow.jobs.build.steps.some((step) => step.run === 'npm audit --audit-level=moderate'),
  );
  assert.ok(deploy.steps.every((step) => !step.run && !step.uses?.startsWith('actions/checkout@')));
});
