import { NextResponse } from 'next/server';
import { siteConfig } from '@content/site.config';
import { getAllInsightPosts } from '@/lib/insights';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const posts = getAllInsightPosts();
  const baseUrl = siteConfig.brand.domain.replace(/\/$/, '');

  const itemsXml = posts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${baseUrl}/insights/${post.slug}</link>
      <guid>${baseUrl}/insights/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.brand.name)} Insights</title>
    <link>${baseUrl}/insights</link>
    <description>${escapeXml(siteConfig.brand.description)}</description>
    ${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}

