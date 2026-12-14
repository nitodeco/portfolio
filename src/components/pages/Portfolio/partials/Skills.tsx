import { useTranslations } from 'next-intl';
import Image from 'next/image';

const categories = [
  {
    title: 'languages.title',
    skills: [
      { name: 'languages.typescript', imagePath: '/typescript.webp' },
      { name: 'languages.python', imagePath: '/python.webp' },
      { name: 'languages.rust', imagePath: '/rust.png' },
      { name: 'languages.sql', imagePath: '/sql.webp' },
      { name: 'languages.csharp', imagePath: '/cs.webp' },
      { name: 'languages.go', imagePath: '/go.webp' },
      { name: 'languages.cpp', imagePath: '/cpp.webp' },
      { name: 'languages.c', imagePath: '/c.webp' },
      { name: 'languages.java', imagePath: '/java.webp' },
      { name: 'languages.webassembly', imagePath: '/webassembly.png' },
      { name: 'languages.wgsl', imagePath: '/wgsl.png' },
    ],
  },
  {
    title: 'frameworks.title',
    skills: [
      { name: 'frameworks.react', imagePath: '/react.webp' },
      { name: 'frameworks.next', imagePath: '/next.webp' },
      { name: 'frameworks.solid', imagePath: '/solid.webp' },
      { name: 'frameworks.astro', imagePath: '/astro.webp' },
      { name: 'frameworks.tanstackStart', imagePath: '/tanstack.webp' },
      { name: 'frameworks.tailwind', imagePath: '/tailwind.webp' },
      { name: 'frameworks.aspnet', imagePath: '/aspnet.png' },
      { name: 'frameworks.fastify', imagePath: '/fastify.webp' },
      { name: 'frameworks.express', imagePath: '/express.webp' },
      { name: 'frameworks.fastapi', imagePath: '/fastapi.webp' },
      { name: 'frameworks.effect', imagePath: '/effect.webp' },
      { name: 'frameworks.vitest', imagePath: '/vitest.webp' },
    ],
  },
  {
    title: 'infra.title',
    skills: [
      { name: 'infra.docker', imagePath: '/docker.webp' },
      { name: 'infra.kubernetes', imagePath: '/kubernetes.png' },
      { name: 'infra.terraform', imagePath: '/terraform.png' },
      { name: 'infra.argocd', imagePath: '/argocd.png' },
      { name: 'infra.cloudflare', imagePath: '/cloudflare.png' },
      { name: 'infra.bazel', imagePath: '/bazel.png' },
      { name: 'infra.git', imagePath: '/git.webp' },
      { name: 'infra.ghActions', imagePath: '/actions.webp' },
      { name: 'infra.aws', imagePath: '/aws.webp' },
      { name: 'infra.azure', imagePath: '/azure.webp' },
      { name: 'infra.gcp', imagePath: '/gcp.png' },
    ],
  },
  {
    title: 'tools.title',
    skills: [
      { name: 'tools.sass', imagePath: '/sass.webp' },
      { name: 'tools.storybook', imagePath: '/storybook.webp' },
      { name: 'tools.zustand', imagePath: '/zustand.webp' },
      { name: 'tools.vite', imagePath: '/vite.webp' },
      { name: 'tools.tanstack', imagePath: '/tanstack.webp' },
      { name: 'tools.drizzle', imagePath: '/drizzle.webp' },
      { name: 'tools.prisma', imagePath: '/prisma.webp' },
      { name: 'tools.posthog', imagePath: '/posthog.webp' },
    ],
  },
  {
    title: 'storage.title',
    skills: [
      { name: 'storage.postgres', imagePath: '/postgresql.webp' },
      { name: 'storage.mysql', imagePath: '/mysql.webp' },
      { name: 'storage.mongodb', imagePath: '/mongodb.webp' },
      { name: 'storage.redis', imagePath: '/redis.webp' },
      { name: 'storage.rabbitmq', imagePath: '/rabbitmq.webp' },
    ],
  },
  {
    title: 'ai.title',
    skills: [
      { name: 'ai.pytorch', imagePath: '/pytorch.webp' },
      { name: 'ai.tensorflow', imagePath: '/tensorflow.png' },
      { name: 'ai.sklearn', imagePath: '/sklearn.webp' },
      { name: 'ai.langchain', imagePath: '/langchain.webp' },
      { name: 'ai.foundry', imagePath: '/aifoundry.webp' },
      { name: 'ai.cuda', imagePath: '/cuda.png' },
      { name: 'ai.vertexai', imagePath: '/vertexai.png' },
      { name: 'ai.modal', imagePath: '/modal.png' },
    ],
  },
] as const;

export const Skills = () => {
  const t = useTranslations('portfolio.skills');

  return (
    <div className='grid gap-3.5 md:grid-cols-2'>
      {categories.map(({ title, skills }) => (
        <section key={title} className='portfolio-card @container min-w-0 p-3.5 sm:p-4'>
          <h2 className='font-bold text-lg tracking-tight leading-tight'>{t(title)}</h2>
          <ul className='mt-3 grid grid-cols-2 gap-x-2 gap-y-2.5 @min-[23rem]:grid-cols-3 @min-[32rem]:grid-cols-4'>
            {skills.map(({ name, imagePath }) => (
              <li key={name} className='flex items-center gap-1.5 min-w-0'>
                <Image
                  src={imagePath}
                  width={32}
                  height={32}
                  alt=''
                  className='size-6 shrink-0 rounded bg-white object-contain p-0.5'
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
