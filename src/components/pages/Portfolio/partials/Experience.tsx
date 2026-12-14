import { useMessages } from 'next-intl';

import { SkillList } from './SkillList';

export const Experience = () => {
  const {
    portfolio: {
      experience: { items },
    },
  } = useMessages();

  return Object.entries(Object.groupBy(items, (item) => item.company)).map(([company, roles]) => {
    const [firstRole] = roles ?? [];

    if (!firstRole) {
      return null;
    }

    return (
      <article
        key={company}
        className='relative pl-[18px] pb-7 sm:pl-[82px] before:absolute before:left-px sm:before:left-[54px] before:top-2 sm:before:top-6 before:-bottom-2 sm:before:-bottom-6 before:w-0.5 before:bg-line last:before:hidden'
      >
        <span className='block mb-2 font-mono text-[13px] font-semibold text-highlight sm:absolute sm:left-0 sm:top-[17px] after:absolute after:top-[3px] after:-left-[5px] sm:after:left-12 after:size-3.5 after:rounded-full after:border-2 after:bg-secondary'>
          {firstRole.startYear}
        </span>
        <div className='portfolio-card'>
          <div className='mb-4 flex flex-col gap-x-3 gap-y-1 sm:flex-row sm:items-baseline sm:flex-wrap'>
            <h2 className='font-bold text-[21px] sm:text-[23px] tracking-tight leading-tight'>{company}</h2>
            <span className='text-[13px] text-muted-foreground'>{firstRole.location}</span>
          </div>
          <div className='divide-y divide-line'>
            {roles?.map((role) => (
              <section key={role.id} className='py-5 first:pt-0 last:pb-0'>
                <div className='flex flex-col gap-x-3 gap-y-1 sm:flex-row sm:items-center sm:flex-wrap sm:justify-between'>
                  <h3 className='font-bold tracking-tight'>{role.title}</h3>
                  <span className='text-[13px] text-muted-foreground tabular-nums'>{role.period}</span>
                </div>
                {role.description.map((line) => (
                  <p
                    key={line}
                    className='mt-1.5 font-[system-ui] text-sm sm:text-[15px] leading-relaxed text-muted-foreground'
                  >
                    {line}
                  </p>
                ))}
                <SkillList skills={role.skills} />
              </section>
            ))}
          </div>
        </div>
      </article>
    );
  });
};
