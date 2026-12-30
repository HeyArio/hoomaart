#!/usr/bin/env python3
"""Draws the wall of names and the name of an evening, such as «شب نخست», from the outlines of Sahel, with long strokes (kashida).
   Needs fonttools, brotli, uharfbuzz and Pillow. Change the names below, then run it from the project folder:
     python3 tools/names.py
   It writes public/site/i/names-<id>.svg and sign-<id>.svg; an evening shows them when evenings.js gives it
     letters:{names:'/site/i/names-<id>.svg',sign:'/site/i/sign-<id>.svg'}
   Without them the page writes the names in plain large letters, so a new evening never has to wait for this.

   A name is written with | where its long stroke goes, between two letters that join: 'محمد احص|ایی'. Every name is drawn to the
   same width, so all are equally large. Order: by family name. The spelling here and in evenings.js must be the artist's own.
   air: a little more room above a line, move: a dot that would read as part of the next line, moved sideways.
   At the end it says how close two lines come; below 1 they touch, so give that line some air."""
import io, math, os, re
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw
Z = '\u200c'
EVENINGS = {
    'first': dict(sign='نخست', air={6: 3.6, 10: 2.4}, move={5: -7}, names=[
        'محمد احص|ایی', 'حمید پازوک|ی', f'محبوبه خان{Z}بابای|ی', 'پارمیس خوش|نویس', 'س|وده داود', 'باب|ک سلیمانی', f'ق|درت{Z}الله عاقلی',
        f'مهس|ا عرب{Z}زاده', 'احسان گرمس|یری', f'پیمان مه|دی{Z}زاده', 'شیرین میرجمال|ی', 'هی|چا']),
}
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'site')
WIDE, SIZE, STEP = 350, 45, 45.3        # the wall is 350 units wide, the letters are 45 high, and the lines are 45.3 apart
LIGHT, GOLD = '#f3f1ea', '#d0a857'
_f = TTFont(os.path.join(SITE, 'lib', 'Sahel-VF.woff2')); _f.flavor = None
_b = io.BytesIO(); _f.save(_b); _face = hb.Face(_b.getvalue()); UPEM = _face.upem
TAT = _f.getBestCmap()[0x640]; TATGID = _f.getGlyphID(TAT)
OVER = 14                               # how far a stroke runs into its letters
_fonts = {}


# ---- letters as outlines
def font(w):
    if w not in _fonts:
        ft = hb.Font(_face); ft.set_variations({'wght': w}); _fonts[w] = ft
    return _fonts[w]

def outline(ft, gid):
    segs = []
    df = hb.DrawFuncs()
    df.set_move_to_func(lambda x, y, d: d.append(('M', x, y)))
    df.set_line_to_func(lambda x, y, d: d.append(('L', x, y)))
    df.set_quadratic_to_func(lambda a, b, x, y, d: d.append(('Q', a, b, x, y)))
    df.set_cubic_to_func(lambda a, b, c, e, x, y, d: d.append(('C', a, b, c, e, x, y)))
    df.set_close_path_func(lambda d: d.append(('Z',)))
    ft.draw_glyph(gid, df, segs); return segs

def shape(text, w, feats=None):
    ft = font(w); buf = hb.Buffer(); buf.add_str(text); buf.direction = 'rtl'; buf.script = 'Arab'; buf.language = 'fa'
    hb.shape(ft, buf, feats or {}); return ft, list(zip(buf.glyph_infos, buf.glyph_positions))

def pts(seg): return [(seg[i], seg[i+1]) for i in range(1, len(seg), 2)]

def bounds(segs):
    # exact enough: flatten the curves
    xs, ys = [], []; cur = (0, 0)
    for s in segs:
        if s[0] in 'ML': cur = (s[1], s[2]); xs.append(cur[0]); ys.append(cur[1])
        elif s[0] == 'Q':
            (a, b), (x, y) = pts(s)
            for i in range(1, 13):
                t = i/12; u = 1-t; xs.append(u*u*cur[0]+2*u*t*a+t*t*x); ys.append(u*u*cur[1]+2*u*t*b+t*t*y)
            cur = (x, y)
        elif s[0] == 'C':
            (a, b), (c, d), (x, y) = pts(s)
            for i in range(1, 17):
                t = i/16; u = 1-t; xs.append(u**3*cur[0]+3*u*u*t*a+3*u*t*t*c+t**3*x); ys.append(u**3*cur[1]+3*u*u*t*b+3*u*t*t*d+t**3*y)
            cur = (x, y)
    return min(xs), max(xs), min(ys), max(ys)

