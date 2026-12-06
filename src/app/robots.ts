import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: ['/$', '/robots.txt', '/sitemap.xml', '/_next/static/', '/_next/image'], disallow: '/' }],
    sitemap: 'https://weaave.minianon.in/sitemap.xml',
  };
}
