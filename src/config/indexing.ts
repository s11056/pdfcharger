/**
 * Which pages search engines may index
 *
 * Most tool copy came from the upstream project, and the non-English pages
 * reuse its translations. Thin or copied pages hurt how the whole site is
 * judged (search quality and AdSense review), so only pages with original
 * content are indexed and listed in the sitemap. Everything else still works
 * and is still linked; it just carries `noindex, follow`.
 *
 * - A locale goes in INDEXED_LOCALES once its tool pages have original copy.
 * - A locale goes in INDEXED_BLOG_LOCALES once a fluent speaker has reviewed
 *   its post translations. Unreviewed machine translations count as thin,
 *   duplicate content, so they stay readable but noindex.
 * - An English tool page is indexed once it has an entry in
 *   src/config/tool-content/en-original.ts.
 */

import type { Locale } from '@/lib/i18n/config';
import { toolContentEnOriginal } from '@/config/tool-content/en-original';

export const INDEXED_LOCALES: readonly Locale[] = ['en'];

export const INDEXED_BLOG_LOCALES: readonly Locale[] = ['en'];

/**
 * Set to false to index every English tool page again, rewritten or not
 */
export const NOINDEX_TOOLS_WITHOUT_ORIGINAL_CONTENT = true;

export function isLocaleIndexed(locale: Locale): boolean {
  return INDEXED_LOCALES.includes(locale);
}

export function isBlogLocaleIndexed(locale: Locale): boolean {
  return INDEXED_BLOG_LOCALES.includes(locale);
}

export function hasOriginalToolContent(toolId: string): boolean {
  return toolId in toolContentEnOriginal;
}

export function isToolIndexed(locale: Locale, toolId: string): boolean {
  if (!isLocaleIndexed(locale)) return false;
  return !NOINDEX_TOOLS_WITHOUT_ORIGINAL_CONTENT || hasOriginalToolContent(toolId);
}
