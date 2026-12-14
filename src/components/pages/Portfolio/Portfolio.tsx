'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { FiBriefcase, FiFolder, FiLayers } from 'react-icons/fi';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Experience } from './partials/Experience';
import { Hero } from './partials/Hero';
import { Projects } from './partials/Projects';
import { Skills } from './partials/Skills';

const getTab = (value: string) => {
  if (value === 'skills' || value === 'experience') {
    return value;
  }

  return 'projects';
};

export const Portfolio: React.FC = () => {
  const t = useTranslations('portfolio');
  const router = useRouter();
  const pathname = usePathname();

  const [activeTab, setActiveTab] = React.useState<ReturnType<typeof getTab>>('projects');

  React.useEffect(() => {
    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };

    window.addEventListener(
      'keydown',
      (event) => {
        if (!event.metaKey && !event.ctrlKey && !event.altKey) {
          document.documentElement.toggleAttribute('data-keyboard', true);
        }
      },
      options,
    );
    window.addEventListener(
      'pointerdown',
      () => {
        document.documentElement.removeAttribute('data-keyboard');
      },
      options,
    );
    window.addEventListener(
      'pageshow',
      () => {
        document.documentElement.removeAttribute('data-keyboard');
      },
      options,
    );

    return () => controller.abort();
  }, []);

  React.useEffect(() => {
    const setFromHash = () => {
      const hash = window.location.hash.slice(1);

      if (hash === 'main-content') {
        return;
      }

      setActiveTab(getTab(hash));
    };

    setFromHash();
    window.addEventListener('hashchange', setFromHash);
    return () => window.removeEventListener('hashchange', setFromHash);
  }, []);

  const handleTabChange = (value: string) => {
    const nextTab = getTab(value);
    setActiveTab(nextTab);
    router.replace(`${pathname}#${nextTab}`, { scroll: false });
  };

  return (
    <main id='main-content' tabIndex={-1}>
      <Hero />
      <Tabs value={activeTab} onValueChange={handleTabChange} className='gap-6 sm:gap-[30px]'>
        <TabsList
          aria-label={t('sections')}
          className='w-full justify-start gap-1 border-b-2 bg-transparent rounded-none h-auto p-0'
        >
          <TabsTrigger value='projects' className='portfolio-tab'>
            <FiFolder aria-hidden />
            {t('projects.title')}
          </TabsTrigger>
          <TabsTrigger value='experience' className='portfolio-tab'>
            <FiBriefcase aria-hidden />
            {t('experience.title')}
          </TabsTrigger>
          <TabsTrigger value='skills' className='portfolio-tab'>
            <FiLayers aria-hidden />
            {t('skills.title')}
          </TabsTrigger>
        </TabsList>
        <TabsContent className='reveal-detail' value='projects'>
          <Projects />
        </TabsContent>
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
