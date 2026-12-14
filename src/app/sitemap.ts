import type { MetadataRoute } from 'next';

import { locales } from '@/constants/locales';
import { getProfileUrl, languageAlternates } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: getProfileUrl(locale),
    alternates: { languages: languageAlternates },
  }));
}