def contours(segs):
    r = []
    for s in segs:
        if s[0] == 'M': r.append([])
        r[-1].append(s)
    return r

def isdot(c):
    a, b, y0, y1 = bounds(c); return b-a < 330 and y1-y0 < 330 and len([s for s in c if s[0] != 'Z']) <= 9 and all(s[0] in 'MLZ' for s in c)

def area(segs):
    a = 0; p = [(s[-2], s[-1]) for s in segs if s[0] != 'Z']
    for i in range(len(p)): x, y = p[i]; X, Y = p[(i+1) % len(p)]; a += x*Y-X*y
    return a

def reverse(segs):
    p = [s for s in segs if s[0] != 'Z']; out = [('M', p[-1][-2], p[-1][-1])]
    for i in range(len(p)-1, 0, -1):
        s, q = p[i], p[i-1]; X, Y = q[-2], q[-1]
        out.append(('L', X, Y) if s[0] == 'L' else ('C', s[3], s[4], s[1], s[2], X, Y))
    return out+[('Z',)]


# ---- the long stroke
def stroke(x0, x1, top, sag, belly):
    """the long stroke: x0..x1, from 0 to top; sag lowers it in the middle, belly makes it fuller below"""
    L = x1-x0; m = (x0+x1)/2; k = .17*L; o = OVER
    if not sag and not belly: return [('M', x0-o, 0), ('L', x0-o, top), ('L', x1+o, top), ('L', x1+o, 0), ('Z',)]
    t, b = top-sag, -sag-belly
    return [('M', x0-o, 0), ('L', x0-o, top), ('L', x0, top), ('C', x0+k, top, m-k, t, m, t), ('C', m+k, t, x1-k, top, x1, top), ('L', x1+o, top),
            ('L', x1+o, 0), ('L', x1, 0), ('C', x1-k, 0, m+k, b, m, b), ('C', m-k, b, x0+k, 0, x0, 0), ('Z',)]

def flatten(c, n=14):
    out = []; cur = None
    for s in c:
        if s[0] == 'Z': continue
        p = pts(s)
        if s[0] == 'M': cur = p[0]; out.append(cur); continue
        for i in range(1, (1 if s[0] == 'L' else n)+1):
            t = i/n; u = 1-t
            if s[0] == 'L': q = p[0]
            elif s[0] == 'Q': q = (u*u*cur[0]+2*u*t*p[0][0]+t*t*p[1][0], u*u*cur[1]+2*u*t*p[0][1]+t*t*p[1][1])
            else: q = (u**3*cur[0]+3*u*u*t*p[0][0]+3*u*t*t*p[1][0]+t**3*p[2][0], u**3*cur[1]+3*u*u*t*p[0][1]+3*u*t*t*p[1][1]+t**3*p[2][1])
            out.append(q)
        cur = p[-1]
    return out

def foot(cs, j, side, top, tol=5):
    """how far from the joint j a letter's foot stays flat, on its upper and lower edge; side +1: the letter stands right of the stroke"""
    far = []
    for P in cs:
        N = len(P)
        for y0 in (top, 0):
            for i, (x, y) in enumerate(P):
                if abs(x-j) > 34 or abs(y-y0) > tol: continue
                for d in (1, -1):
                    k = i; last = x
                    for _ in range(N):
                        k = (k+d) % N; X, Y = P[k]
                        if abs(Y-y0) > tol or (X-last)*side < -1: break
                        last = X
                    if (last-j)*side > 20: far.append((last-j)*side)
    return max(far) if far else 60

