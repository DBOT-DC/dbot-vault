import { NextResponse } from 'next/server';

const siteUrl = 'https://skillforge.io';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: number;
}

const staticPages: SitemapEntry[] = [
  { loc: '/', lastmod: '2026-03-16', changefreq: 'daily', priority: 1.0 },
  { loc: '/browse', lastmod: '2026-03-16', changefreq: 'daily', priority: 0.9 },
  { loc: '/collections', lastmod: '2026-03-16', changefreq: 'weekly', priority: 0.8 },
  { loc: '/about', lastmod: '2026-03-16', changefreq: 'monthly', priority: 0.6 },
  { loc: '/FAQ', lastmod: '2026-03-16', changefreq: 'monthly', priority: 0.6 },
  { loc: '/pricing', lastmod: '2026-03-16', changefreq: 'monthly', priority: 0.7 },
  { loc: '/sell', lastmod: '2026-03-16', changefreq: 'weekly', priority: 0.8 },
  { loc: '/contact', lastmod: '2026-03-16', changefreq: 'monthly', priority: 0.5 },
  { loc: '/login', lastmod: '2026-03-16', changefreq: 'yearly', priority: 0.3 },
  { loc: '/signup', lastmod: '2026-03-16', changefreq: 'yearly', priority: 0.3 },
];

// Dynamic categories (in production, fetch from database)
const categories = [
  'coding', 'writing', 'marketing', 'productivity', 'design', 
  'analytics', 'crypto', 'education', 'creative', 'business'
];

// Example prompt pages (in production, fetch from database)
const promptIds = Array.from({ length: 100 }, (_, i) => i + 1);

export async function GET() {
  const today = new Date().toISOString().split('T')[0];

  const sitemapEntries = [
    ...staticPages,
    // Category pages
    ...categories.map((cat) => ({
      loc: `/category/${cat}`,
      lastmod: today,
      changefreq: 'weekly' as const,
      priority: 0.7,
    })),
    // Prompt detail pages (sample)
    ...promptIds.slice(0, 50).map((id) => ({
      loc: `/prompt/${id}`,
      lastmod: today,
      changefreq: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${siteUrl}${entry.loc}</loc>
    <lastmod>${entry.lastmod || today}</lastmod>
    <changefreq>${entry.changreq || 'weekly'}</changefreq>
    <priority>${entry.priority || 0.5}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}
