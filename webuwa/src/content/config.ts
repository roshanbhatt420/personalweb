import { defineCollection, z } from "astro:content";

const papers = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    year: z.number(),
    doi: z.string(),
    authors: z.array(z.string())
  })
});
const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    year: z.number(),
    url: z.string(),
    type: z.string(),
    related: z.array(z.string())
  })
});
const academics = defineCollection({
  type: 'content',
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    start: z.string(),
    end: z.string(),
    additional: z.array(z.string()).optional(),
    result: z.string().optional()
  })
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    url: z.string()
  })
});

const books = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    cover: z.string().optional(),
    status: z.enum(['reading', 'completed', 'wishlist']),
    donate: z.string().optional(), // e.g. "Available to donate", "Available after reading", "Don't have it"
    category: z.string().optional(),
    rating: z.number().optional(),
    description: z.string(), // lil bit about book
    favoriteQuote: z.string().optional(),
    order: z.number().optional()
  })
});

export const collections = {
  articles: articles,
  papers: papers,
  academics: academics,
  projects: projects,
  books: books
};