def hang(segs, a, b, sag, belly, top, ease=130):
    """let the stroke a..b down like a line held between two hands. The bend is laid exactly in the corners of the letters on both sides,
    where the pen turns anyway, so between them there is one single arc and no second bend"""
    cs = [flatten(c) for c in contours(segs) if not isdot(c) and not (abs(bounds(c)[0]-(a-OVER)) < 1 and abs(bounds(c)[1]-(b+OVER)) < 1)]
    fl, fr = foot(cs, a, -1, top), foot(cs, b, 1, top); A, B = a-fl-ease, b+fr+ease; e = ease; m = 4/(B-A)
    def S(x):
        d = min(x-A, B-x)
        if d <= 0: return 0
        if d < e: return m*d*d/(2*e)
        t = d-e; return m*e/2+m*(t-t*t/(B-A-2*e))
    def W(y): return 1 if y <= top+40 else max(0, 1-(y-top-40)/420)**2
    def mp(x, y): f = S(x); return x, y-(sag*f)*W(y)-(belly*f if y < top*.5 else 0)*W(y)
    out = []
    for c in contours(segs):
        if isdot(c):
            x0, x1, y0, y1 = bounds(c); f = S((x0+x1)/2)*(sag+belly) if y1 < 0 and a < (x0+x1)/2 < b else 0
            out += [(q[0], *[v for (x, y) in pts(q) for v in (x, y-f)]) if q[0] != 'Z' else q for q in c]; continue
        cur = None; first = (c[0][1], c[0][2]); last = [q for q in c if q[0] != 'Z'][-1]
        if (last[-2], last[-1]) != first: c = [q for q in c if q[0] != 'Z']+[('L', *first), ('Z',)]      # the closing side is drawn too, so it can bend
        for q in c:
            if q[0] == 'Z': out.append(q); continue
            if q[0] == 'M': cur = (q[1], q[2]); out.append(('M', *mp(*cur))); continue
            p = pts(q); xs = [t[0] for t in p+[cur]]; lo, hi = min(xs), max(xs)
            def at(t):
                u = 1-t
                if q[0] == 'L': return cur[0]*u+p[0][0]*t, cur[1]*u+p[0][1]*t
                if q[0] == 'Q': return u*u*cur[0]+2*u*t*p[0][0]+t*t*p[1][0], u*u*cur[1]+2*u*t*p[0][1]+t*t*p[1][1]
                return u**3*cur[0]+3*u*u*t*p[0][0]+3*u*t*t*p[1][0]+t**3*p[2][0], u**3*cur[1]+3*u*u*t*p[0][1]+3*u*t*t*p[1][1]+t**3*p[2][1]
            if hi <= A or lo >= B: out.append(q)
            else:
                if q[0] == 'L' and hi-lo > 1:      # a straight side becomes exact arcs: cut it where the curve changes its rule
                    X0, X1 = cur[0], p[0][0]; T = [0, 1]+[(x-X0)/(X1-X0) for x in (A, A+e, (A+B)/2, B-e, B) if lo < x < hi]; T = sorted(set(T))
                else: T = [i/8 for i in range(9)]
                for t0, t1 in zip(T, T[1:]):
                    P0, P1, Pm = mp(*at(t0)), mp(*at(t1)), mp(*at((t0+t1)/2)); H = (2*Pm[0]-(P0[0]+P1[0])/2, 2*Pm[1]-(P0[1]+P1[1])/2); out.append(('Q', *H, *P1))
            cur = (q[-2], q[-1])
    return out


# ---- a whole name
def layout(text, w, lengths, sag=0, belly=0, wordspace=1.0, feats=None):
    ft, run = shape(text.replace('|', 'ـ'), w, feats); tb = outline(ft, TATGID); top = max(y for s in tb for (x, y) in pts(s)) if tb else 180
    sign = area(tb); segs = []; strokes = []; x = 0; n = 0; nk = sum(1 for i, _ in run if i.codepoint == TATGID)
    space = _f.getGlyphID('space') if 'space' in _f.getGlyphOrder() else None
    for info, pos in run:
        if info.codepoint == TATGID:
            L = lengths[nk-1-n] if isinstance(lengths, (list, tuple)) else lengths; n += 1   # visual order is left to right: the last kashida of the name comes first
            s = stroke(x, x+L, top, 0, 0)
            if (area(s) > 0) != (sign > 0):   # same direction as the letters
                s = reverse(s)
            segs += s; strokes.append((x, x+L)); x += L; continue
        for s in outline(ft, info.codepoint):
            if s[0] == 'Z': segs.append(s)
            else: segs.append((s[0], *[v for (a, b) in pts(s) for v in (a+x+pos.x_offset, b+pos.y_offset)]))
        x += pos.x_advance*(wordspace if info.codepoint == space else 1)
    if sag:
        for a, b in strokes: segs = hang(segs, a, b, sag*(max(b-a, 1)/3300)**.75, belly*(max(b-a, 1)/3300)**.5, top)
    return segs, strokes, top

