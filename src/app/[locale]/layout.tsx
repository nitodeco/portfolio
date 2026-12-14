import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { Alata } from 'next/font/google';

import { locales } from '@/constants/locales';
import { getRouteLocale } from '@/i18n/routeLocale';
import { getProfileUrl, languageAlternates, siteOrigin } from '@/lib/site';

import '../globals.css';

const alata = Alata({
  weight: '400',
  preload: true,
  variable: '--font-alata',
  subsets: ['latin', 'latin-ext'],
});

const OPEN_GRAPH_LOCALE_BY_LANGUAGE = {
  en: 'en_US',
  de: 'de_DE',
  hr: 'hr_HR',
};

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const generateMetadata = async ({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> => {
  const locale = await getRouteLocale(params);
  const t = await getTranslations({ locale, namespace: 'seo' });
  const title = t('title');
  const description = t('description');
  const url = getProfileUrl(locale);
  const images = [{ url: `${siteOrigin}/social/${locale}.png`, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates },
    authors: [{ name: 'Nico Möhn', url }],
    creator: 'Nico Möhn',
    publisher: 'Nico Möhn',
    openGraph: {
      type: 'profile',
      firstName: 'Nico',
      lastName: 'Möhn',
      title,
      description,
      url,
      locale: OPEN_GRAPH_LOCALE_BY_LANGUAGE[locale],
      alternateLocale: locales
        .filter((language) => language !== locale)
        .map((language) => OPEN_GRAPH_LOCALE_BY_LANGUAGE[language]),
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
};

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await getRouteLocale(params);
  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${alata.variable} font-sans antialiased`}>
        <ThemeProvider attribute='class' defaultTheme='light' enableSystem={false} disableTransitionOnChange>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
