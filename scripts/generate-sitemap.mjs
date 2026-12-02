import { createClient } from '@sanity/client';
import { mkdir, writeFile } from 'node:fs/promises';

const siteUrl = 'https://www.karim-dev.com';
const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/posts', priority: '0.8' },
];

const projectId = process.env.VITE_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.VITE_PUBLIC_SANITY_DATASET;

let postRoutes = [];

if (projectId && dataset) {
  try {
    const client = createClient({ projectId, dataset, apiVersion: '2026-12-01', useCdn: true });
    const posts = await client.fetch(
      `*[_type == "post" && defined(slug.current)] | order(_updatedAt desc) {
        "slug": slug.current,
        _updatedAt
      }`
    );

    postRoutes = posts.map((post) => ({
      path: `/posts/${post.slug}`,
      lastmod: post._updatedAt?.slice(0, 10),
      priority: '0.7',
    }));
  } catch (error) {
    console.warn(`Sitemap: could not load posts (${error.message}). Writing static routes only.`);
  }
}

const urls = [...staticRoutes, ...postRoutes]
  .map(({ path, lastmod, priority }) => {
    const loc = `${siteUrl}${path === '/' ? '/' : path}`;
    const lines = [
      '  <url>',
      `    <loc>${loc}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      priority ? `    <priority>${priority}</priority>` : null,
      '  </url>',
    ];

    return lines.filter(Boolean).join('\n');
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

await mkdir('dist', { recursive: true });
await writeFile('dist/sitemap.xml', xml);
console.log(`Sitemap: wrote ${staticRoutes.length + postRoutes.length} URLs to dist/sitemap.xml`);
