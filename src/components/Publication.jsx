import { publication } from "../data/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"
import { BookOpen, ArrowUpRight } from "./Icons"

export default function Publication() {
  return (
    <section id="publication" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="05"
        eyebrow="publication"
        title="Peer-reviewed, indexed, citable."
      />

      <Reveal>
        <a
          href={publication.url}
          target="_blank"
          rel="noreferrer"
          className="card block p-7 sm:p-9"
        >
          <span className="bracket bracket-tl" />
          <span className="bracket bracket-tr" />
          <span className="bracket bracket-bl" />
          <span className="bracket bracket-br" />

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded border border-accent/40 bg-[var(--accent-soft)] px-2.5 py-1 font-mono-ui text-[0.68rem] uppercase tracking-[0.15em] text-accent">
              <BookOpen width={13} height={13} />
              {publication.venue}
            </span>
            {publication.indexed.map((x) => (
              <span
                key={x}
                className="rounded border border-line px-2.5 py-1 font-mono-ui text-[0.68rem] uppercase tracking-[0.15em] text-muted"
              >
                {x}
              </span>
            ))}
          </div>

          <h3 className="mt-5 max-w-3xl font-display text-[clamp(1.25rem,3vw,1.75rem)] font-semibold leading-snug tracking-tight text-ink">
            “{publication.title}”
          </h3>

          <p className="mt-3 font-mono-ui text-[0.78rem] text-muted">{publication.affiliation}</p>

          <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
            {publication.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-ui text-[0.75rem] text-faint">
              doc_id: <span className="text-accent">{publication.docId}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-ui text-[0.8rem] text-accent">
              read on ieee xplore
              <ArrowUpRight width={14} height={14} />
            </span>
          </div>
        </a>
      </Reveal>
    </section>
  )
}
