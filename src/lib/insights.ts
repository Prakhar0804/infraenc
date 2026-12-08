import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const INSIGHTS_DIR = path.join(process.cwd(), 'content', 'insights');

export interface InsightPostMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  tags: string[];
  readingTime: string;
}

export interface InsightPost extends InsightPostMeta {
  content: string;
}

export function getAllInsightPosts(): InsightPostMeta[] {
  if (!fs.existsSync(INSIGHTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, '');
    const fullPath = path.join(INSIGHTS_DIR, filename);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug,
      title: String(data.title || slug),
      description: String(data.description || ''),
      publishedAt: String(data.publishedAt || '2026-01-01'),
      author: String(data.author || 'InfraEnc Engineering'),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: stats.text,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getInsightPostBySlug(slug: string): InsightPost | null {
  const mdxPath = path.join(INSIGHTS_DIR, `${slug}.mdx`);
  const mdPath = path.join(INSIGHTS_DIR, `${slug}.md`);
  const targetPath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!targetPath) return null;

  const raw = fs.readFileSync(targetPath, 'utf8');
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ''),
    publishedAt: String(data.publishedAt || '2026-01-01'),
    author: String(data.author || 'InfraEnc Engineering'),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: stats.text,
    content,
  };
}

export function getAllInsightTags(): string[] {
  const posts = getAllInsightPosts();
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}

