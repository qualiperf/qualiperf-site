# QuaLiPerF

The website for DFG Research Unit FOR 5151, _Quantifying Liver Perfusion-Function Relationship in Complex Resection - A Systems Medicine Approach_.

Astro generates complete static HTML for every page. Vue adds project and publication filters. The site needs no application server, database, Docker container or external font service. Videos are not included in the published site.

## Development

Use Node.js 24 LTS and npm. Run commands from the repository root:

```sh
npm ci
npm run dev
```

Open `http://localhost:4321/qualiperf-site/`.

```sh
npm run format:check
npm run check
npm run build
npm test
npm audit --audit-level=moderate
npm run preview
```

The build writes only publishable files to `dist/`. Tests validate static routes, metadata, local links, image references, the deployment base, the sitemap and the absence of videos. They also enforce a 5 MiB limit on the complete site and a 1 MiB limit per file.

For browser checks, install `chrome-devtools-axi`, start the preview server, then run `npm run test:browser`. The checks cover images, layout overflow, WCAG accessibility, search, filters and mobile navigation. Run once at desktop size and once at mobile size:

```sh
chrome-devtools-axi resize 1440 1080
npm run test:browser
chrome-devtools-axi resize 390 844
npm run test:browser
```

Set `PREVIEW_URL` to test another preview address. Run `npm run format` to format maintained source files.

Run `npm run test:security:browser` against the built preview to verify CSP enforcement, referrer suppression, exact project text and safe search handling. Astro does not enforce the production CSP in development mode.

The [security review](docs/security-review.md) records the findings, fixes and hosting limitations. Content links must use absolute HTTPS URLs. Unsafe content URLs fail the build. Dependency advisories block CI at moderate severity or above, and dependency updates cover npm packages and pinned Actions.

## GitHub Pages

The workflow at `.github/workflows/pages.yml` checks pull requests and deploys pushes to the repository's default branch, `develop`. It also supports manual runs.

1. In the repository's **Settings > Pages**, choose **GitHub Actions** as the build source.
2. Push the migration to `develop`, or run **Build and deploy site** from the Actions tab.
3. GitHub builds, checks and publishes only `dist/`.

The workflow reads the actual origin and base path from GitHub Pages. It supports both the project URL and a custom domain. No server rewrite rules are needed: every project and researcher URL has its own `index.html`. The build also supplies `404.html`, `robots.txt` and `sitemap.xml`.

Local builds default to `https://qualiperf.github.io/qualiperf-site/`. To build for the existing domain:

```sh
SITE_URL=https://qualiperf.de BASE_PATH=/ npm run build
npm test
```

Configure `qualiperf.de` and its DNS in GitHub Pages before switching the domain from the old host. The site build does not change DNS or repository settings. If the default branch changes, update the workflow's branch filters.

See the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Content

- `src/content/projects.yml`: research and service projects, summaries and research areas.
- `src/content/researchers.yml`: principal investigators, affiliations, ORCID records, project assignments and selected publication keys.
- `src/content/publications.bib`: the existing research bibliography, parsed at build time. The publication page identifies it as background literature, including work preceding QuaLiPerF.
- `src/content/outputs.yml`: public publications, preprints, conference contributions and research resources. The catalog was initialized from the historical reporting workbook and public repository records. Use project and researcher IDs from the corresponding YAML files to place a record on those pages. Add a public HTTPS link when one is available. The website builds from this file and does not publish the workbook.
- `src/assets/`: optimized WebP portraits, project illustrations and the funding logo. Add web-sized images here.
- `public/content/cvs/`: existing downloadable CV PDFs.
- `src/pages/`: static pages, including the original project, researcher, tour and research area URLs.

Project and publication lists remain readable without JavaScript. Only filtering needs Vue. Researcher and project detail pages send no Vue runtime.

The `css-what` override keeps Astro's build-time SVG dependency on the patched selector parser until its upstream version ranges include that release.

## Historical files

`legacy/` preserves the old Svelte source, original videos and photographs, research tools, and server deployment configuration. These files are outside Astro's input directories and are never uploaded by the Pages workflow. The archive is reference material, not a second supported application.
