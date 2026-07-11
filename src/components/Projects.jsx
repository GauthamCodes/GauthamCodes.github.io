import { useState } from "react"
import { projects } from "../data/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"
import { Github, ArrowUpRight, Cpu } from "./Icons"

/* Media viewer with tab strip — featured cards can flip between
   video / dashboard / FEA shots without leaving the page. */
function MediaGallery({ media, title }) {
  const [idx, setIdx] = useState(0)
  if (!media?.length) return null
  const m = media[idx]

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-t-[0.7rem] border-b border-line bg-black">
        {m.type === "video" ? (
          <video
            key={m.src}
            src={m.src}
            poster={m.poster}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
            aria-label={`${title} — ${m.label}`}
          />
        ) : (
          <img
            key={m.src}
            src={m.src}
            alt={`${title} — ${m.label}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        {/* HUD label */}
        <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-0.5 font-mono-ui text-[0.65rem] uppercase tracking-[0.15em] text-accent backdrop-blur-sm">
          {m.type === "video" ? "● rec" : "cam_0"} · {m.label}
        </span>
      </div>

      {media.length > 1 && (
        <div className="flex gap-1.5 border-b border-line px-3 py-2">
          {media.map((item, i) => (
            <button
              key={item.src}
              onClick={() => setIdx(i)}
              className={`rounded px-2.5 py-1 font-mono-ui text-[0.65rem] uppercase tracking-wide transition-colors ${
                i === idx
                  ? "bg-[var(--accent-soft)] text-accent"
                  : "text-faint hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Brackets() {
  return (
    <>
      <span className="bracket bracket-tl" />
      <span className="bracket bracket-tr" />
      <span className="bracket bracket-bl" />
      <span className="bracket bracket-br" />
    </>
  )
}

function ProjectCard({ p, featured, delay }) {
  return (
    <Reveal delay={delay} className={`card flex flex-col overflow-hidden ${featured ? "lg:col-span-2" : ""}`}>
      <Brackets />
      <MediaGallery media={p.media} title={p.title} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-ui text-[0.68rem] tracking-[0.2em] text-faint">{p.id}</span>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">
              {p.title}
            </h3>
            <p className="mt-0.5 font-mono-ui text-[0.75rem] text-accent">{p.subtitle}</p>
          </div>
          <a
            href={p.code}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.title} on GitHub`}
            className="shrink-0 rounded-md border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Github width={16} height={16} />
          </a>
        </div>

        <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-muted">{p.blurb}</p>

        <div className="mt-4 font-mono-ui text-[0.72rem] text-accent">
          <span className="text-faint">▸ </span>
          {p.metric}
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <a
          href={p.code}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 font-mono-ui text-[0.78rem] text-ink transition-colors hover:text-accent"
        >
          view source
          <ArrowUpRight width={14} height={14} />
        </a>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="03"
        eyebrow="projects"
        title="Built, broken, fixed — and shipped."
        kicker="Real hardware, real simulation, real results. Every project links to its source."
      />

      {/* Featured — full width stack */}
      <div className="grid gap-6">
        {featured.map((p, i) => (
          <ProjectCard key={p.id} p={p} featured delay={i * 80} />
        ))}
      </div>

      {/* The rest — responsive grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <ProjectCard key={p.id} p={p} delay={(i % 2) * 80} />
        ))}
      </div>

      <Reveal delay={100} className="mt-10 text-center">
        <a
          href="https://github.com/GauthamCodes?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost"
        >
          <Cpu width={15} height={15} />
          more on github
          <ArrowUpRight width={14} height={14} />
        </a>
      </Reveal>
    </section>
  )
}
