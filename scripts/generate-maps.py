"""generate-maps.py — static OpenStreetMap images for /experience + /education.

No iframes, no embeds (R-rule): fetches raster tiles from the OSM tile server,
stitches them into an ~800x500 PNG centered on each place, overlays a --signal
location dot, and writes to public/media/maps/. Attribution ("© OpenStreetMap
contributors") is rendered in each figure's caption by the page, per the OSM
tile-usage policy. Low volume (~20 tiles, one-time) with a descriptive UA.

Coordinates verified via web search (source URLs beside each entry).
Run:  python scripts/generate-maps.py
"""
import io, math, os, time, urllib.request
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
OUT = "public/media/maps"
os.makedirs(OUT, exist_ok=True)

W, H = 800, 500
TILE = 256
SIGNAL = (232, 73, 15)
UA = "gauthamcodes.github.io static-map builder (one-time, contact gauthamanil888@gmail.com)"

PLACES = [
    # name,              lat,       lon,       zoom, outfile
    # URSC — en.wikipedia.org/wiki/U._R._Rao_Satellite_Centre (12°57′34″N 77°39′17″E)
    ("ursc",      12.9595, 77.6546, 15, "ursc.png"),
    # Amritapuri campus — en.wikipedia.org/wiki/Amritapuri (9°05′23″N 76°29′09″E)
    ("amritapuri", 9.0897, 76.4859, 15, "amritapuri.png"),
    # Evolve Robotics, Vellayil/Nadakkave, Kozhikode — evolveroboticsindia.com/contact-us
    ("evolve",    11.2670, 75.7815, 15, "evolve.png"),
    # Loyola School, Sreekariyam — findlatitudeandlongitude.com (8°32′31″N 76°54′41″E)
    ("loyola",     8.5420, 76.9115, 15, "loyola.png"),
]

def deg2px(lat, lon, z):
    n = 2 ** z
    x = (lon + 180.0) / 360.0 * n * TILE
    lat_r = math.radians(lat)
    y = (1.0 - math.asinh(math.tan(lat_r)) / math.pi) / 2.0 * n * TILE
    return x, y

def fetch_tile(z, x, y):
    url = f"https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return Image.open(io.BytesIO(r.read())).convert("RGB")

for name, lat, lon, z, outfile in PLACES:
    cx, cy = deg2px(lat, lon, z)
    left, top = cx - W / 2, cy - H / 2
    canvas = Image.new("RGB", (W, H), (240, 240, 236))
    tx0, tx1 = int(left // TILE), int((left + W) // TILE)
    ty0, ty1 = int(top // TILE), int((top + H) // TILE)
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            try:
                tile = fetch_tile(z, tx, ty)
            except Exception as e:
                print(f"  tile {z}/{tx}/{ty} failed: {e}")
                continue
            canvas.paste(tile, (int(tx * TILE - left), int(ty * TILE - top)))
            time.sleep(0.12)  # be polite to the tile server
    # signal location dot at center
    d = ImageDraw.Draw(canvas, "RGBA")
    r_out = 13
    d.ellipse([W/2 - r_out, H/2 - r_out, W/2 + r_out, H/2 + r_out],
              fill=(232, 73, 15, 60))
    r_in = 6
    d.ellipse([W/2 - r_in, H/2 - r_in, W/2 + r_in, H/2 + r_in],
              fill=SIGNAL, outline=(255, 255, 255), width=2)
    # Map tiles have a limited palette; quantize to a 256-color PNG to cut
    # weight ~50-60% (keeps .png refs; below-fold + lazy, so this is polish).
    out_path = os.path.join(OUT, outfile)
    canvas.convert("P", palette=Image.ADAPTIVE, colors=256).save(out_path, "PNG", optimize=True)
    print(f"{outfile}: {W}x{H}  ({os.path.getsize(out_path)//1024} KB)")
