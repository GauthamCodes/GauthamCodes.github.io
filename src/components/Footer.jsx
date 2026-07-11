import { profile, socials } from "../data/content"
import { iconFor } from "./Icons"

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-tight text-ink">
            {profile.name}
          </p>
          <p className="mt-0.5 font-mono-ui text-[0.72rem] text-faint">Robotics Engineer</p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => {
            const Icon = iconFor(s.label)
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon width={16} height={16} />
              </a>
            )
          })}
        </div>

        <p className="font-mono-ui text-[0.68rem] text-faint">
          <span className="text-accent">$</span> shutdown -h now&nbsp;·&nbsp;© {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
