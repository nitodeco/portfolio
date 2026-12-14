import { locales } from '@/constants/locales';

export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://nicomoehn.codes').origin;

export const getProfileUrl = (locale: (typeof locales)[number]) => `${siteOrigin}/${locale}`;

export const languageAlternates = {
  ...Object.fromEntries(locales.map((locale) => [locale, getProfileUrl(locale)])),
  'x-default': `${siteOrigin}/`,
};
