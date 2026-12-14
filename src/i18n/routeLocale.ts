import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';

import { locales } from '@/constants/locales';

export const getRouteLocale = async (params: Promise<{ locale: string }>) => {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  return locale;
};
