#!/usr/bin/env python3
"""Gets a film ready for the site (needs ffmpeg). Give it the original file and a short name:
     python3 tools/film.py original.mov first-film
     python3 tools/film.py original.mov first-film --at 12        the still picture is taken at second 12
     python3 tools/film.py original.mov first-film --from 5 --to 80   only this part of it
   It writes three files to public/site/v: the film for computers, a light one for phones (-m) and the still picture.
   Place and time hidden in the original by the camera are left out. At the end it prints the line for evenings.js.
   Browsers keep a film for a month: when one is replaced, give the new one a new name."""
import argparse, json, os, re, subprocess, sys
a = argparse.ArgumentParser(); a.add_argument('file'); a.add_argument('name'); a.add_argument('--at', type=float)
a.add_argument('--from', dest='start', type=float, default=0); a.add_argument('--to', dest='end', type=float); a = a.parse_args()
if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', a.name) or a.name.endswith('-m'): sys.exit('The name may only have small English letters, digits and dashes, and may not end in -m.')
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'site', 'v'); os.makedirs(OUT, exist_ok=True)
def info(f): return json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', f]))
def run(*x): subprocess.run(['ffmpeg', '-y', '-v', 'error', *x], check=True)
src = info(a.file); pic = next(s for s in src['streams'] if s['codec_type'] == 'video'); total = float(src['format']['duration'])
end = min(a.end or total, total); length = end - a.start
if length <= 0: sys.exit('That part of the film is empty.')
n, d = map(int, pic['avg_frame_rate'].split('/')); fast = d and n / d > 31
# phones film in HDR; without this step those colours look grey on an ordinary screen
hdr = 'zscale=t=linear:npl=203,format=gbrpf32le,tonemap=hable:desat=0,zscale=p=bt709:t=bt709:m=bt709:r=tv,' if pic.get('color_transfer') in ('arib-std-b67', 'smpte2084') else ''
def look(side): return f"{hdr}scale='trunc(iw*sar/2)*2':ih,setsar=1,scale='if(gt(iw,ih),-2,min({side},iw))':'if(gt(iw,ih),min({side},ih),-2)',scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p" + (',fps=30' if fast else '')
part = ['-ss', str(a.start), '-to', str(end), '-i', a.file]; p = lambda e: os.path.join(OUT, a.name + e)
for ext, side, crf, most in (('.mp4', 1080, 22, 5000), ('-m.mp4', 720, 26, 1800)):
    run(*part, '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1', '-map_chapters', '-1', '-vf', look(side), '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high',
        '-crf', str(crf), '-maxrate', f'{most}k', '-bufsize', f'{most * 2}k', '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-movflags', '+faststart', p(ext))
run('-ss', str(a.at if a.at is not None else a.start + min(2, length / 2)), '-i', a.file, '-map_metadata', '-1', '-frames:v', '1', '-vf', look(1080), '-q:v', '4', p('.jpg'))
v = next(s for s in info(p('.mp4'))['streams'] if s['codec_type'] == 'video'); s = round(length)
for e in ('.mp4', '-m.mp4', '.jpg'): print('%-28s %7.1f MB' % (a.name + e, os.path.getsize(p(e)) / 1e6))
if os.path.getsize(p('.mp4')) > 95e6: print('Too big for GitHub (100 MB): shorten it with --from and --to.')
print(f"\n{{id:'{a.name}',ratio:{v['width'] / v['height']:.3f},length:'{s // 60}:{s % 60:02d}',name:t('','')}}")