def num(v): v = ('%.1f' % v).rstrip('0').rstrip('.'); return '0' if v == '-0' else v
def todict(segs, k, x0):
    return ''.join(s[0]+' '.join(num((v-x0)*k if i % 2 == 0 else -v*k) for i, v in enumerate(s[1:])) for s in segs)
def draw(text, size, wght, width=None, sag=0, belly=0, feats=None):
    """one name, exactly `width` wide; its dots are a path of their own"""
    n = text.count('|'); k = size/UPEM; L = [0]*n
    if n and width: a = bounds(layout(text, wght, L, 0, 0, 1.0, feats)[0]); L = [(width/k-(a[1]-a[0]))/n]*n
    if L and min(L) < 0: print('  too long for the wall:', text.replace('|', ''))
    segs, st, top = layout(text, wght, L, sag, belly, 1.0, feats); x0, x1, y0, y1 = bounds(segs); cs = contours(segs)
    dots = [s for c in cs if isdot(c) for s in c]; body = [s for c in cs if not isdot(c) for s in c]
    return dict(path=todict(body, k, x0), dots=todict(dots, k, x0), w=(x1-x0)*k, up=y1*k, down=-y0*k)


# ---- the word «شب», with one long curved bowl
def stretch_smooth(segs, a, b, L, sag=0):
    """lengthen a curved stroke by easing its points apart between a and b, so the curve stays a curve"""
    def ease(t): return t*t*(3-2*t)*.55+t*.45                                 # nearly even, soft at both ends
    def mp(x, y):
        if x <= a: return x, y
        if x >= b: return x+L, y
        t = (x-a)/(b-a)
        return x+L*ease(t), y-sag*math.sin(math.pi*t)**2*(1 if y < 320 else 0)
    out = []; cur = None
    for s in segs:
        if s[0] == 'Z': out.append(s); continue
        if s[0] == 'M': cur = (s[1], s[2]); out.append(('M', *mp(*cur))); continue
        p = pts(s); n = 14 if max(q[0] for q in p+[cur]) > a and min(q[0] for q in p+[cur]) < b else 1
        if n == 1: out.append((s[0], *[v for q in p for v in mp(*q)]))
        else:
            def at(t):
                u = 1-t
                if s[0] == 'L': return cur[0]*u+p[0][0]*t, cur[1]*u+p[0][1]*t
                return u*u*cur[0]+2*u*t*p[0][0]+t*t*p[1][0], u*u*cur[1]+2*u*t*p[0][1]+t*t*p[1][1]
            for i in range(n):                                                # split, then map the ends and the handle of every piece
                t0, t1 = i/n, (i+1)/n; A, B, M = at(t0), at(t1), at((t0+t1)/2); H = (2*M[0]-(A[0]+B[0])/2, 2*M[1]-(A[1]+B[1])/2)
                a1, b1, m1 = mp(*A), mp(*B), mp(*M); h1 = (2*m1[0]-(a1[0]+b1[0])/2, 2*m1[1]-(a1[1]+b1[1])/2); out.append(('Q', *h1, *b1))
        cur = (s[-2], s[-1])
    return out

def night(size, wght, width, sag=14, dotat=.5):
    """«شب» with one long curved bowl, exactly `width` wide"""
    ft, run = shape('شب', wght); (b, bp), (s, sp) = run; k = size/UPEM
    beh = contours(outline(ft, b.codepoint)); dot = [c for c in beh if bounds(c)[3] < 0][0]; body = [c for c in beh if c is not dot][0]
    sheen = outline(ft, s.codepoint); W0 = bp.x_advance+bounds(sheen)[1]-bounds(body)[0]; L = width/k-W0
    if L < 0: print('  «شب» is too tight by', round(-L*k, 1)); L = 0
    a, e = 330, 1330; B = stretch_smooth(body, a, e, L, sag); x0 = bounds(B)[0]
    mv = lambda c, d: [(q[0], *[v for (x, y) in pts(q) for v in (x+d, y)]) if q[0] != 'Z' else q for q in c]
    S = mv(sheen, bp.x_advance+L); bd0 = bounds(dot); cx = a+(e+L-a)*dotat; D = mv(dot, cx-(bd0[0]+bd0[1])/2)
    al = bounds(B+S); bd = bounds(D); th = 180 if wght < 450 else 180+(369-180)*(wght-400)/300
    return dict(path=todict(B+S, k, x0), dot=todict(D, k, x0), w=(al[1]-al[0])*k, up=al[3]*k, down=-bd[2]*k, floor=(th-sag)*k, bowl=((a-x0)*k, (e+L-x0)*k), dotx=((bd[0]+bd[1])/2-x0)*k, L=L*k)


