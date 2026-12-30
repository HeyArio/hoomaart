# a quiet old rug: madder field, indigo border, ivory lines, small flowers; worn and uneven like wool. python3 tools/rooms/rug.py <folder>
import sys, os
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, math
W,H=2100,1300; R=np.random.default_rng(4)
mad=(112,44,36); ind=(33,40,62); ivo=(196,178,146); gol=(158,116,66); grn=(66,78,62)
im=Image.new('RGB',(W,H),ind); d=ImageDraw.Draw(im)
def rect(m,c): d.rectangle((m,m,W-m,H-m),fill=c)
rect(0,mad); rect(22,ivo); rect(30,ind); rect(62,gol); rect(68,ind); 
def fl(x,y,r,a,b,n=8):
    for k in range(n):
        t=2*math.pi*k/n; cx,cy=x+math.cos(t)*r*.62,y+math.sin(t)*r*.62; q=r*.36; d.ellipse((cx-q,cy-q,cx+q,cy+q),fill=a)
    q=r*.36; d.ellipse((x-q,y-q,x+q,y+q),fill=b)
def leaf(x,y,t,l,c):
    p=[(x+math.cos(t)*l,y+math.sin(t)*l),(x+math.cos(t+1.57)*l*.3,y+math.sin(t+1.57)*l*.3),(x-math.cos(t)*l*.55,y-math.sin(t)*l*.55),(x+math.cos(t-1.57)*l*.3,y+math.sin(t-1.57)*l*.3)]; d.polygon(p,fill=c)
def border(m,step,r):
    for horizontal,L,S in ((True,W,H),(False,H,W)):
        n=round((L-2*m)/step); s=(L-2*m)/n
        for i in range(n+1):
            a=m+i*s
            for b in (m,S-m):
                x,y=(a,b) if horizontal else (b,a); big=i%2==0
                if big: fl(x,y,r,mad,ivo)
                else:
                    for t in (.8,2.35,3.95,5.5): leaf(x+math.cos(t)*r*.4,y+math.sin(t)*r*.4,t,r*.62,gol if t<3 else grn)
border(126,62,23); rect(186,ivo); rect(194,ind); rect(212,gol); rect(217,mad)
f=np.asarray(Image.open(os.path.join(sys.argv[1],'t/floral_jacquard_diff.jpg')).convert('L').resize((900,900),Image.LANCZOS)).astype(float); f=(f-np.percentile(f,4))/(np.percentile(f,96)-np.percentile(f,4)); f=np.tile(f.clip(0,1),(3,4))[:H,:W]
q=np.asarray(im).astype(float); k=np.zeros((H,W),bool); k[222:H-222,222:W-222]=True; q[k]=(np.array(mad)*.86*(1-f[...,None])+np.array([146,92,70.])*f[...,None])[k]; im=Image.fromarray(q.astype('uint8'))
a=np.asarray(im.filter(ImageFilter.GaussianBlur(1.6))).astype(float)
g=a.mean(2,keepdims=True); m0=np.array([88,58,48.]); a=(a*.62+g*.10+m0*.28); lo=np.asarray(Image.fromarray((R.random((14,22))*255).astype('uint8')).resize((W,H),3)).astype(float)/255
a*=(.86+.24*lo)[...,None]; a*=(1+.10*(R.random((H,1))-.5))[...,None]; a*=(1+.16*(R.random((H,W))-.5))[...,None]; a=a*.92+6
Image.fromarray(a.clip(0,255).astype('uint8')).save(os.path.join(sys.argv[1],'rug.jpg'),quality=93)
