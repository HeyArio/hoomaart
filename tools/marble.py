"""Makes the marbled papers (کاغذ ابری) in public/site/i: ink is dropped on water, then drawn with a stylus and a comb.
Usage, from the repo root: python3 tools/marble.py lapis|emerald|petrol|paper
writes the wide sheet to i/ and a tall cut of it, for phones, to i/m/."""
import sys
import numpy as np
from PIL import Image
H=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)
# ground, then (ink, how often, how big), then the seed and how the inks are drawn
SHEETS={
 'lapis':('#101c55',[('#1c2f8c',.30,1.),('#0b1238',.24,.9),('#16266f',.18,1.),('#0d5a5c',.12,.7),('#5fb8ae',.07,.3),('#d3aa5a',.09,.26)],11,'fine'),
 'emerald':('#06382d',[('#0a5a45',.30,1.),('#04251f',.24,.9),('#0b6d62',.17,.9),('#14306f',.13,.7),('#8fd0bf',.07,.3),('#d3aa5a',.09,.26)],23,'comb'),
 'petrol':('#062a33',[('#0a4350',.32,1.),('#041b22',.26,1.),('#0d5963',.18,.8),('#152a63',.12,.7),('#6dbfb4',.05,.26),('#cda455',.07,.22)],37,'swirl'),
 'paper':('#eef5f1',[('#dcebe5',.34,1.),('#f7faf8',.26,1.),('#cbe2db',.18,.8),('#c3cfe6',.11,.6),('#8fc4ba',.06,.24),('#d8bd85',.07,.22)],41,'comb'),
}
# across or down, how far apart the teeth are, how far they pull
COMBS={'comb':((0,.21,.17),(1,.24,-.13)),'swirl':((1,.34,.2),(0,.3,-.16)),'fine':((0,.13,.12),(1,.15,.12),(0,.13,-.1))}
def sheet(name,W):
    ground,inks,seed,way=SHEETS[name];R=np.random.default_rng(seed);h=int(W*.66);w2,h2=int(W*2.4),int(h*2.4);k=w2/h2
    y,x=np.mgrid[0:h2,0:w2].astype(np.float32);x=x/h2;y=y/h2
    ops=[]
    p=np.array([i[1] for i in inks]);p/=p.sum()
    N=420;deep=p.copy();deep[4:]=0;deep/=deep.sum();bright=p.copy();bright[4:]*=2.2;bright/=bright.sum()
    for n in range(N):# the bright inks go down early, so everything after draws them out into veins
        c=int(R.choice(len(inks),p=bright if n<N*.72 else deep))
        ops.append(('drop',R.uniform(-.15,k+.15),R.uniform(-.15,1.15),(.5+inks[c][2]*.5)*R.uniform(.035,.095),c))
        if n in(110,220,330):# the water is stirred between rounds
            for _ in range(5):ops.append(('turn',R.uniform(0,k),R.uniform(0,1),R.uniform(.16,.34),R.uniform(1.,2.1)*R.choice([-1,1])))
    for d,g,z in COMBS[way]:ops.append(('comb',d,g,z,R.uniform(0,1)))
    for _ in range(9):ops.append(('turn',R.uniform(0,k),R.uniform(0,1),R.uniform(.12,.3),R.uniform(1.2,2.6)*R.choice([-1,1])))
    ops.append(('wave',.035,2.1,R.uniform(0,6)));ops.append(('wave2',.028,2.7,R.uniform(0,6)))
    # walk back from the finished sheet to where each point of ink began
    who=np.full(x.shape,-1,np.int16);x=x.ravel();y=y.ravel();who=who.ravel();idx=np.arange(x.size)
    for o in reversed(ops):
        if o[0]=='drop':
            dx=x-o[1];dy=y-o[2];q=dx*dx+dy*dy;r=o[3]**2;hit=q<r
            if hit.any():
                who[idx[hit]]=o[4];keep=~hit;idx=idx[keep];x,y,dx,dy,q=x[keep],y[keep],dx[keep],dy[keep],q[keep]
            s=np.sqrt(1-r/q);x=o[1]+dx*s;y=o[2]+dy*s
        elif o[0]=='turn':
            dx=x-o[1];dy=y-o[2];a=-o[4]*np.exp(-(dx*dx+dy*dy)/(o[3]**2*.5));c,s=np.cos(a),np.sin(a);x=o[1]+dx*c-dy*s;y=o[2]+dx*s+dy*c
        elif o[0]=='comb':
            u,v=(x,y) if o[1] else (y,x);d=np.abs((u/o[2]+o[4])%1-.5)*o[2];m=o[3]*np.exp(-d/.03)
            if o[1]:y=y-m
            else:x=x-m
        elif o[0]=='wave':x=x-o[1]*np.sin(y*6.28*o[2]+o[3])
        else:y=y-o[1]*np.sin(x*6.28*o[2]/1.5+o[3])
    pal=np.stack([H(i[0]) for i in inks]+[H(ground)]);im=pal[who].reshape(h2,w2,3)
    im=np.asarray(Image.fromarray(im.astype(np.uint8)).resize((W,h),Image.LANCZOS),np.float32)
    # ink never lies quite even, and the paper has a tooth
    def cloud(n,s):return np.asarray(Image.fromarray((np.random.default_rng(s).random((n,int(n*k)))*255).astype(np.uint8)).resize((W,h),Image.BICUBIC),np.float32)/255-.5
    t=cloud(7,seed)*.16+cloud(40,seed+1)*.09+cloud(h//2,seed+2)*.07
    im=im*(1+t[...,None]*(.35 if name=='paper' else 1));return Image.fromarray(np.clip(im,0,255).astype(np.uint8))
if __name__=='__main__':
    n=sys.argv[1];im=sheet(n,2000);w,h=im.size;c=int(h*.7);x=int((w-c)*.12)
    im.save(f'public/site/i/marble-{n}.webp',quality=78,method=6);im.crop((x,0,x+c,h)).save(f'public/site/i/m/marble-{n}.webp',quality=74,method=6)
