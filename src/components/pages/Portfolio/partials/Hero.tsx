import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FiMapPin } from 'react-icons/fi';

import nico from '@/assets/nico.webp';

export const Hero = () => {
  const t = useTranslations('portfolio.hero');

  return (
    <div className='flex items-center justify-between gap-3 py-10 pr-[2%] sm:gap-5 sm:py-[clamp(44px,7vw,76px)]'>
      <div>
        <h1 className='text-[9.2vw] sm:text-[min(7.8vw,80px)] leading-[1.09] font-bold tracking-[-0.045em] text-balance'>
          {t.rich('title', {
            name: (name) => (
              <strong className='relative isolate inline-block text-highlight before:absolute before:inset-x-0 before:bottom-[2%] before:-z-10 before:h-[17%] before:-rotate-3 before:bg-secondary'>
                {name}
              </strong>
            ),
          })}
        </h1>
        <p className='my-2.5 text-[max(16px,4.7vw)] leading-tight tracking-[-0.035em] sm:my-3.5 sm:text-[min(3.15vw,31px)]'>
          {t('subheading')}
        </p>
        <div className='flex items-center gap-1 text-[13px] text-muted-foreground sm:text-[15px]'>
          <FiMapPin aria-hidden className='text-highlight size-[17px]' />
          {t('location')}
        </div>
      </div>
      <div className='group relative w-[28vw] shrink-0 rotate-5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:rotate-0 sm:w-[min(26vw,235px)]'>
        <Image
          src={nico}
          placeholder='blur'
          sizes='(max-width: 639px) 28vw, (max-width: 904px) 26vw, 235px'
          alt='Nico Möhn'
          preload
          fetchPriority='high'
          className='w-full h-auto rounded-xl border-2 border-[#21192c] bg-[#ffef00] shadow-sm sm:shadow-lg'
        />
        <span
          aria-hidden
          className='pointer-events-none absolute -top-5 -right-2 rounded-lg border-2 border-[#21192c] bg-primary text-white px-3 py-1 text-sm origin-bottom-left opacity-0 group-hover:opacity-100 motion-safe:translate-y-1 motion-safe:scale-95 motion-safe:transition motion-safe:group-hover:translate-y-0 motion-safe:group-hover:scale-100'
        >
          {t('hoverText')}
        </span>
      </div>
    </div>
  );
};
