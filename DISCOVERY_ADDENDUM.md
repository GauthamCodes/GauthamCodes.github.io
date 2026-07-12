# DISCOVERY_ADDENDUM.md — media re-baseline for Phase 5.5A

> Files newer than the Phase-4 baseline (2026-07-12 14:30). Method as
> DISCOVERY_REPORT §1. **New source baseline: 172 files** (was 164; +8).
> Sources remain read-only; the pipeline ships recompressed copies only.

## New files → proposed slots

| File | Type / dims | Proposed slot |
|---|---|---|
| `media/loyola school logo.jpg` | JPEG 398×356 | /education — Loyola entry logo |
| `media/amrita logo.png` | PNG 753×407 | /education + /experience — Amrita logo mark |
| `media/amrita campus pic.jpg` | JPEG 703×284 | /education — Amrita contextual image |
| `media/ISRO LOGO.png` | PNG 500×500 | /experience — ISRO entry logo |
| `media/URSC LOGO.jpg` | JPEG 200×200 | /experience — URSC logo (paired with ISRO) |
| `media/ursc.jpg` | JPEG 808×247 | /experience — ISRO entry image (official entrance panorama, no people; ships with the R4-style caption "No proprietary systems or data shown") — **flagged for confirmation in the phase report** since earlier rulings kept facility photos off the case study |
| `media/hut labs logo.png` | PNG 738×243 | /experience — Hut Labs entry logo |
| `media/evolve robotics logo.png` | PNG 723×276 | /experience — Evolve entry logo |

Also newly used from the ORIGINAL inventory (not new files):
- `media/evolve robotics internship/WhatsApp Image 2025-03-22 at 10.50.58_e56712b4.jpg` — the Evolve bench shot (breadboard LED exercise, hands only, **no faces**) → /experience Evolve image
- `media/Gautham.jpg` — /  INFO section photo (≤240px render)
- `media/Amritapuri Campus Logo Full png 2023.png` — remains ORPHANED (superseded by the supplied `amrita logo.png` as the institutional mark; available as an alternate)

## Logo treatment
Per the design system: rendered monochrome via CSS `filter: grayscale(1)`
(full color on hover — a style, not a third interaction). Treatment in CSS,
never baked into files. Supplied files satisfy the no-scraping rule.

## ORPHANED from this drop
None — all 8 new files map to /education or /experience slots.
