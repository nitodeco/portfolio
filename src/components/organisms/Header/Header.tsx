import { useTranslations } from 'next-intl';
import { FiCode, FiGithub, FiLinkedin } from 'react-icons/fi';

import { LocaleSelect } from '@/components/molecules/LocaleSelect';

import { ThemeToggle } from './ThemeToggle';

export const Header = () => {
  const t = useTranslations('header');

  return (
    <header className='sticky top-0 z-20 border-b border-line bg-background py-1.5 sm:py-2'>
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-10 focus:rounded-md focus:bg-secondary focus:text-secondary-foreground focus:px-3 focus:py-2'
      >
        {t('skipToContent')}
      </a>
      <div className='portfolio-container flex items-center justify-between'>
        <div className='flex items-center gap-1.5 font-bold tracking-tight text-[15px] sm:gap-2.5 sm:text-[19px]'>
          <FiCode
            aria-hidden
            className='hidden min-[380px]:block size-7 sm:size-8 rounded-lg border border-[#21192c] bg-primary p-1 text-white shadow-xs'
          />
          Nico Möhn
        </div>
        <div className='flex items-center sm:gap-1'>
          <a className='header-action' href={t('github')} target='_blank' rel='noreferrer' aria-label='GitHub'>
            <FiGithub />
          </a>
          <a className='header-action' href={t('linkedin')} target='_blank' rel='noreferrer' aria-label='LinkedIn'>
            <FiLinkedin />
          </a>
          <ThemeToggle />
          <LocaleSelect />
        </div>
      </div>
    </header>
  );
};
