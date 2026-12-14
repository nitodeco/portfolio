import { getLocale, getTranslations } from 'next-intl/server';

import { Header } from '@/components/organisms/Header';
import { Portfolio } from '@/components/pages/Portfolio';
import { getProfileUrl, siteOrigin } from '@/lib/site';

export default async function Home() {
  const locale = await getLocale();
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
      image: `${siteOrigin}/nico.webp`,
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
