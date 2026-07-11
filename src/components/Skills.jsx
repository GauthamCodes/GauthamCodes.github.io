import { skills } from "../data/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="02"
        eyebrow="skills"
        title="The stack, from silicon to behavior."
        kicker="Every layer of a robot — mechanism, board, firmware, middleware, perception, behavior."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 4) * 70} className="card p-5">
            <span className="bracket bracket-tl" />
            <span className="bracket bracket-tr" />
            <span className="bracket bracket-bl" />
            <span className="bracket bracket-br" />

            <h3 className="font-mono-ui text-[0.72rem] font-medium uppercase tracking-[0.18em] text-accent">
              {s.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
