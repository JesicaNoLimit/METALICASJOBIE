import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  categorySchema,
  projectSchema,
  serviceSchema,
} from './schemas/content';

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: serviceSchema,
});

const categories = defineCollection({
  loader: glob({ base: './src/content/categories', pattern: '**/*.json' }),
  schema: categorySchema,
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: projectSchema,
});

export const collections = { services, categories, projects };
