import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every part is one Markdown file: src/content/parts/<series-id>/<NN>-<slug>.md
const parts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/parts' }),
  schema: z.object({
    title: z.string(),                    // short title, used in the sidebar and page <title>
    part: z.number().int().positive(),    // position within the series
    eyebrow: z.string().optional(),       // small line above the heading, e.g. "Part 1 of 6 · The basics"
    heading: z.string().optional(),       // the page's <h1>; may contain inline HTML such as <code>
    lede: z.string().optional(),          // the intro paragraph under the heading; may contain inline HTML
    description: z.string().optional()   // plain text for search engines and link previews
  })
});

export const collections = { parts };
