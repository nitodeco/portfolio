export const categories = [
  {
    title: 'languages.title',
    skills: [
      { name: 'languages.typescript', icon: 'typescript.webp' },
      { name: 'languages.python', icon: 'python.webp' },
      { name: 'languages.rust', icon: 'rust.png' },
      { name: 'languages.sql', icon: 'sql.webp' },
      { name: 'languages.csharp', icon: 'cs.webp' },
      { name: 'languages.go', icon: 'go.webp' },
      { name: 'languages.cpp', icon: 'cpp.webp' },
      { name: 'languages.c', icon: 'c.webp' },
      { name: 'languages.java', icon: 'java.webp' },
      { name: 'languages.webassembly', icon: 'webassembly.png' },
      { name: 'languages.wgsl', icon: 'wgsl.png' },
    ],
  },
  {
    title: 'frameworks.title',
    skills: [
      { name: 'frameworks.react', icon: 'react.webp' },
      { name: 'frameworks.next', icon: 'next.webp' },
      { name: 'frameworks.solid', icon: 'solid.webp' },
      { name: 'frameworks.astro', icon: 'astro.webp' },
      { name: 'frameworks.tanstackStart', icon: 'tanstack.webp' },
      { name: 'frameworks.tailwind', icon: 'tailwind.webp' },
      { name: 'frameworks.aspnet', icon: 'aspnet.png' },
      { name: 'frameworks.fastify', icon: 'fastify.webp' },
      { name: 'frameworks.express', icon: 'express.webp' },
      { name: 'frameworks.fastapi', icon: 'fastapi.webp' },
      { name: 'frameworks.effect', icon: 'effect.webp' },
      { name: 'frameworks.vitest', icon: 'vitest.webp' },
    ],
  },
  {
    title: 'infra.title',
    skills: [
      { name: 'infra.docker', icon: 'docker.webp' },
      { name: 'infra.kubernetes', icon: 'kubernetes.png' },
      { name: 'infra.terraform', icon: 'terraform.png' },
      { name: 'infra.argocd', icon: 'argocd.png' },
      { name: 'infra.cloudflare', icon: 'cloudflare.png' },
      { name: 'infra.bazel', icon: 'bazel.png' },
      { name: 'infra.git', icon: 'git.webp' },
      { name: 'infra.ghActions', icon: 'actions.webp' },
      { name: 'infra.aws', icon: 'aws.webp' },
      { name: 'infra.azure', icon: 'azure.webp' },
      { name: 'infra.gcp', icon: 'gcp.png' },
    ],
  },
  {
    title: 'tools.title',
    skills: [
      { name: 'tools.sass', icon: 'sass.webp' },
      { name: 'tools.storybook', icon: 'storybook.webp' },
      { name: 'tools.zustand', icon: 'zustand.webp' },
      { name: 'tools.vite', icon: 'vite.webp' },
      { name: 'tools.tanstack', icon: 'tanstack.webp' },
      { name: 'tools.drizzle', icon: 'drizzle.webp' },
      { name: 'tools.prisma', icon: 'prisma.webp' },
      { name: 'tools.posthog', icon: 'posthog.webp' },
    ],
  },
  {
    title: 'storage.title',
    skills: [
      { name: 'storage.postgres', icon: 'postgresql.webp' },
      { name: 'storage.mysql', icon: 'mysql.webp' },
      { name: 'storage.mongodb', icon: 'mongodb.webp' },
      { name: 'storage.redis', icon: 'redis.webp' },
      { name: 'storage.rabbitmq', icon: 'rabbitmq.webp' },
    ],
  },
  {
    title: 'ai.title',
    skills: [
      { name: 'ai.pytorch', icon: 'pytorch.webp' },
      { name: 'ai.tensorflow', icon: 'tensorflow.png' },
      { name: 'ai.sklearn', icon: 'sklearn.webp' },
      { name: 'ai.langchain', icon: 'langchain.webp' },
      { name: 'ai.foundry', icon: 'aifoundry.webp' },
      { name: 'ai.cuda', icon: 'cuda.png' },
      { name: 'ai.vertexai', icon: 'vertexai.png' },
      { name: 'ai.modal', icon: 'modal.png' },
    ],
  },
] as const;

export const skillIcons = [...new Set(categories.flatMap(({ skills }) => skills.map(({ icon }) => icon)))];
export const spriteColumns = Math.ceil(Math.sqrt(skillIcons.length));
export const spriteRows = Math.ceil(skillIcons.length / spriteColumns);
