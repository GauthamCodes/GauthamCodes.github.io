import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

/* Content collections per PORTFOLIO_SPEC.md §3.
   Schemas support what Phases 1–4 render — nothing speculative.
   Every collection has `draft` (excluded from builds until flipped) and an
   optional `linkedinPost` (URLs live in site.json; wired in later phases). */

const media = z.object({
  type: z.enum(["img", "video"]).default("img"),
  src: z.string(),
  poster: z.string().optional(), // required for video (R15) — asserted at build
  alt: z.string(),
  caption: z.string().optional(), // honest captions — stand-ins say so
  width: z.number().optional(), // intrinsic px — reserves layout, speeds LCP
  height: z.number().optional(),
})

const systems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/systems" }),
  schema: z.object({
    index: z.string(), // "01"…"07" — the system's own counter (≠ index-page section numbers)
    title: z.string(),
    metaLine: z.string(), // e.g. "Hardware / Firmware / Vision"
    year: z.string(), // e.g. "2025–26"
    hook: z.string(), // one-line hook (§5.2) — preview panel + case-study opener
    treatment: z.enum(["full", "compact"]), // §5.3: top 3 full, rest compact
    repo: z.string().url().optional(), // ISRO sim has none (R4)
    paper: z.string().url().optional(),
    linkedinPost: z.string().url().optional(),
    draft: z.boolean().default(false),

    /* §5.3 case-study skeleton — full pages use all of these; compact pages
       use media + sheet only. Copy lives here (content file), never in
       components (§3). */
    media: z.array(media).optional(), // first entry = full-width hero
    mediaMarker: z.string().optional(), // visible [GAUTHAM] marker in the media block
    problem: z.array(z.string()).optional(), // THE PROBLEM — 2–4 sentences
    system: z.array(z.string()).optional(), // THE SYSTEM — prose paragraphs
    built: z.array(z.string()).optional(), // WHAT I BUILT — plain list, concrete nouns
    broke: z
      .array(
        z.object({
          text: z.string().optional(), // honest failure paragraph
          marker: z.string().optional(), // unresolved [GAUTHAM] rendering
        })
      )
      .optional(), // WHAT BROKE — mandatory on full pages
    result: z.array(z.string()).optional(), // RESULT — interview-defensible metrics
    sheet: z.array(z.tuple([z.string(), z.string()])).optional(), // compact system sheet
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
        width: z.number().optional(),
        height: z.number().optional(),
      })
      .optional(),
    image2: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
        width: z.number().optional(),
        height: z.number().optional(),
      })
      .optional(), // featured entry may carry two images (§5.9)
    linkedinPost: z.string().url().optional(),
    marker: z.string().optional(), // visible [GAUTHAM] note (e.g. semester confirm)
    draft: z.boolean().default(true), // §8 Phase 4: draft until its screenshot lands
  }),
})

export const collections = { systems, log, archive }
