import Reveal from "./Reveal"

/** Consistent mono eyebrow + display heading at the top of each section.
    eyebrow renders as:  // 03 — PROJECTS ───── */
export default function SectionHeading({ index, eyebrow, title, kicker }) {
  return (
    <div className="mb-14 max-w-2xl">
      <Reveal>
        <span className="eyebrow">
          <span className="text-faint">{"//"}</span> {index} — {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-tight text-ink">
          {title}
        </h2>
      </Reveal>
      {kicker && (
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-muted">{kicker}</p>
        </Reveal>
      )}
    </div>
  )
}
