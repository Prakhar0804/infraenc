import type { MetadataRoute } from 'next';
import { siteConfig } from '@content/site.config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.brand.domain.replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/login', '/api/', '/thank-you'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

