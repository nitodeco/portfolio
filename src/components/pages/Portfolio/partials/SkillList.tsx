import Image from 'next/image';
import { useId, useState } from 'react';

type Skill = {
  name: string;
  description: string;
  imagePath?: string;
};

export const SkillList = ({ skills }: { skills: Skill[] }) => {
  const detailId = useId();
  const [maybeSelectedSkill, setSelectedSkill] = useState<string>();
  const maybeDescription = skills.find(({ name }) => name === maybeSelectedSkill)?.description;

  return (
    <>
      <div className='mt-3.5 flex flex-wrap gap-[7px]'>
        {skills.map(({ name, description, imagePath }) => {
          const isExpanded = maybeSelectedSkill === name;

          return (
            <button
              type='button'
              key={name}
              aria-expanded={isExpanded}
              aria-describedby={isExpanded && !imagePath ? detailId : undefined}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setSelectedSkill(undefined);
                }
              }}
              aria-controls={detailId}
              onClick={() => setSelectedSkill(isExpanded ? undefined : name)}
              className={
                imagePath
                  ? 'skill-trigger rounded-lg border border-[#eee] bg-white p-1.5 hover:border-highlight hover:shadow-xs aria-expanded:border-highlight aria-expanded:shadow-xs'
                  : 'skill-trigger rounded-md bg-muted text-highlight text-[13px] px-2.5 py-1 hover:bg-secondary hover:text-secondary-foreground aria-expanded:bg-secondary aria-expanded:text-secondary-foreground'
              }
            >
              {imagePath ? (
                <Image
                  src={imagePath}
                  width={35}
                  height={35}
                  alt={description}
                  className='size-[35px] object-contain'
                />
              ) : (
                name
              )}
            </button>
          );
        })}
      </div>
      <div
        id={detailId}
        aria-live='polite'
        className='mt-3 rounded-lg bg-muted px-3 py-2.5 text-sm font-[system-ui] empty:sr-only'
      >
        {maybeDescription && (
          <span key={maybeSelectedSkill} className='block reveal-detail'>
            {maybeDescription}
          </span>
        )}
      </div>
    </>
  );
};
