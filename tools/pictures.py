#!/usr/bin/env python3
"""Makes the light copies of the site's pictures (needs Pillow). Run it after adding pictures to public/site/i:
     python3 tools/pictures.py public/site/i
   i/m = for phones, i/l = for computers, i/t = thumbnails, which show first and fill the row of works on the visit page.
   A picture without light copies still works: the page falls back to the original.
   Only pictures without copies are touched. To make one again, give it a new name: browsers keep the old one for a month.
   i/scene holds whole screens (the garden, a work under its own light, the picture a shared link shows). They are used as they are."""
import os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
D = sys.argv[1]
SKIP = ('p-', 'marble-', 'nail')  # used as they are
SCENE = {'home-old-tall': 1500, 'home-modern-tall': 1500, 'home-night-tall': 1500, 'home-old-wide': 1700, 'home-modern-wide': 1700, 'home-night-wide': 1700, 'hall-empty': 1650}  # these fill a whole screen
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
    return n, os.path.getsize(os.path.join(D, f)) // 1024, out('m', SCENE.get(n, 1500 if wide else 1000), 88 if n.startswith('home-night') else 68, 200 if n in SCENE else 120), out('l', 0, 90 if n.startswith('home-') else 82), 0 if n in SCENE else out('t', 180, 50), im.width / im.height, im.width
for k in 'mlt': os.makedirs(os.path.join(D, k), exist_ok=True)
new = lambda f: not any(os.path.exists(os.path.join(D, k, os.path.splitext(f)[0] + '.webp')) for k in 'ml')
F = [f for f in sorted(os.listdir(D)) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')) and not f.startswith(SKIP) and new(f)]
if not F: print('Every picture has its light copies.')
with ThreadPoolExecutor(4) as x:
    for r in x.map(one, F): print('%-18s %4d KB -> phone %3d, computer %3d, thumbnail %d   ratio:%.3f,px:%d' % r)
