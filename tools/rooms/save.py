"""Saves a finished room as the site's picture: python3 tools/rooms/save.py <room.png> <picture.jpg> [grain]. Needs Pillow and numpy.
A trace of grain, even over all colours, keeps a dark wall smooth when browsers' pictures are pressed small."""
import sys, numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float); g = float(sys.argv[3]) if len(sys.argv) > 3 else 0
if g: a += np.random.default_rng(3).normal(0, g, a.shape[:2])[..., None]
Image.fromarray(np.clip(a, 0, 255).round().astype('uint8')).save(sys.argv[2], quality=92, subsampling=0)
