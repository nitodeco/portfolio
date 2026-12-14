import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';

import { cn } from '@/lib/utils';

const projects = [
  {
    key: 'stargaze',
    name: 'Stargaze',
    repository: 'maksimir-software-lab/stargaze',
    url: 'https://stargaze.maksimir.dev/',
    linkLabel: 'website',
    screenshot: '/projects/stargaze.jpg',
    technologies: ['Rust', 'macOS'],
  },
  {
    key: 'slime',
    name: 'Slime Mold Simulation',
    repository: 'nitodeco/slime-mold-simulation',
    url: 'https://slime.nicomoehn.codes/',
    linkLabel: 'demo',
    screenshot: '/projects/slime.png',
    technologies: ['WebGPU', 'Solid.js', 'TypeScript'],
  },
  {
    key: 'ralph',
    name: 'Ralph',
    repository: 'nitodeco/ralph',
    url: 'https://ralph-cli.dev/',
    linkLabel: 'website',
    screenshot: '/projects/ralph.png',
    technologies: ['TypeScript', 'CLI'],
  },
  {
    key: 'tscStaged',
    name: 'tsc-staged',
    repository: 'microblink/tsc-staged',
    url: 'https://www.npmjs.com/package/tsc-staged',
    linkLabel: 'npm',
    technologies: ['TypeScript', 'Node.js'],
  },
  {
    key: 'glancebar',
    name: 'GlanceBar',
    repository: 'nitodeco/glancebar',
    url: 'https://nitodeco.github.io/glancebar/',
    linkLabel: 'website',
    screenshot: '/projects/glancebar.webp',
    technologies: ['Swift', 'macOS'],
  },
  {
    key: 'sorty',
    name: 'Sorty',
    repository: 'maksimir-software-lab/sorty',
    url: 'https://modrinth.com/mod/sorty',
    linkLabel: 'modrinth',
    icon: '/projects/sorty.png',
    technologies: ['Java', 'Fabric', 'Minecraft'],
  },
  {
    key: 'usefuldev',
    name: 'usefuldev.tools',
    repository: 'nitodeco/usefuldev.tools',
    url: 'https://www.usefuldev.tools/',
    linkLabel: 'demo',
    screenshot: '/projects/usefuldev-tools.png',
    technologies: ['Next.js', 'TypeScript'],
  },
  {
    key: 'npmx',
    name: 'npmx for VS Code',
    repository: 'npmx-dev/vscode-npmx',
    url: 'https://marketplace.visualstudio.com/items?itemName=npmx-dev.vscode-npmx',
    linkLabel: 'marketplace',
    icon: '/projects/npmx.png',
    technologies: ['TypeScript', 'VS Code'],
  },
] as const;

type Project = (typeof projects)[number];

const ProjectPreview = ({ project }: { project: Project }) => {
  if (project.key === 'tscStaged') {
    return (
      <div aria-hidden className='flex h-full flex-col justify-center gap-3 bg-[#141322] text-white font-mono p-[8%]'>
        <span className='text-[clamp(1.4rem,3vw,2rem)] tracking-tight font-bold'>
          <span className='text-[#ab9aff]'>tsc</span>-staged
        </span>
        <code className='text-[clamp(0.75rem,1.55vw,1rem)]'>
          <span className='text-[#fff039]'>$</span> npm i -D tsc-staged
        </code>
      </div>
    );
  }

  if ('icon' in project) {
    return (
      <div className={cn('grid h-full place-items-center', project.key === 'sorty' ? 'bg-[#c3c3c3]' : 'bg-[#191919]')}>
        <Image src={project.icon} width={192} height={192} alt='' className='h-auto w-[42%]' />
      </div>
    );
  }

  return (
    <>
      {project.key === 'glancebar' && (
        <Image
          src='/projects/glancebar-icon.png'
          width={100}
          height={100}
          alt=''
          className='absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-1/4 h-auto'
        />
      )}
      <Image
        src={project.screenshot}
        alt=''
        fill
        sizes='(min-width: 768px) 384px, 85vw'
        className={cn(
          project.key === 'glancebar' ? 'object-contain object-top' : 'bg-black object-cover',
          project.key === 'usefuldev' && 'object-top',
          project.key === 'stargaze' && 'brightness-[2.4] saturate-125',
        )}
      />
    </>
  );
};

export const Projects = () => {
  const t = useTranslations('portfolio.projects');

  return (
    <div className='grid gap-6 md:grid-cols-2'>
      {projects.map((project) => {
        const { key, name, repository, url, linkLabel, technologies } = project;

        return (
          <article key={key} className='portfolio-card flex flex-col gap-4'>
            <div className='relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted'>
              <ProjectPreview project={project} />
            </div>
            <div>
              <h2 className='text-[23px] font-bold tracking-tight'>{name}</h2>
              <p className='mt-2 text-[15px] leading-relaxed font-[system-ui] text-muted-foreground'>{t(key)}</p>
            </div>
            <ul className='mt-auto flex flex-wrap gap-2'>
              {technologies.map((technology) => (
                <li key={technology} className='rounded-md bg-muted text-highlight text-[13px] px-2.5 py-1'>
                  {technology}
                </li>
              ))}
            </ul>
            <div className='flex flex-wrap gap-x-5 border-t border-line pt-2'>
              <a
                className='inline-flex min-h-10 items-center gap-1.5 text-highlight hover:underline underline-offset-4'
                target='_blank'
                rel='noopener noreferrer'
                href={url}
              >
                {t(linkLabel)}
                <span className='sr-only'> ({name})</span>
                <FiArrowUpRight aria-hidden />
              </a>
              <a
                className='inline-flex min-h-10 items-center gap-1.5 hover:text-highlight hover:underline underline-offset-4'
                target='_blank'
                rel='noopener noreferrer'
                href={`https://github.com/${repository}`}
              >
                <FiGithub aria-hidden /> GitHub<span className='sr-only'> ({name})</span>
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
};
