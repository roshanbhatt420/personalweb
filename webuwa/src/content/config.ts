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

export const collections = {
  articles: articles,
  papers: papers,
  academics: academics,
  projects: projects
};