import { useEffect, useRef, useState } from "react"

/* Fire once when an element scrolls into view. */
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.unobserve(el)
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px", ...options }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return [ref, inView]
}

/* Count from 0 → target, easing out, but only once `active` is true. */
export function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0)
  const raf = useRef(0)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target)
      return
    }
    let start
    const tick = (t) => {
      if (start === undefined) start = t
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, active, duration])

  return value
}

/* Cycle through a list of phrases on an interval (hero tagline). */
export function useRotatingText(words, interval = 5000) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (words.length <= 1) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words, interval])
  return words[index]
}

/**
 * Terminal typewriter. Types `lines` (array of {text, kind}) character by
 * character once `active` is true. Returns { done: [...], current, cursorLine }.
 *  · done       — fully-typed lines
 *  · current    — the line currently being typed (partial text)
 *  · finished   — true when everything has been typed
 * Respects prefers-reduced-motion by rendering everything instantly.
 */
export function useTypewriter(lines, active, { charDelay = 14, lineDelay = 160 } = {}) {
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
    if (!active || reduced) return
    if (lineIdx >= lines.length) return

    const line = lines[lineIdx]
    if (charIdx < line.text.length) {
      // Commands "type" slower than log output streams.
      const speed = line.kind === "cmd" ? charDelay * 2.2 : charDelay
      const id = setTimeout(() => setCharIdx((c) => c + 1), speed)
      return () => clearTimeout(id)
    }
    const id = setTimeout(() => {
      setLineIdx((l) => l + 1)
      setCharIdx(0)
    }, lineDelay)
    return () => clearTimeout(id)
  }, [active, reduced, lineIdx, charIdx, lines, charDelay, lineDelay])

  if (reduced || !active) {
    return reduced
      ? { done: lines, current: null, finished: true }
      : { done: [], current: null, finished: false }
  }

  return {
    done: lines.slice(0, lineIdx),
    current:
      lineIdx < lines.length
        ? { ...lines[lineIdx], text: lines[lineIdx].text.slice(0, charIdx) }
        : null,
    finished: lineIdx >= lines.length,
  }
}
