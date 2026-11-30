/**
 * Sitemap Generation
 * Generates sitemap.xml for the indexed pages (see config/indexing)
 * 
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */

import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { type Locale } from '@/lib/i18n/config';
import { getAllTools } from '@/config/tools';
import { COMPRESS_PRESETS } from '@/config/compress-presets';
import { TOOL_CATEGORIES } from '@/types/tool';
import { getAllPosts, getBlogLocales } from '@/lib/blog/posts';
import { INDEXED_LOCALES, isToolIndexed } from '@/config/indexing';

// Required for static export
export const dynamic = 'force-static';

/**
 * Priority values for different page types
 */
const PRIORITY = {
  home: 1.0,
  tools: 0.9,
  toolPage: 0.8,
  static: 0.6,
} as const;

/**
 * Change frequency for different page types
 */
const CHANGE_FREQUENCY = {
  home: 'daily',
  tools: 'weekly',
  toolPage: 'weekly',
  static: 'monthly',
} as const;

/**
 * Static pages that exist for all locales
 */
const STATIC_PAGES = [
  { path: '', priority: PRIORITY.home, changeFrequency: CHANGE_FREQUENCY.home },
  { path: '/tools', priority: PRIORITY.tools, changeFrequency: CHANGE_FREQUENCY.tools },
  { path: '/about', priority: PRIORITY.static, changeFrequency: CHANGE_FREQUENCY.static },
  { path: '/faq', priority: PRIORITY.static, changeFrequency: CHANGE_FREQUENCY.static },
  { path: '/privacy', priority: PRIORITY.static, changeFrequency: CHANGE_FREQUENCY.static },
  { path: '/contact', priority: PRIORITY.static, changeFrequency: CHANGE_FREQUENCY.static },
  { path: '/studio', priority: PRIORITY.toolPage, changeFrequency: CHANGE_FREQUENCY.toolPage },
  { path: '/workflow', priority: PRIORITY.toolPage, changeFrequency: CHANGE_FREQUENCY.toolPage },
];

/**
 * Generate sitemap entries for a specific locale
 */
function generateLocaleEntries(locale: Locale, lastModified: Date): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  
  // Add static pages
  for (const page of STATIC_PAGES) {
    entries.push({
      url: `${siteConfig.url}/${locale}${page.path}/`,
      lastModified,
      changeFrequency: page.changeFrequency as 'daily' | 'weekly' | 'monthly',
      priority: page.priority,
    });
  }

  // Add tool pages
  const tools = getAllTools().filter((tool) => isToolIndexed(locale, tool.id));
  for (const tool of tools) {
    entries.push({
      url: `${siteConfig.url}/${locale}/tools/${tool.slug}/`,
      lastModified,
      changeFrequency: CHANGE_FREQUENCY.toolPage,
      priority: PRIORITY.toolPage,
    });
  }

  // Tool category pages
  for (const category of TOOL_CATEGORIES) {
    entries.push({
      url: `${siteConfig.url}/${locale}/tools/category/${category}/`,
      lastModified,
      changeFrequency: CHANGE_FREQUENCY.tools,
      priority: PRIORITY.toolPage,
    });
  }

  // "Compress PDF to <size>" landing pages
  for (const preset of COMPRESS_PRESETS) {
    entries.push({
      url: `${siteConfig.url}/${locale}/compress-pdf-to/${preset.slug}/`,
      lastModified,
      changeFrequency: CHANGE_FREQUENCY.toolPage,
      priority: PRIORITY.toolPage,
    });
  }
  
  return entries;
}

/**
 * Generate the complete sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const allEntries: MetadataRoute.Sitemap = [];
  
  // Only locales with original content; the rest are noindex (see config/indexing)
  for (const locale of INDEXED_LOCALES) {
    const localeEntries = generateLocaleEntries(locale, lastModified);
    allEntries.push(...localeEntries);
  }

  // Blog: English plus translated posts; use each post's own date so lastmod reflects real changes
  for (const locale of getBlogLocales()) {
    const posts = getAllPosts(locale);
    if (posts.length === 0) continue;
    allEntries.push({
      url: `${siteConfig.url}/${locale}/blog/`,
      lastModified: new Date(posts[0].updated || posts[0].date),
      changeFrequency: 'weekly',
      priority: PRIORITY.tools,
    });
    for (const post of posts) {
      allEntries.push({
        url: `${siteConfig.url}/${locale}/blog/${post.slug}/`,
        lastModified: new Date(post.updated || post.date),
        changeFrequency: 'monthly',
        priority: PRIORITY.toolPage,
      });
    }
  }

  return allEntries;
}

/**
 * Get total number of URLs in sitemap
 * Useful for testing and validation
 */
export function getSitemapUrlCount(): number {
  return INDEXED_LOCALES.reduce((count, locale) => {
    const toolPagesCount = getAllTools().filter((tool) => isToolIndexed(locale, tool.id)).length;
    return count + STATIC_PAGES.length + toolPagesCount + TOOL_CATEGORIES.length + COMPRESS_PRESETS.length;
  }, 0);
}
