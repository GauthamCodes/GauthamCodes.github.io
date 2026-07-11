import { profile, bootSequence, ticker } from "../data/content"
import { useRotatingText, useTypewriter, useInView } from "../lib/hooks"
import { ArrowDown, Github, Linkedin, FileText, BookOpen, MapPin } from "./Icons"

const KIND_CLASS = {
  cmd: "t-cmd",
  dim: "t-dim",
  info: "t-info",
  ok: "t-ok",
  accent: "t-accent",
}

function Terminal() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const { done, current, finished } = useTypewriter(bootSequence, inView)

  return (
    <div ref={ref} className="terminal w-full" aria-label="Simulated ROS 2 launch sequence">
      <div className="terminal-bar">
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="ml-2 font-mono-ui text-[0.7rem] tracking-wide text-faint">
          gautham@robot:~/ros2_ws
        </span>
      </div>
      <div className="terminal-body" aria-hidden="true">
        {done.map((l, i) => (
          <div key={i} className={KIND_CLASS[l.kind]}>
            {l.text}
          </div>
        ))}
        {current && (
          <div className={KIND_CLASS[current.kind]}>
            {current.text}
            <span className="cursor-blink ml-0.5" />
          </div>
        )}
        {finished && (
          <div>
            <span className="t-cmd">$ </span>
            <span className="cursor-blink ml-0.5" />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const tagline = useRotatingText(profile.taglines)

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center px-5 pt-24 pb-16 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* ── Left: identity ── */}
        <div>
          <p className="font-mono-ui text-sm text-accent">
            <span className="text-faint">$</span> initializing…&nbsp; hello, I&apos;m
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,5rem)] font-bold leading-[0.98] tracking-tight text-ink">
            Gautham
            <br />
            Anil<span className="text-accent">.</span>
          </h1>

          <p className="mt-5 font-mono-ui text-[clamp(0.95rem,2vw,1.15rem)] font-medium text-accent">
            {profile.title}
          </p>

          {/* Rotating tagline — fixed height so the swap doesn't reflow */}
          <p key={tagline} className="reveal is-visible mt-3 min-h-[3.5rem] max-w-xl text-lg leading-relaxed text-muted">
            {tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              view projects
              <ArrowDown width={15} height={15} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Github width={15} height={15} />
              github
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Linkedin width={15} height={15} />
              linkedin
            </a>
            <a href={profile.resumeUrl} download className="btn btn-ghost">
              <FileText width={15} height={15} />
              resume
            </a>
            <a href={profile.ieee} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <BookOpen width={15} height={15} />
              ieee paper
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-ui text-[0.78rem] text-faint">
            <span className="inline-flex items-center gap-2">
              <MapPin width={14} height={14} className="text-accent" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              {profile.availability}
            </span>
          </div>
        </div>

        {/* ── Right: terminal ── */}
        <Terminal />
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-faint transition-colors hover:text-accent md:block"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="bob" />
      </a>
    </section>
  )
}

/* System-status ticker — sits directly under the hero. */
export function Ticker() {
  const doubled = [...ticker, ...ticker]
  return (
    <div className="marquee-mask border-y border-line py-3" aria-hidden="true">
      <div className="marquee">
        {doubled.map((w, i) => (
          <span key={i} className="mx-5 inline-flex items-center gap-5 font-mono-ui text-[0.72rem] tracking-[0.18em] text-faint">
            {w}
            <span className="text-accent/60">▮</span>
          </span>
        ))}
      </div>
    </div>
  )
}
