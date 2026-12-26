import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { toTag } from './utils/tags';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Optional. Any words you like; duplicates are removed.
			tags: z
				.array(z.string().transform(toTag).refine(Boolean, 'Tags need at least one letter or number'))
				.default([])
				.transform((tags) => [...new Set(tags)]),
		}),
});

export const collections = { blog };
