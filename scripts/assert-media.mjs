// assert-media.mjs — mechanical R15 enforcement, run before every build
// (`npm run build` = assert → astro build). Fails the build if:
//   1. any .mp4 under public/ that is not an H.264 fallback sitting beside
//      a same-name .webm (WebM/VP9 stays the primary format)
//   2. any file under public/media exceeds 3 MB     (R15 budget)
//   3. any .webm lacks a sibling <name>-poster.jpg  (poster required)
import { readdirSync, statSync } from "node:fs"
import { join, extname, dirname, basename } from "node:path"

const LIMIT = 3 * 1024 * 1024
const failures = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) {
      walk(p)
      continue
    }
    const ext = extname(name).toLowerCase()
    if (ext === ".mp4") {
      const twin = join(dirname(p), basename(p, ".mp4") + ".webm")
      try {
        statSync(twin)
      } catch {
        failures.push(`stray .mp4 in public/: ${p} — an .mp4 is only allowed as a fallback beside a same-name .webm`)
      }
    }
    if (p.includes("media") && st.size > LIMIT) {
      failures.push(`${p} is ${(st.size / 1048576).toFixed(2)} MB — R15 cap is 3 MB`)
    }
    if (ext === ".webm") {
      const poster = join(dirname(p), basename(p, ".webm") + "-poster.jpg")
      try {
        statSync(poster)
      } catch {
        failures.push(`${p} has no sibling poster (${poster}) — R15 requires one`)
      }
    }
  }
}

walk("public")

if (failures.length) {
  console.error("MEDIA BUDGET VIOLATIONS (R15) — build refused:\n")
  for (const f of failures) console.error("  ✗ " + f)
  process.exit(1)
}
console.log("assert-media: public/ clean — R15 budgets hold")
