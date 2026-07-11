import { useEffect, useState } from "react"
import { profile } from "../data/content"
import { Menu, Close, FileText } from "./Icons"

const LINKS = [
  { id: "about", label: "about", n: "01" },
  { id: "skills", label: "skills", n: "02" },
  { id: "projects", label: "projects", n: "03" },
  { id: "experience", label: "experience", n: "04" },
  { id: "publication", label: "publication", n: "05" },
  { id: "contact", label: "contact", n: "06" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Highlight the nav link for whichever section is centered in the viewport.
  useEffect(() => {
    const ids = ["home", ...LINKS.map((l) => l.id)]
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-base/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand — terminal-style */}
        <a href="#home" className="font-mono-ui text-sm font-medium tracking-tight text-ink">
          <span className="text-accent">~/</span>gautham
          <span className="cursor-blink ml-1" aria-hidden="true" style={{ height: "0.9em" }} />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-md px-3 py-1.5 font-mono-ui text-[0.8rem] transition-colors duration-300 ${
                  active === l.id ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                <span className="text-faint">{l.n}.</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download
            className="btn btn-primary hidden !px-4 !py-2 !text-[0.8rem] lg:inline-flex"
          >
            <FileText width={15} height={15} />
            resume
          </a>
          <button
            className="grid h-9 w-9 place-items-center rounded-md text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-line bg-base/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 font-mono-ui text-sm text-muted transition-colors hover:bg-white/5 hover:text-accent"
                >
                  <span className="text-faint">{l.n}.</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li className="px-3 pt-2 pb-3">
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full justify-center"
              >
                <FileText width={15} height={15} />
                download resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
