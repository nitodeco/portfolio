'use client';

import { hasLocale, useLocale, useTranslations } from 'next-intl';
import { FiGlobe } from 'react-icons/fi';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

const LANGUAGE_NAME_BY_LOCALE = {
  en: 'English',
  hr: 'Croatian',
  de: 'German',
};

export const LocaleSelect = () => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('localeSelect');

  return (
    <Select
      value={locale}
      onValueChange={(nextLocale) => {
        if (hasLocale(routing.locales, nextLocale)) {
          router.replace(`${pathname}${window.location.hash}`, { locale: nextLocale });
        }
      }}
    >
      <SelectTrigger
        className='ml-1 sm:ml-2 cursor-pointer bg-card gap-1 px-1.5 sm:px-2.5 text-xs sm:text-[13px] border-border shadow-xs'
        aria-label={t('ariaLabel')}
        name={t('ariaLabel')}
      >
        <FiGlobe className='hidden sm:block' aria-hidden />
        <SelectValue placeholder={t('placeholder')} />
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((language) => (
          <SelectItem key={language} value={language} className='cursor-pointer'>
            <span lang='en'>{LANGUAGE_NAME_BY_LOCALE[language]}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
