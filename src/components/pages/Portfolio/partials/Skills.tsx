import { useTranslations } from 'next-intl';

import skillSprite from '@/assets/skills.webp';
import { categories, skillIcons, spriteColumns, spriteRows } from '@/lib/skillCategories';

const FULL_PERCENT = 100;

const POSITION_BY_ICON = new Map(
  skillIcons.map((icon, index) => {
    const column = index % spriteColumns;
    const row = Math.floor(index / spriteColumns);

    return [icon, `${(column / (spriteColumns - 1)) * FULL_PERCENT}% ${(row / (spriteRows - 1)) * FULL_PERCENT}%`];
  }),
);

export const Skills = () => {
  const t = useTranslations('portfolio.skills');

  return (
    <div className='grid gap-3.5 md:grid-cols-2'>
      {categories.map(({ title, skills }) => (
        <section key={title} className='portfolio-card @container min-w-0 p-3.5 sm:p-4'>
          <h2 className='font-bold text-lg tracking-tight leading-tight'>{t(title)}</h2>
          <ul className='mt-3 grid grid-cols-2 gap-x-2 gap-y-2.5 @min-[23rem]:grid-cols-3 @min-[32rem]:grid-cols-4'>
            {skills.map(({ name, icon }) => (
              <li key={name} className='flex items-center gap-1.5 min-w-0'>
                <span
                  aria-hidden
                  className='size-6 shrink-0 rounded bg-white bg-no-repeat'
                  style={{
                    backgroundImage: `url(${skillSprite.src})`,
                    backgroundSize: `${spriteColumns * FULL_PERCENT}% ${spriteRows * FULL_PERCENT}%`,
                    backgroundPosition: POSITION_BY_ICON.get(icon),
                  }}
                />
                <span className='text-[13px] leading-tight [overflow-wrap:anywhere]'>{t(name)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
