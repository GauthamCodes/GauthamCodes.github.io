"""subset-fonts.py — subset the self-hosted @fontsource woff2 files to the
glyphs the site actually uses (R16 LCP work, spec §8 Phase 5).

Glyph set = every character in the built dist/*.html text (so nothing used
can be stripped) + a safety margin of ASCII + the site's symbol set.
Outputs to public/fonts/; @font-face rules live in tokens.css.
Re-run after adding content with new characters (build asserts nothing).
"""
import glob, html, os, re, string, sys
from fontTools import subset
from fontTools.ttLib import TTFont

sys.stdout.reconfigure(encoding="utf-8")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

# 1 — collect every character that appears in built page text
chars = set()
for f in glob.glob("dist/**/*.html", recursive=True):
    raw = open(f, encoding="utf-8").read()
    raw = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", raw)
    text = html.unescape(re.sub(r"<[^>]+>", " ", raw))
    chars.update(text)

# Safety margin: full printable ASCII + the design system's symbol set
SYMBOLS = "·↗↓→←×—–‑''\"\"…°●§↑"
chars.update(string.printable, SYMBOLS)
chars = {c for c in chars if not c.isspace() or c == " "}
text_arg = "".join(sorted(chars))
print(f"glyph set: {len(chars)} unique characters")

FONTS = [
    ("schibsted-grotesk/files/schibsted-grotesk-latin-700-normal.woff2", "schibsted-700.woff2"),
    ("inter/files/inter-latin-400-normal.woff2", "inter-400.woff2"),
    ("inter/files/inter-latin-500-normal.woff2", "inter-500.woff2"),
    ("ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", "plex-mono-400.woff2"),
    ("ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", "plex-mono-500.woff2"),
]

os.makedirs("public/fonts", exist_ok=True)
CHECK = "·↗↓→×—–"  # the symbols the site visibly renders

for src_rel, out_name in FONTS:
    src = os.path.join("node_modules", "@fontsource", src_rel)
    out = os.path.join("public", "fonts", out_name)
    before = os.path.getsize(src)

    args = [src, f"--text={text_arg}", "--flavor=woff2",
            f"--output-file={out}", "--layout-features=*", "--no-hinting"]
    subset.main(args)

    after = os.path.getsize(out)
    # verify: which of the site's symbols survive (missing-from-source is
    # reported, not silently ignored)
    cmap = TTFont(out).getBestCmap()
    present = "".join(c for c in CHECK if ord(c) in cmap)
    missing = "".join(c for c in CHECK if ord(c) not in cmap)
    src_cmap = TTFont(src).getBestCmap()
    never_had = "".join(c for c in missing if ord(c) not in src_cmap)
    print(f"{out_name:24} {before//1024:3}KB → {after//1024:3}KB   symbols kept: [{present}]"
          + (f"  not in source font: [{never_had}]" if never_had else ""))
