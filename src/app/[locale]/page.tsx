import { getTranslations, setRequestLocale } from 'next-intl/server';

import nico from '@/assets/nico.webp';
import { Header } from '@/components/organisms/Header';
import { Portfolio } from '@/components/pages/Portfolio';
import { getRouteLocale } from '@/i18n/routeLocale';
import { getProfileUrl, siteOrigin } from '@/lib/site';

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const locale = await getRouteLocale(params);
  setRequestLocale(locale);

  const t = await getTranslations();
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: getProfileUrl(locale),
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteOrigin}/#nico-moehn`,
      name: 'Nico Möhn',
      url: getProfileUrl(locale),
      description: t('seo.description'),
      image: `${siteOrigin}${nico.src}`,
      homeLocation: { '@type': 'Place', name: t('portfolio.hero.location') },
      sameAs: [t('header.github'), t('header.linkedin')],
    },
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replaceAll('<', '\\u003c') }}
      />
      <Header />
      <div className='portfolio-container pb-14'>
        <Portfolio />
      </div>
    </>
  );
}
