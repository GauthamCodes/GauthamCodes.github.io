"""generate-brand.py — og.png (1200x630, spec §7) + favicon set.
Reads fonts from node_modules/@fontsource (woff2 → temp ttf via fontTools)
and the robot photo from public/media (pipeline output). Writes to public/.
Run:  python scripts/generate-brand.py
"""
import os, tempfile
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

PAPER = (237, 239, 234)
INK = (22, 24, 26)
INK_SOFT = (92, 98, 94)
SIGNAL = (232, 73, 15)
GRID = (22, 24, 26, 10)  # ~4% ink

def ttf_from_woff2(rel):
    src = os.path.join("node_modules", "@fontsource", rel)
    font = TTFont(src)
    font.flavor = None
    out = tempfile.mktemp(suffix=".ttf")
    font.save(out)
    return out

from PIL import ImageFont
schibsted = ttf_from_woff2("schibsted-grotesk/files/schibsted-grotesk-latin-700-normal.woff2")
plex = ttf_from_woff2("ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2")

# ── og.png ────────────────────────────────────────────────────────────────
W, H = 1200, 630
img = Image.new("RGB", (W, H), PAPER)
grid_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(grid_layer)
for x in range(0, W, 24):
    gd.line([(x, 0), (x, H)], fill=GRID, width=1)
for y in range(0, H, 24):
    gd.line([(0, y), (W, y)], fill=GRID, width=1)
img = Image.alpha_composite(img.convert("RGBA"), grid_layer).convert("RGB")
d = ImageDraw.Draw(img)

# Right: robot photo (PAAMB assembled chain — most legible at card size),
# center-cropped into a bordered vertical panel.
photo = Image.open("public/media/paamb/final-assembly.jpeg")
box_w, box_h = 430, 486
# Zoom past cover-fit so we can crop to the robot (lower half of frame)
# and leave the meeting-room background out entirely.
pr = max(box_w / photo.width, box_h / photo.height) * 1.45
photo = photo.resize((round(photo.width * pr), round(photo.height * pr)), Image.LANCZOS)
left = (photo.width - box_w) // 2
top = round((photo.height - box_h) * 0.72)  # bias down: robot, not the room
photo = photo.crop((left, top, left + box_w, top + box_h))
px, py = 698, 72
img.paste(photo, (px, py))
d.rectangle([px - 1, py - 1, px + box_w, py + box_h], outline=INK, width=2)

# Left: name in display type + mono strap
name_f = ImageFont.truetype(schibsted, 108)
d.text((70, 150), "GAUTHAM", font=name_f, fill=INK)
d.text((70, 262), "ANIL", font=name_f, fill=INK)

role_f = ImageFont.truetype(plex, 27)
d.text((72, 428), "ROBOTICS SOFTWARE ENGINEER", font=role_f, fill=INK_SOFT)

strap_f = ImageFont.truetype(plex, 24)
d.rectangle([72, 496, 86, 510], fill=SIGNAL)  # the one signal accent
d.text((102, 492), "ROS 2 · EMBEDDED · COMPUTER VISION", font=strap_f, fill=INK)
d.text((102, 528), "· REAL HARDWARE", font=strap_f, fill=INK)

img.save("public/og.png", "PNG", optimize=True)
print("og.png", img.size, f"{os.path.getsize('public/og.png')//1024} KB")

# ── favicon set ───────────────────────────────────────────────────────────
def draw_mark(size):
    """Robot-head mark: paper rounded square, ink arch + antenna dot —
    the same geometry as the inline SVG, scaled."""
    s = size / 100
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    dr.rounded_rectangle([0, 0, size - 1, size - 1], radius=18 * s, fill=PAPER)
    wline = max(2, round(8 * s))
    # arch: two verticals + half-circle top (M30 68 V42 a20,20 0 0 1 40 0 V68).
    # PIL arc width grows inward from the bbox, so the bbox uses the OUTER
    # radius (20 + stroke/2) to center the stroke on the r=20 path.
    dr.line([(30 * s, 68 * s), (30 * s, 42 * s)], fill=INK, width=wline)
    dr.line([(70 * s, 68 * s), (70 * s, 42 * s)], fill=INK, width=wline)
    ro = 20 * s + wline / 2
    dr.arc([50 * s - ro, 42 * s - ro, 50 * s + ro, 42 * s + ro], 180, 360, fill=INK, width=wline)
    r = 7 * s
    dr.ellipse([50 * s - r, 30 * s - r, 50 * s + r, 30 * s + r], fill=INK)
    return im

draw_mark(180).save("public/apple-touch-icon.png", "PNG")
ico_sizes = [16, 32, 48]
frames = [draw_mark(s).convert("RGBA") for s in ico_sizes]
frames[-1].save("public/favicon.ico", sizes=[(s, s) for s in ico_sizes], append_images=frames[:-1])
print("apple-touch-icon.png + favicon.ico written")

svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<rect width="100" height="100" rx="18" fill="#EDEFEA"/>'
    "<path d='M30 68 V42 a20 20 0 0 1 40 0 v26' fill='none' stroke='#16181A' stroke-width='8' stroke-linecap='round'/>"
    '<circle cx="50" cy="30" r="7" fill="#16181A"/></svg>'
)
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("favicon.svg written")
