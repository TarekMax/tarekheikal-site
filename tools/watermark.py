#!/usr/bin/env python3
"""Put ONE consistent watermark on every gallery photo.

The photos now on the site already carry a burned-in "Tarek Heikal Photography"
signature in different corners and sizes, so they cannot be unified in place.
Run this on the CLEAN originals (without any watermark, e.g. from G:\\ARTY):

    pip install pillow
    python3 tools/watermark.py --logo signature.png --src clean_originals/ --site gallery/photos

  --logo   your signature as a transparent PNG (white text works best)
  --src    folder of clean originals, named like the site files (top-01.jpg, y2025-07.jpg ...)
  --site   the gallery/photos folder of this repo; writes full/ (1800 px) and thumb/ (640 px)

Every photo gets the logo in the same place (bottom-right corner), at the same
relative size (22% of the photo's short side) and the same opacity (85%).
"""
import argparse, pathlib
from PIL import Image, ImageOps

ap = argparse.ArgumentParser()
ap.add_argument("--logo", required=True)
ap.add_argument("--src", required=True)
ap.add_argument("--site", required=True)
ap.add_argument("--size", type=float, default=0.22, help="logo width as a share of the photo's short side")
ap.add_argument("--margin", type=float, default=0.035, help="gap from the edges as a share of the short side")
ap.add_argument("--opacity", type=float, default=0.85)
a = ap.parse_args()

logo0 = Image.open(a.logo).convert("RGBA")
src, site = pathlib.Path(a.src), pathlib.Path(a.site)
(site / "full").mkdir(parents=True, exist_ok=True)
(site / "thumb").mkdir(parents=True, exist_ok=True)

def mark(im):
    im = im.convert("RGB")
    s = min(im.size)
    w = max(1, int(s * a.size))
    lg = logo0.resize((w, max(1, int(logo0.height * w / logo0.width))), Image.LANCZOS)
    if a.opacity < 1:
        alpha = lg.getchannel("A").point(lambda v: int(v * a.opacity))
        lg.putalpha(alpha)
    m = int(s * a.margin)
    im.paste(lg, (im.width - lg.width - m, im.height - lg.height - m), lg)
    return im

n = 0
for f in sorted(src.iterdir()):
    if f.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
        continue
    im = ImageOps.exif_transpose(Image.open(f))
    full = im.copy(); full.thumbnail((1800, 1800), Image.LANCZOS)
    mark(full).save(site / "full" / (f.stem + ".jpg"), quality=86, progressive=True)
    th = im.copy(); th.thumbnail((640, 640), Image.LANCZOS)
    mark(th).save(site / "thumb" / (f.stem + ".jpg"), quality=80, progressive=True)
    n += 1
print(f"watermarked {n} photos")
