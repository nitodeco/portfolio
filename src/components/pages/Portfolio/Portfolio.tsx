'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { FiBriefcase, FiLayers } from 'react-icons/fi';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Experience } from './partials/Experience';
import { Hero } from './partials/Hero';
import { Skills } from './partials/Skills';

export const Portfolio: React.FC = () => {
  const t = useTranslations('portfolio');
  const router = useRouter();
  const pathname = usePathname();

  const [activeTab, setActiveTab] = React.useState<'experience' | 'skills'>('experience');

  React.useEffect(() => {
    const setFromHash = () => {
      const hash = window.location.hash.slice(1);

      if (hash === 'main-content') {
        return;
      }

      if (hash === 'experience' || hash === 'skills') {
        setActiveTab(hash);
      } else {
        setActiveTab('experience');
      }
    };

    setFromHash();
    window.addEventListener('hashchange', setFromHash);
    return () => window.removeEventListener('hashchange', setFromHash);
  }, []);

  const handleTabChange = (value: string) => {
    const next = value === 'skills' ? 'skills' : 'experience';
    setActiveTab(next);
    router.replace(`${pathname}#${next}`, { scroll: false });
  };

  return (
    <main id='main-content' tabIndex={-1}>
      <Hero />
      <Tabs value={activeTab} onValueChange={handleTabChange} className='gap-6 sm:gap-[30px]'>
        <TabsList
          aria-label={t('sections')}
          className='w-full justify-start gap-1 border-b-2 bg-transparent rounded-none h-auto p-0'
        >
          <TabsTrigger value='experience' className='portfolio-tab'>
            <FiBriefcase aria-hidden />
            {t('experience.title')}
          </TabsTrigger>
          <TabsTrigger value='skills' className='portfolio-tab'>
            <FiLayers aria-hidden />
            {t('skills.title')}
          </TabsTrigger>
        </TabsList>
        <TabsContent className='reveal-detail' value='experience'>
          <Experience />
        </TabsContent>
        <TabsContent className='reveal-detail' value='skills'>
          <Skills />
        </TabsContent>
      </Tabs>
    </main>
  );
};
