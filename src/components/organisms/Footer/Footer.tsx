import { useTranslations } from 'next-intl';
import type React from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

export const Footer: React.FC = () => {
  const t = useTranslations('footer');

  return (
    <footer className='row-start-3 flex gap-[24px] flex-wrap items-center justify-center min-h-32'>
      <a href={t('linkedin')} target='_blank' referrerPolicy='no-referrer' rel='noopener' aria-label={t('linkedin')}>
        <FiLinkedin size={24} />
      </a>
      <a href={t('github')} target='_blank' referrerPolicy='no-referrer' rel='noopener' aria-label={t('github')}>
        <FiGithub size={24} />
      </a>
    </footer>
  );
};
