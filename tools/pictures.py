#!/usr/bin/env python3
"""Makes the light copies of the site's pictures (needs Pillow). Run it after adding pictures to public/site/i:
     python3 tools/pictures.py public/site/i
   i/m = for phones, i/l = for computers, i/t = thumbnails, which load first and give the painted eye its colours.
   A picture without light copies still works: the page falls back to the original."""
import os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
D = sys.argv[1]
SKIP = ('s1', 's2', 's3', 'edge', 'eye', 'plaster', 'palm-', 'sun-', 'p-')
SCENE = {'r-day': 1800, 'r-dusk': 1800, 'r-night': 1800, 'day': 1500, 'court': 1650, 'hall-empty': 1650, 'court-tall': 1125, 'gold-wall': 1650, 'gold-wall-tall': 1125}  # these fill a whole screen
def one(f):
    n = os.path.splitext(f)[0]; im = ImageOps.exif_transpose(Image.open(os.path.join(D, f)))
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    def out(k, side, q, most=0):
        c = im.copy()
        if side: c.thumbnail((side, side), Image.LANCZOS)
        p = os.path.join(D, k, n + '.webp')
        while True:  # very grainy works are pressed a little harder, never below 44
            c.save(p, 'WEBP', quality=q, method=6); kb = os.path.getsize(p) // 1024
            if not most or kb <= most or q <= 44: return kb
            q -= 6
    wide = im.width / im.height > 2.6
    return n, os.path.getsize(os.path.join(D, f)) // 1024, out('m', SCENE.get(n, 1500 if wide else 1000), 68, 120), out('l', 0, 82), 0 if n in SCENE else out('t', 180, 50)
for k in 'mlt': os.makedirs(os.path.join(D, k), exist_ok=True)
F = [f for f in sorted(os.listdir(D)) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')) and not f.startswith(SKIP)]
with ThreadPoolExecutor(4) as x:
    for r in x.map(one, F): print('%-18s %4d KB -> phone %3d, computer %3d, thumbnail %d' % r)
