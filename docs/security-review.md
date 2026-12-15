# Security review: QuaLiPerF 1.0.1

Review date: 15 December 2026. Baseline: release `v1.0.0` and the public site at `https://qualiperf.de/`.

## Scope and result

The review covers the maintained Astro/Vue source, content-to-HTML boundaries, the published artifact, browser behavior, current dependency advisories, response headers, GitHub Actions and the Pages deployment environment. The site has no application backend, account system, upload endpoint or data collection form.

No critical or high-severity issue was found in the reviewed scope. The dependency audit reported zero advisories across production and development dependencies. The source scan found no matching private-key or common access-token patterns. These checks do not prove the absence of all vulnerabilities. Git history, third-party websites and the internals of downloaded PDF documents were not exhaustively audited. Historical software in `legacy/` is not installed or included in the Pages artifact.

## Findings and fixes

### Content URLs could execute script after an unsafe content edit

Severity: low, because exploitation requires changing trusted repository content. This was not an unauthenticated search-input vulnerability.

A temporary local fixture replaced a researcher website with a harmless `javascript:` URL. Following the rendered profile link executed the fixture's marker. HTML escaping alone does not validate URL schemes.

`requireHttpsUrl` now validates researcher websites and generated publication destinations during the build. Executable schemes, plain HTTP, relative URLs, credentials, control characters, whitespace and ambiguous slash syntax cause a contextual build error. A negative build with the same fixture verifies rejection. Search strings containing HTML remain inert text.

Two existing HTTP profile links were updated. The old MEVIS destination also contained a meta refresh back to HTTP, even when opened over HTTPS. It was replaced with the verified [Fraunhofer profile](https://www.mevis.fraunhofer.de/en/employees/ole-schwen.html).

### No Content Security Policy restricted script execution

Severity: low, a defense-in-depth gap. No visitor-controlled HTML injection was found in the existing search components.

The baseline allowed a harmless DOM-inserted inline script. Astro now generates a CSP for every HTML page, including `404.html`, before scripts and styles. The policy uses generated script/style hashes, allows local assets, rejects inline event handlers and disallows objects, frames, forms, workers and media. It also blocks base-URL replacement. Neither `unsafe-inline` nor `unsafe-eval` is enabled. A browser probe verifies that injected inline code is refused while Vue hydration and filters continue to work.

An explicit `no-referrer` policy suppresses referring URLs. A real link navigation verifies that the receiving page has no referrer.

See the [Astro CSP documentation](https://docs.astro.build/en/reference/configuration-reference/#securitycsp) and [MDN CSP guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).

### Workflow references and deployment conditions needed hardening

Severity: low under the current environment restrictions. The `github-pages` environment already allowed only the `develop` branch, mitigating deployment from another manually selected ref.

All directly used Actions now point to verified release commit SHAs. The pinned artifact uploader also pins its nested upload action. Checkout credentials are not persisted for dependency or build scripts. The build remains read-only, and Pages write/OIDC permissions stay in the separate deployment job. Configuration, artifact upload and deployment now explicitly require `develop` and exclude pull requests. Job timeouts, an explicit dependency-audit gate and dependency-update configuration were added.

See [GitHub's Actions security guidance](https://docs.github.com/en/actions/reference/security/secure-use).

### Paragraph splitting removed scientific text

Impact: content correctness, not a security exploit.

On the baseline P6 page, the source value `9.4T` disappeared because sentence matching discarded text before punctuation that was not followed by whitespace. Decimal values and abbreviations elsewhere were also at risk.

Sentence grouping now uses `Intl.Segmenter` without dropping characters. Static and browser tests compare every rendered project summary against its complete source, including decimals and abbreviations.

### Published-file checks were too narrow

The artifact check previously rejected several known legacy file extensions but allowed other unexpected files. It now permits only the formats the site actually publishes, rejects symbolic links, private paths and archived directories, and retains per-file and total size limits. Every generated HTML page is checked for its CSP, inline-script hashes, referrer policy and safe URL schemes.

## Remaining hosting limitations

The inspected HTTPS response did not contain HSTS, `X-Content-Type-Options`, `X-Frame-Options` or a response-header CSP. HTTPS enforcement and a valid certificate are enabled in Pages settings.

HTML metadata cannot set those response headers. In particular, CSP `frame-src 'none'` prevents this site from loading frames; it does not prevent another site from framing this one. `frame-ancestors` is not supported in a CSP meta element. Therefore framing protection is not claimed. A response-header-capable hosting or proxy layer would be needed to add it. The residual impact is limited by the site's public, read-only functionality.

See [MDN's frame-ancestors reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

## Verification

- Formatting and Astro/Vue type checks.
- Ten static and security checks covering all 33 generated HTML pages, content URLs, exact project text, script hashes, deployment policy, local links and artifact contents.
- A negative build proving rejection of an executable content URL.
- Browser checks for CSP enforcement, referrer suppression, search injection, all 12 project summaries, images, accessibility, filters and mobile navigation.
- Builds for both the GitHub project path and the custom-domain root.

Reproduce the build checks with `npm run check`, `npm run build`, `npm test` and `npm audit --audit-level=moderate`. Run `npm run test:browser` and `npm run test:security:browser` against the preview server. CSP is intentionally checked in a built preview because Astro does not enforce this policy in development mode.
