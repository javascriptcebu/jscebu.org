import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { articleSchema, hacktoberfestSchema, linkSchema, organizerSchema, pageSchema, projectSchema } from './content/schemas';

export const collections = {
  projects: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema: (context) => projectSchema(context) }),
  organizers: defineCollection({ loader: file('src/content/organizers.json'), schema: (context) => organizerSchema(context) }),
  hacktoberfest: defineCollection({ loader: file('src/content/hacktoberfest.json'), schema: (context) => hacktoberfestSchema(context) }),
  links: defineCollection({ loader: file('src/content/links.json'), schema: linkSchema }),
  articles: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/articles' }), schema: (context) => articleSchema(context) }),
  pages: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/pages' }), schema: pageSchema }),
};
