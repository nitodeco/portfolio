import { useTranslations } from 'next-intl';

import { SkillList } from './SkillList';

const categories = [
  {
    title: 'languages.title',
    skills: [
      { name: 'languages.typescript', imagePath: '/typescript.webp' },
      { name: 'languages.python', imagePath: '/python.webp' },
      { name: 'languages.sql', imagePath: '/sql.webp' },
      { name: 'languages.csharp', imagePath: '/cs.webp' },
      { name: 'languages.go', imagePath: '/go.webp' },
      { name: 'languages.cpp', imagePath: '/cpp.webp' },
      { name: 'languages.c', imagePath: '/c.webp' },
      { name: 'languages.java', imagePath: '/java.webp' },
    ],
  },
  {
    title: 'frontend.title',
    skills: [
      { name: 'frontend.react', imagePath: '/react.webp' },
      { name: 'frontend.next', imagePath: '/next.webp' },
      { name: 'frontend.solid', imagePath: '/solid.webp' },
      { name: 'frontend.astro', imagePath: '/astro.webp' },
      { name: 'frontend.tailwind', imagePath: '/tailwind.webp' },
      { name: 'frontend.sass', imagePath: '/sass.webp' },
      { name: 'frontend.storybook', imagePath: '/storybook.webp' },
      { name: 'frontend.shadcn', imagePath: '/shadcn.webp' },
      { name: 'frontend.zustand', imagePath: '/zustand.webp' },
      { name: 'frontend.vite', imagePath: '/vite.webp' },
      { name: 'frontend.tanstack', imagePath: '/tanstack.webp' },
    ],
  },
  {
    title: 'devOps.title',
    skills: [
      { name: 'devOps.docker', imagePath: '/docker.webp' },
      { name: 'devOps.aws', imagePath: '/aws.webp' },
      { name: 'devOps.azure', imagePath: '/azure.webp' },
      { name: 'devOps.git', imagePath: '/git.webp' },
      { name: 'devOps.ghActions', imagePath: '/actions.webp' },
      { name: 'devOps.posthog', imagePath: '/posthog.webp' },
    ],
  },
  {
    title: 'ai.title',
    skills: [
      { name: 'ai.pytorch', imagePath: '/pytorch.webp' },
      { name: 'ai.sklearn', imagePath: '/sklearn.webp' },
      { name: 'ai.langchain', imagePath: '/langchain.webp' },
      { name: 'ai.foundry', imagePath: '/aifoundry.webp' },
      { name: 'ai.openai', imagePath: '/openai.webp' },
      { name: 'ai.cohere', imagePath: '/cohere.webp' },
    ],
  },
  {
    title: 'backend.title',
    skills: [
      { name: 'backend.effect', imagePath: '/effect.webp' },
      { name: 'backend.fastify', imagePath: '/fastify.webp' },
      { name: 'backend.express', imagePath: '/express.webp' },
      { name: 'backend.fastapi', imagePath: '/fastapi.webp' },
      { name: 'backend.vitest', imagePath: '/vitest.webp' },
      { name: 'backend.drizzle', imagePath: '/drizzle.webp' },
      { name: 'backend.prisma', imagePath: '/prisma.webp' },
      { name: 'backend.postgres', imagePath: '/postgresql.webp' },
      { name: 'backend.mysql', imagePath: '/mysql.webp' },
      { name: 'backend.mongodb', imagePath: '/mongodb.webp' },
      { name: 'backend.redis', imagePath: '/redis.webp' },
      { name: 'backend.rabbitmq', imagePath: '/rabbitmq.webp' },
    ],
  },
] as const;

export const Skills = () => {
  const t = useTranslations('portfolio.skills');

  return (
    <div className='grid gap-5 sm:grid-cols-5'>
      {categories.map(({ title, skills }) => (
        <section
          key={title}
          className='portfolio-card sm:col-span-2 sm:first:col-span-5 sm:nth-2:col-span-3 sm:last:col-span-3'
        >
          <h2 className='font-bold text-[21px] sm:text-[23px] tracking-tight leading-tight'>{t(title)}</h2>
          <SkillList skills={skills.map(({ name, imagePath }) => ({ name, imagePath, description: t(name) }))} />
        </section>
      ))}
    </div>
  );
};
