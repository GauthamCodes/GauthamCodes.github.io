import { about, stats } from "../data/content"
import { useCountUp, useInView } from "../lib/hooks"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

function Stat({ value, suffix, label, active, delay }) {
  const n = useCountUp(value, active)
  return (
    <Reveal delay={delay} className="panel px-5 py-4">
      <div className="font-mono-ui text-3xl font-bold text-accent">
        {n}
        {suffix}
      </div>
      <div className="mt-1 text-[0.82rem] leading-snug text-muted">{label}</div>
    </Reveal>
  )
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading index="01" eyebrow="about" title={about.heading} />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 90} as="p" className="text-[1.02rem] leading-relaxed text-muted">
              {p}
            </Reveal>
          ))}
        </div>

        {/* Spec sheet */}
        <Reveal delay={150}>
          <div className="panel p-6">
            <div className="mb-4 font-mono-ui text-[0.72rem] uppercase tracking-[0.2em] text-faint">
              {"// spec_sheet"}
            </div>
            <dl className="space-y-3.5">
              {about.facts.map((f) => (
                <div key={f.k} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <dt className="font-mono-ui text-[0.75rem] text-faint">{f.k}</dt>
                  <dd className="text-right text-[0.88rem] font-medium text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* Counters */}
      <div ref={ref} className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Stat key={s.label} {...s} active={inView} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}
