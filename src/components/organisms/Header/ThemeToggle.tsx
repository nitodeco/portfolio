'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const t = useTranslations('header');
  const isDark = useSyncExternalStore(
    () => () => undefined,
    () => theme === 'dark',
    () => false,
  );

  return (
    <button
      type='button'
      className='header-action'
      aria-label={t('darkMode')}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <FiMoon className='dark:hidden' />
      <FiSun className='hidden dark:block' />
    </button>
  );
};
