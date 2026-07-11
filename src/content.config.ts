import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

/* Content collections per PORTFOLIO_SPEC.md §3.
   Schemas support what Phases 1–4 render — nothing speculative.
   Every collection has `draft` (excluded from builds until flipped) and an
   optional `linkedinPost` (URLs live in site.json; wired in later phases). */

const systems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/systems" }),
  schema: z.object({
    index: z.string(), // "01"…"07" — printed in the §5.2 editorial index
    title: z.string(),
    metaLine: z.string(), // e.g. "Hardware / Firmware / Vision"
    year: z.string(), // e.g. "2025–26"
    hook: z.string(), // one-line hook (§5.2) — preview panel + case-study opener
    treatment: z.enum(["full", "compact"]), // §5.3: top 3 full, rest compact
    repo: z.string().url().optional(), // ISRO sim has none (R4)
    paper: z.string().url().optional(),
    linkedinPost: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
})

const log = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/log" }),
  schema: z.object({
    title: z.string(),
    date: z.string(), // "2026-06" — mono eyebrow form
    summary: z.string().optional(),
    system: z.string().optional(), // related system slug
    linkedinPost: z.string().url().optional(),
    draft: z.boolean().default(true), // scaffolds ship draft:true (Phase 4)
  }),
})

const archive = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/archive" }),
  schema: z.object({
    order: z.number(), // chronological ascending (§5.9)
    eyebrow: z.string(), // "SEM 3 · 2023"
    title: z.string(),
    tech: z.string(), // mono tech line — NOTE: bionic hand is PLA, not ABS (verified)
    featured: z.boolean().default(false), // bionic hand only
    image: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
      })
      .optional(),
    image2: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
      })
      .optional(), // featured entry may carry two images (§5.9)
    linkedinPost: z.string().url().optional(),
    draft: z.boolean().default(true), // §8 Phase 4: draft until its screenshot lands
  }),
})

export const collections = { systems, log, archive }
