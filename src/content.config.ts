import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    season: z.enum(['winter', 'spring', 'summer', 'fall']),
    pillar: z.enum(['cook', 'grow', 'wander']),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    // Filled in for recipe posts. It becomes schema.org Recipe data,
    // which Google shows as a rich result and the app imports in one tap.
    recipe: z
      .object({
        servings: z.number().optional(),
        prepMinutes: z.number().optional(),
        cookMinutes: z.number().optional(),
        ingredients: z.array(z.string()),
        steps: z.array(z.string()),
        tags: z.array(z.string()).default([]),
      })
      .optional(),
  }),
});

export const collections = { posts };
