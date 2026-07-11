import { profile, socials } from "../data/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"
import { Mail, Phone, MapPin, ArrowUpRight, iconFor } from "./Icons"

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="06"
        eyebrow="contact"
        title="Let's build something real."
        kicker="Looking for a robotics engineer who ships hardware and software? My inbox is open — and I relocate."
      />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Primary channel */}
        <Reveal className="card p-7 sm:p-9">
          <span className="bracket bracket-tl" />
          <span className="bracket bracket-tr" />
          <span className="bracket bracket-bl" />
          <span className="bracket bracket-br" />

          <div className="font-mono-ui text-[0.72rem] uppercase tracking-[0.2em] text-faint">
            {"// open_channel"}
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="mt-4 block break-all font-display text-[clamp(1.2rem,3.2vw,1.9rem)] font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            {profile.email}
          </a>

          <div className="mt-6 space-y-3 font-mono-ui text-[0.82rem] text-muted">
            <div className="flex items-center gap-3">
              <Phone width={15} height={15} className="text-accent" />
              <a href={profile.phoneHref} className="transition-colors hover:text-accent">
                {profile.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin width={15} height={15} className="text-accent" />
              {profile.location}
            </div>
            <div className="flex items-center gap-3">
              <span className="status-dot ml-0.5" />
              {profile.availability}
            </div>
          </div>

          <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8">
            <Mail width={15} height={15} />
            send a message
          </a>
        </Reveal>

        {/* Socials */}
        <div className="flex flex-col gap-4">
          {socials.map((s, i) => {
            const Icon = iconFor(s.label)
            return (
              <Reveal key={s.label} delay={i * 70}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card flex items-center justify-between gap-4 p-5"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 place-items-center rounded-md border border-line text-accent">
                      <Icon width={17} height={17} />
                    </span>
                    <span>
                      <span className="block text-[0.9rem] font-medium text-ink">{s.label}</span>
                      <span className="block font-mono-ui text-[0.72rem] text-faint">{s.handle}</span>
                    </span>
                  </span>
                  <ArrowUpRight width={16} height={16} className="text-faint" />
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
