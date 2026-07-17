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

/* CONNECTED WORK — true-relationship cross-links only (Phase 5.5A §8). */
const connected = z.array(z.object({ label: z.string(), href: z.string() }))

const systems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/systems" }),
  schema: z.object({
    index: z.string(), // "01"…"07" — the system's own counter (≠ index-page section numbers)
    title: z.string(),
    subtitle: z.string().optional(), // plain-language one-liner (5.5A §2)
    status: z.string().optional(), // honesty field: PHYSICAL / SIMULATED / … (5.5A §7)
    metaLine: z.string(), // e.g. "Hardware / Firmware / Vision"
    year: z.string(), // e.g. "2025–26"
    hook: z.string(), // one-line hook (§5.2) — preview panel + case-study opener
    myScope: z.array(z.string()).optional(), // personally-built nouns; adapted/integrated framing
    collab: z.array(z.string()).optional(), // R3b — team attribution lines
    connected: connected.optional(),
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
    status: z.string().optional(), // honesty field (5.5A §7)
    connected: connected.optional(),
    draft: z.boolean().default(true), // §8 Phase 4: draft until its screenshot lands
  }),
})

/* /experience — three rich entries, one page (5.5A §3). Body = paragraphs. */
const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    order: z.number(),
    org: z.string(),
    role: z.string(),
    dates: z.string(),
    location: z.string(),
    mapsUrl: z.string().url().optional(), // text + OPEN IN MAPS ↗ — never an embed
    marker: z.string().optional(), // visible [GAUTHAM] note (e.g. unverified location)
    focus: z.array(z.string()), // focus tags
    logo: z.string().optional(), // supplied files only, monochrome via CSS
    logo2: z.string().optional(),
    image: z
      .object({ src: z.string(), alt: z.string(), caption: z.string().optional(),
                width: z.number().optional(), height: z.number().optional() })
      .optional(),
    // Static OSM map (scripts/generate-maps.py). No embeds. Attribution +
    // OPEN IN MAPS link are rendered by the page; mapsUrl carries the link.
    map: z
      .object({ src: z.string(), alt: z.string(), place: z.string() })
      .optional(),
    oneLiner: z.string(), // home experience-strip focus line
    linkedinPost: z.string().url().optional(),
    connected: connected.optional(),
  }),
})

/* /notes — curated LinkedIn posts as editorial cards (5.5A §5). Body = summary. */
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    index: z.string(), // NOTE 01…
    date: z.string(),
    title: z.string(),
    tags: z.array(z.string()),
    linkedinPost: z.string().url(),
    // Real post image (existing compressed media, mapped per note). Editorial
    // card — NOT a LinkedIn UI clone (no avatars/reactions/"posted X ago").
    image: z.object({
      src: z.string(),
      alt: z.string(),
      width: z.number().optional(),
      height: z.number().optional(),
    }),
    connected: connected.optional(),
    marker: z.string().optional(), // [GAUTHAM: paste real opening text]
  }),
})

/* /code — selected repositories explained (5.5A §6). Body = description;
   tree = hand-authored from the VERIFIED real repo structure. */
const code = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/code" }),
  schema: z.object({
    order: z.number(),
    repo: z.string(), // owner/name
    url: z.string().url(),
    langLine: z.string(), // language/architecture line
    meta: z.string(), // repo-meta: language · packages · file count (real numbers)
    // Structured tree — rendered as a styled file explorer. Every path is
    // real (verified from the GitHub API); `hl` marks the load-bearing files.
    tree: z.array(
      z.object({
        d: z.number(), // depth
        name: z.string(),
        kind: z.enum(["dir", "file"]),
        note: z.string().optional(), // inline description
        hl: z.boolean().default(false),
      })
    ),
    connected: connected.optional(),
  }),
})

export const collections = { systems, log, archive, experience, notes, code }
