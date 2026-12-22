import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { locales, type Locale } from '@/lib/i18n/config';
import { generateHomeMetadata, generateWebSiteSchema, generateOrganizationSchema, generateWebApplicationSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { getAllPosts } from '@/lib/blog/posts';
import { getBlogStrings } from '@/lib/blog/i18n';
import { formatPostDate } from './blog/format';
import HomePageClient, { type LatestGuide } from './HomePageClient';

const LATEST_GUIDES_COUNT = 6;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
  const t = await getTranslations({ locale: validLocale, namespace: 'metadata' });

  return generateHomeMetadata(validLocale, {
    title: t('home.title'),
    description: t('home.description'),
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';

  // Enable static rendering
  setRequestLocale(locale);

  // Get localized content for tools
  const { tools } = await import('@/config/tools');
  const { getToolContent } = await import('@/config/tool-content');

  const localizedToolContent = tools.reduce((acc, tool) => {
    const content = getToolContent(locale as Locale, tool.id);
    // Use metaDescription for the card description as it's short and summary-like
    // Use title from the content
    if (content) {
      acc[tool.id] = {
        title: content.title,
        description: content.metaDescription
      };
    }
    return acc;
  }, {} as Record<string, { title: string; description: string }>);

  // Newest guides: this locale's translations first, then English posts
  const translated = validLocale === 'en' ? [] : getAllPosts(validLocale);
  const english = getAllPosts('en').filter((post) => !translated.some((t) => t.slug === post.slug));
  const latestGuides: LatestGuide[] = [...translated, ...english].slice(0, LATEST_GUIDES_COUNT).map((post) => ({
    href: `/${post.locale}/blog/${post.slug}/`,
    title: post.title,
    description: post.description,
    date: formatPostDate(post.updated || post.date, validLocale),
  }));
  const blogStrings = getBlogStrings(validLocale);

  return (
    <>
      <JsonLd data={[
        generateWebSiteSchema(validLocale),
        generateOrganizationSchema(),
        generateWebApplicationSchema(),
      ]} />
      <HomePageClient
        locale={locale as Locale}
        localizedToolContent={localizedToolContent}
        latestGuides={latestGuides}
        guideStrings={{ title: blogStrings.title, subtitle: blogStrings.subtitle, readGuide: blogStrings.readGuide, allGuides: blogStrings.allGuides }}
      />
    </>
  );
}