# ---- the two pictures
plain = lambda t: {'liga': False} if 'الله' in t else None      # «الله» without its marks, so a tight wall stays even
def nudge(d, dx):
    n = [0]
    def f(m): n[0] += 1; return num(float(m.group(0))+(dx if n[0] % 2 else 0))
    return re.sub(r'-?\d+\.?\d*', f, d)
def edges(path, up=60, down=30, s=3):
    """for every column: how high the ink of a line reaches above its foot, and how low below it"""
    W, H = (WIDE+4)*s, (up+down)*s; im = Image.new('L', (W, H)); g = ImageDraw.Draw(im)
    for m in re.finditer(r'M[^M]*', path):
        cur = None; line = []
        for k in re.finditer(r'([MLQC])([^MLQCZ]*)', m.group(0)):
            v = [float(t) for t in k.group(2).split()]; p = ([cur] if cur else [])+list(zip(v[::2], v[1::2]))
            for t in ([i/12 for i in range(1, 13)] if cur else [1]):
                q = p
                while len(q) > 1: q = [((1-t)*a[0]+t*b[0], (1-t)*a[1]+t*b[1]) for a, b in zip(q, q[1:])]
                line.append(((q[0][0]+2)*s, (q[0][1]+up)*s))
            cur = p[-1]
        g.line(line+line[:1], fill=255, width=2)
    px = im.load(); ink = [[y for y in range(H) if px[x, y]] for x in range(W)]
    return [up-y[0]/s if y else -99 for y in ink], [y[-1]/s-up if y else -99 for y in ink]
def wall(names, air={}, move={}):
    rows, y, out = [draw(t, SIZE, 400, WIDE, sag=84, feats=plain(t)) for t in names], 0, ''; at = []
    for i, r in enumerate(rows):
        y += (STEP if i else 0)+air.get(i, 0); at.append(y)
        d = sorted(['M'+q for q in r['dots'].split('M') if q], key=lambda q: -float(q[1:].split()[0]))
        if i in move: d[0] = nudge(d[0], move[i])
        out += f'<path d="{r["path"]}{"".join(d)}"'+(f' transform="translate(0 {num(y)})"' if y else '')+'/>'
    E = [edges(r['path']+r['dots']) for r in rows]; near = lambda v, x: max(v[max(0, x-6):x+7])
    gaps = [min(at[i+1]-at[i]-(near(E[i][1], x)+near(E[i+1][0], x)) for x in range(len(E[i][0]))) for i in range(len(E)-1)]
    print('  the closest lines:', ', '.join(f'{names[i].replace("|", "")} / {names[i+1].replace("|", "")} {gaps[i]:.1f}' for i in sorted(range(len(gaps)), key=gaps.__getitem__)[:3]))
    up, h = rows[0]['up'], rows[0]['up']+y+rows[-1]['down']
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {num(-up)} {WIDE} {num(h)}" width="{WIDE}" height="{num(h)}" fill="{LIGHT}">{out}</svg>'
def sign(word, size=146):
    n = night(size, 400, WIDE, 14); q = draw(word, 62, 480); cx = (n['bowl'][0]+n['bowl'][1])/2; oy = -n['floor']-size*.11-q['down']; up = max(n['up'], -oy+q['up']); h = up+n['down']
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {num(-up)} {WIDE} {num(h)}" width="{WIDE}" height="{num(h)}" fill="{LIGHT}"><path d="{n["path"]}"/><path fill="{GOLD}" d="{n["dot"]}"/><path transform="translate({num(cx-q["w"]/2)} {num(oy)})" d="{q["path"]}{q["dots"]}"/></svg>'


if __name__ == '__main__':
    for k, e in EVENINGS.items():
        print(k)
        for n, svg in (('names', wall(e['names'], e.get('air', {}), e.get('move', {}))), ('sign', sign(e['sign']))):
            p = os.path.join(SITE, 'i', f'{n}-{k}.svg'); open(p, 'w', encoding='utf8').write(svg); print(f'  {n}-{k}.svg', len(svg)//1024, 'KB')
