import { timeline } from "../data/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="04"
        eyebrow="experience"
        title="From classroom to mission control."
        kicker="Three internships across the robotics spectrum — space missions, simulation platforms, and bare-metal firmware."
      />

      <ol className="relative ml-1 space-y-10">
        <span className="timeline-rail" aria-hidden="true" />
        {timeline.map((t, i) => (
          <li key={t.role} className="relative pl-10">
            <span className="timeline-node" aria-hidden="true" />
            <Reveal delay={i * 70}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono-ui text-[0.72rem] tracking-[0.15em] text-accent">
                  {t.when}
                </span>
                {t.kind === "education" && (
                  <span className="rounded border border-line px-1.5 py-0.5 font-mono-ui text-[0.62rem] uppercase tracking-wider text-faint">
                    education
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink">
                {t.role}
              </h3>
              <p className="mt-0.5 font-mono-ui text-[0.8rem] text-muted">{t.org}</p>
              <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-muted">{t.detail}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {t.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
