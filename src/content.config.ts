import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    slug: z.string(),
    form: z.enum(['poetry', 'essay', 'short-story']),
    publishedAt: z.coerce.date(),
    categories: z.array(z.enum([
      'Nature',
      'Philosophy',
      'Love',
      'Identity',
      'Society',
      'Personal Reflections',
    ])).default([]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('draft'),
    authorNote: z.string().optional(),
  }),
});

export const collections = { writing };
