"""Brings the models and textures the three rooms are furnished with, all from polyhaven.com and free to use for anything (CC0): python3 tools/rooms/fetch.py <folder>"""
import json, os, sys, concurrent.futures as cf
from urllib.request import Request, urlopen
MODELS = 'Sofa_01 antique_ceramic_vase_01 side_table_tall_01 brass_vase_01 modern_wooden_cabinet mid_century_lounge_chair ceramic_vase_04 wooden_bowl_01'.split()
TEXTURES = 'herringbone_parquet wood_floor rough_linen curly_teddy_natural floral_jacquard'.split()
def get(u):
    with urlopen(Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=90) as r: return r.read()
def files(k, model):
    j = json.loads(get(f'https://api.polyhaven.com/files/{k}'))
    if model:
        g = j['gltf']['2k']['gltf']; return [(g['url'], f'm/{k}/{k}.gltf')] + [(i['url'], f'm/{k}/{r}') for r, i in g['include'].items()]
    return [(j[a]['2k']['jpg']['url'], f't/{k}_{b}.jpg') for a, b in (('Diffuse', 'diff'), ('nor_gl', 'nor'), ('Rough', 'rough')) if a in j]
def save(job):
    u, p = job[0], os.path.realpath(os.path.join(TO, job[1])); assert p.startswith(TO + os.sep)   # nothing lands outside the folder
    if not os.path.exists(p): os.makedirs(os.path.dirname(p), exist_ok=True); d = get(u); open(p, 'wb').write(d)
TO = os.path.realpath(sys.argv[1])
with cf.ThreadPoolExecutor(6) as e:
    jobs = [f for l in e.map(lambda a: files(*a), [(k, True) for k in MODELS] + [(k, False) for k in TEXTURES]) for f in l]; list(e.map(save, jobs))
print(len(jobs), 'files in', TO)
