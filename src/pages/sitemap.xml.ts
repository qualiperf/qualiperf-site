import type { APIRoute } from 'astro';
import { areas, projects, researchers } from '../lib/content';
import { withBase } from '../lib/paths';
export const GET: APIRoute = ({ site }) => {
  const paths = [
    '',
    'projects/',
    'researchers/',
    'publications/',
    'tour/',
    'lab/',
    ...areas.map((area) => `${area.slug}/`),
    ...projects.map((project) => `projects/${project.id}/`),
    ...researchers.map((person) => `researchers/${person.id}/`),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${new URL(withBase(path), site)}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
