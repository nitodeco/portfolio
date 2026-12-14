import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { Alata } from 'next/font/google';
import { notFound } from 'next/navigation';

import { routing } from '@/i18n/routing';

import '../globals.css';

const alata = Alata({
  weight: '400',
  preload: true,
  variable: '--font-alata',
  subsets: ['latin', 'latin-ext'],
});

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations();

  const description = `${t.markup('portfolio.hero.title', { name: (name) => name })} - ${t('portfolio.hero.subheading')}`;

  return {
    title: t('title'),
    description,
    authors: [{ name: 'Nico Möhn', url: 'https://nicomoehn.codes' }],
    creator: 'Nico Möhn',
    publisher: 'Nico Möhn',
    openGraph: {
      title: t('title'),
      description,
    },
  };
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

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
