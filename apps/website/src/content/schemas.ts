import { z } from 'astro/zod';

/** Takes Astro's schema context so `image()` resolves local images; tests pass a stand-in. */
export const projectSchema = <T extends z.ZodType>({ image }: { image: () => T }) =>
  z.object({
    name: z.string(),
    url: z.string().url(),
    repo: z.string().url().optional(),
    summary: z.string(),
    image: image(),
    status: z.enum(['active', 'archived']),
    featured: z.boolean(),
    order: z.number(),
  });

export const organizerSchema = <T extends z.ZodType>({ image }: { image: () => T }) =>
  z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    community: z.string().optional(),
    /** Their own site. */
    url: z.string().url().optional(),
    /** A real photo (or the avatar they publish), square, relative to organizers.json. */
    photo: image().optional(),
    order: z.number(),
  });

export const linkSchema = z.object({
  id: z.string(),
  label: z.string(),
  url: z.string(),
  handle: z.string().optional(),
  order: z.number(),
});

/** One Hacktoberfest Cebu edition. The home page shows the newest edition large and earlier ones small. */
export const hacktoberfestSchema = <T extends z.ZodType>({ image }: { image: () => T }) => {
  const winner = z.object({
    project: z.string(),
    summary: z.string(),
    award: z.string(),
    repo: z.string().url(),
    /** The team with their award, or the project itself, relative to hacktoberfest.json. */
    photo: image(),
    /** Needed when the photo isn't the team with their award. */
    alt: z.string().optional(),
  });
  return z.object({
    id: z.string(),
    year: z.number().int(),
    intro: z.string(),
    winners: z.array(winner).min(1),
    /** A photo of everyone, shown beside the winners while the year is the latest. */
    group: z.object({ photo: image(), alt: z.string(), caption: z.string() }).optional(),
    /** Second and third places, shown smaller. */
    runnersUp: z.array(winner).default([]),
  });
};

export const pageSchema = z.object({
  title: z.string(),
  description: z.string(),
});

/** A write-up at /articles/<file name>/. */
export const articleSchema = <T extends z.ZodType>({ image }: { image: () => T }) =>
  z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    /** The day it was published. */
    date: z.coerce.date(),
    /** Shown when the article is shared on Facebook and elsewhere. */
    shareImage: image().optional(),
  });
