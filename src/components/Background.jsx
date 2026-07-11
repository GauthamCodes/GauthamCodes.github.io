import { useEffect } from "react"

/**
 * Fixed, full-screen engineered backdrop:
 *  · blueprint grid (coarse + fine) with edge vignette
 *  · a soft cyan bloom anchoring the hero
 *  · a faint cursor spotlight
 *  · one slow scanline drifting down the page
 *  · fine grain so the dark never bands
 * Purely decorative — everything sits behind the app (z-index < 0).
 */
export default function Background() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`)
        document.documentElement.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`)
      })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="blueprint" aria-hidden="true" />
      <div className="bloom" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
