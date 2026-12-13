import type { MetadataRoute } from 'next';
import { siteConfig } from '@content/site.config';
import { getAllInsightPosts } from '@/lib/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.brand.domain.replace(/\/$/, '');

  const staticRoutes = [
    '',
    '/services',
    '/services/cost',
    '/services/backups',
    '/services/monitoring',
    '/services/reliability',
    '/industries/saas',
    '/industries/fintech',
    '/industries/ecommerce',
    '/packages',
    '/how-it-works',
    '/sample-report',
    '/security',
    '/about',
    '/insights',
    '/request-audit',
    '/contact',
    '/legal/privacy',
    '/legal/terms',
    '/legal/cookies',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/legal') ? 0.3 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllInsightPosts().map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...postEntries];
}
