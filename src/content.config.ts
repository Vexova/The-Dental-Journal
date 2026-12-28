import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The build stops if an article has no source or no check date.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topic: z.enum(['hygiene', 'conditions', 'whole-body']),
    art: z.enum(['crown', 'roots', 'brush', 'whole', 'gap', 'shine', 'tips']),
    order: z.number().default(99),
    sourcesChecked: z.coerce.date(),
    reviewedBy: z.string().optional(),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.url() })).min(1),
  }),
});

// A completed initiative gets its own page. The others appear on the Initiatives page only.
const initiatives = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/initiatives' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['planned', 'in-progress', 'completed']),
    order: z.number().default(99),
    date: z.coerce.date().optional(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }).refine((i) => !i.photo || i.photoAlt, { message: 'Describe the photo in photoAlt.' }),
});

export const collections = { articles, initiatives };
