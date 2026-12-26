// The artists page: one brush line. It starts as thin ink, opens into a real work, runs down past the promises, closes into a frame round the artist's own work and ends as the line they sign on.
// Visitors can draw the first stroke themselves; the rest of the page then carries on from where they stopped.
{
const $=i=>document.getElementById(i),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const INK='#142a8c',TH=900;
let O=null,W=0,V=0,H=0,D=1,P=false,ltr=false,key='',tiles=[],X=[],Y=[],NX=[],NY=[],S=[],strokes=[],HE=0,HL=1,reach=[],F0=0,F1=0,tip=0,wait=0,t0=0,own=null,pen=null,works=[],pats=[],seed=1;
const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},box=$('strokes'),page=$('linep'),begin=$('begin');
const tint=d=>`rgb(${[20,42,140].map(v=>cl(v+d,0,255)|0).join()})`;

/* ---------- the paper: canvases stacked down the page, made only when the line gets there ---------- */
const clear=()=>{tiles.forEach(c=>{if(c){c.width=0;c.remove()}});tiles=[]};
function sheet(i){if(tiles[i])return tiles[i]._g;const c=document.createElement('canvas'),h=Math.min(TH,H-i*TH);c.width=Math.ceil(W*D);c.height=Math.ceil(h*D);c.style.cssText=`top:${i*TH}px;height:${h}px`;box.append(c);tiles[i]=c;const g=c._g=c.getContext('2d');g.setTransform(D,0,0,D,0,-i*TH*D);g.lineCap=g.lineJoin='round';return g}

/* ---------- the path ---------- */
// adds points every few pixels along a smooth curve through p; returns where each given point landed
function run(p){const at=[],step=P?2.6:3.6;for(let i=0;i<p.length-1;i++){at.push(X.length);const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(p.length-1,i+2)],n=Math.max(2,Math.hypot(d[0]-b[0],d[1]-b[1])/step|0),gap=(u,v)=>Math.max(.01,Math.sqrt(Math.hypot(u[0]-v[0],u[1]-v[1]))),t1=gap(a,b),t2=gap(b,d),t3=gap(d,e);
  for(let j=0;j<n;j++){const t=j/n,q=1-t,z=[0,1].map(k=>{const m1=i?t2*((b[k]-a[k])/t1-(d[k]-a[k])/(t1+t2)+(d[k]-b[k])/t2):d[k]-b[k],m2=i<p.length-2?t2*((d[k]-b[k])/t2-(e[k]-b[k])/(t2+t3)+(e[k]-d[k])/t3):d[k]-b[k];return(1+2*t)*q*q*b[k]+t*q*q*m1+t*t*(3-2*t)*d[k]-t*t*q*m2});X.push(z[0]);Y.push(z[1])}}
 X.push(p.at(-1)[0]);Y.push(p.at(-1)[1]);at.push(X.length-1);return at}
function normals(a,b){for(let i=a;i<=b;i++){const u=Math.max(a,i-1),v=Math.min(b,i+1),l=Math.hypot(X[v]-X[u],Y[v]-Y[u])||1;NX[i]=-(Y[v]-Y[u])/l;NY[i]=(X[v]-X[u])/l;S[i]=i?S[i-1]+(i===a?0:Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1])):0}}
const mirror=p=>ltr?p.map(([x,y])=>[W-x,y]):p;

/* ---------- the brush: many hairs, each changing from ink to picture in its own time ---------- */
const hairs=(n,f)=>Array.from({length:n},(_,i)=>({o:n>1?2*(i+rnd()*.8)/n-1:0,lw:.5+rnd()*1.7,ph:rnd(),e:rnd(),c:tint((rnd()-.5)*70),...f?.()})).sort((a,b)=>a.ph-b.ph);
const stroke=(a,b,h,w,o={})=>({a,b,h,w,at:a,lag:P?12:16,...o});
function first(L){const k=P?.8:1.5*cl(W/1440,.75,1.7),big=(P?92:210)*cl(P?Math.min(W/390,V/620):Math.min(W/1440,V/900),.55,1.7),thin=P?3:5;return stroke(0,1e9,hairs(P?150:230),i=>thin+big*Math.pow(cl(S[i]/L),1.5),{k,dry:1,lag:P?16:26,pat:h=>[[0,-1],[L*(.5+.24*h.ph),0]]})}
function down(a,b,t){// draws every stroke between two points of the path
 for(const s of strokes){const from=Math.max(s.at,s.a),to=Math.min(b,s.b);if(to<=from)continue;s.at=to;const end=to>=s.b;let y0=1e9,y1=-1e9,w=0;for(let i=Math.max(s.a,from-s.lag-4);i<=to;i++){y0=Math.min(y0,Y[i]);y1=Math.max(y1,Y[i]);w=Math.max(w,s.w(i))}
  for(let q=Math.max(0,Math.floor((y0-w)/TH));q<=Math.min(Math.ceil(H/TH)-1,Math.floor((y1+w)/TH));q++){const g=sheet(q);
   for(const h of s.h){const d=Math.round(h.e*h.e*s.lag),lo=Math.max(s.a,from-s.lag-4,h.i0??0),hi=Math.min(end?to:to-d,h.i1??1e9);if(hi<=lo)continue;h.pt??=s.pat(h);let k=0,on=0,z=null;g.lineWidth=h.lw*s.k;
    for(let i=lo;i<=hi;i++){while(k<h.pt.length-1&&S[i]>=h.pt[k+1][0])k++;const y=h.pt[k][1];if(y!==z){if(on)g.stroke();g.strokeStyle=y<0?h.c:pats[y]||h.c;z=y;g.beginPath();on=0;if(i>lo)i--}
     if(s.dry&&Math.abs(h.o)>.35){const u=S[i]*(P?.18:.1);if(Math.sin(u+h.ph*40)+Math.sin(u*.43+h.ph*90)>1.72){on=0;continue}}
     const r=s.w(i)/2*h.o,x=X[i]+NX[i]*r,v=Y[i]+NY[i]*r;on?g.lineTo(x,v):g.moveTo(x,v);on=1}
    g.stroke()}}}}

/* ---------- laying the line out round the words ---------- */
const rect=(e,text)=>{let b;if(text){const r=document.createRange();r.selectNodeContents(e);b=r.getBoundingClientRect()}else b=e.getBoundingClientRect();const p=page.getBoundingClientRect(),l=b.left-p.left,r=b.right-p.left;return{l:ltr?W-r:l,r:ltr?W-l:r,t:b.top-p.top,b:b.bottom-p.top,h:b.height}};
const AUTO=()=>P?[[352,122],[250,190],[40,130],[60,280],[90,440],[330,300],[318,430],[306,560],[120,500],[46,560]].map(([x,y])=>[x/390*W,mix(96,Math.min(V*.66,rect($('state'),1).t-34),(y-122)/438)]):[[1370,170],[1130,300],[960,60],[810,190],[650,330],[850,470],[640,540],[430,610],[480,230],[60,560]].map(([x,y])=>[x/1440*W,y/900*V]);
// the first stroke is stored as bezier handles
const bez=T=>{const n=(T.length-1)/3,p=[];for(let i=0;i<=n*14;i++){const f=Math.min(n-1,Math.floor(i/14)),t=i/14-f,u=1-t,q=T.slice(f*3,f*3+4);p.push([0,1].map(k=>u*u*u*q[0][k]+3*u*u*t*q[1][k]+3*u*t*t*q[2][k]+t*t*t*q[3][k]))}return p};
function hero(){X=[];Y=[];NX=[];NY=[];S=[];strokes=[];seed=7;let L;if(own){const kx=W/own.W,ky=V/own.V;X=own.X.map(x=>x*kx);Y=own.Y.map(y=>y*ky);L=own.L*kx}else run(mirror(bez(AUTO())));
 HE=X.length-1;normals(0,HE);HL=S[HE];if(!own)L=HL;const s=first(L);s.b=HE;fray(s,own?own.end:0);strokes.push(s)}
function fray(s,end){for(const h of s.h){const n=end?mix(end*.96,HE,1-h.e*h.e):HE*(1-.12*h.e*h.e);h.i1=Math.round(n)}}
function rest(){X.length=Y.length=NX.length=NY.length=S.length=HE+1;strokes.length=1;const lanes=[...page.querySelectorAll('.makes,.vows li')].map(e=>rect(e,1)),m=P?15:W*.04,L=r=>Math.max(m,Math.min(r.l-(P?16:50),r.l*.5)),Rr=r=>W-Math.max(m,Math.min(W-r.r-(P?16:50),(W-r.r)*.5));
 const j=[Math.round(HE*.9),Math.round(HE*.97)].map(i=>[ltr?W-X[i]:X[i],Y[i]]),p=[...j],mark={},wob=P?5:W*.016;let px=0,py=0;
 lanes.forEach((r,n)=>{const left=n%2===0,x=left?L(r):Rr(r),s=left?-1:1;
  if(n){const g=r.t-py,cy=py+g*.5,d=left?-1:1,cx=(px+x)/2;mark['a'+n]=p.length-1;
   if(n===2){const q=Math.min(g*.24,W*(P?.12:.055)),ring=[0,1,2,3,4,5,6,7,8].map(k=>{const a=Math.PI*(.5-k*.25);return[cx+d*(q*Math.cos(a)+(k-4)*q*.05),cy+q*Math.sin(a)*(1-.04*k)+k*q*.03]});p.push([mix(px,cx,.5),py+g*.5],...ring,[mix(cx,x,.7),cy+q*1.45])}
   else p.push([mix(px,cx,.3),py+g*.34],[cx,cy],[mix(cx,x,.7),py+g*.66]);mark['b'+n]=p.length}
  else if(j[1][0]>x+W*.12)p.push([mix(j[1][0],x,.7),mix(j[1][1],r.t,.45)]);
  p.push([x-s*wob*.4,r.t+r.h*.06],[x+s*wob*.5,r.t+r.h*.5],[x-s*wob*.4,r.t+r.h*.94]);px=x;py=r.b});
 // round the work, then out to the signature
 const f=rect($('mine')),o=P?14:27*cl(W/1440,.8,1.6),l=f.l-o,rr=f.r+o,t=f.t-o,b=f.b+o,q=P?16:30,h=rect($('aform').previousElementSibling,1),sg=rect($('sign')),by=sg.b+(P?7:10),ym=(t+b)/2,xm=(l+rr)/2;
 const loop=[[rr-q,b],[xm,b+3],[l+q,b-1],[l+q*.3,b-q*.3],[l,b-q],[l-3,ym],[l+1,t+q],[l+q*.3,t+q*.3],[l+q,t],[xm,t-3],[rr-q,t+1],[rr-q*.3,t+q*.3],[rr,t+q],[rr+3,ym]];
 if(P||sg.l<rr){const e=Math.min(W-9,rr+20),out=Math.min(W-10,Math.max(rr,h.r)+(h.r>rr+40?30:18)),side=out>rr+40;p.push([e,mix(py,t,.6)],[e+2,ym-20],[rr+5,b-7]);mark.f=p.length;p.push(...loop,[rr+3,b-q],...(side?[[mix(rr,out,.3),b+12],[mix(rr,out,.8),h.t-6],[out-4,h.t+22]]:[[rr+10,b+34]]),[out,by-64],[out-16,by-15],[out-80,by],[mix(sg.l,out,.42),by-3],[sg.l,by+3])}
 else{const top=Math.min(h.t,t),gx=mix(rr,h.l,.5);p.push([mix(px,gx,.3),mix(py,top,.5)],[mix(px,gx,.86),mix(py,top,.86)],[mix(rr,gx,.55),t-q*2]);mark.f=p.length;p.push([rr+2,t+q*1.2],[rr-3,ym],[rr,b-q],[rr-q*.3,b-q*.3],...loop.slice(0,11),[rr-q*.2,t+3],[mix(rr,sg.l,.45),mix(t,by,.42)],[sg.l-6,by-3],[mix(sg.l,sg.r,.3),by+2],[mix(sg.l,sg.r,.66),by-3],[sg.r+6,by-6])}
 const at=run(mirror(p)),A=HE+1,Z=X.length-1;normals(A,Z);S[A]=S[HE];for(let i=A+1;i<=Z;i++)S[i]=S[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1]);
 const base=(P?8.5:18)*cl(P?W/390:W/1440,.8,1.7),w0=strokes[0].w(HE)*.42,sw=[];
 [[1,1],[3,2]].forEach(([n,k])=>{if(works.length>k)sw.push({a:at[mark['a'+n]],b:at[mark['b'+n]],k})});
 const calm=i=>{const s=S[i]-S[A],e=S[Z]-S[i],k=Math.max(0,1-s/(P?230:480));return(base*(1+.16*Math.sin(s*.0037)+.07*Math.sin(s*.013))+w0*k*k)*mix(.5,1,cl(e/(P?120:260)))};
 strokes.push(stroke(A,Z,hairs(P?17:28,()=>({})),calm,{k:base/(P?17:28)*1.9,pat:h=>{const L=[[0,strokes[0].h.length&&S[HE]>HL*.9&&w0>base?0:-1],[S[A]+(P?60:120)+h.ph*(P?150:330),-1]];for(const q of sw){const n=S[q.b]-S[q.a];L.push([S[q.a]+n*.25*h.e,q.k],[S[q.b]-n*.25*h.ph,-1])}return L}}));
 strokes[1].h.forEach(h=>h.i1=Math.round(Z-h.e*h.e*(P?14:26)));
 // twice on the way down it opens again, each time into another work
 for(const q of sw){const n=q.b-q.a,B=(P?62:150)*cl(P?W/390:W/1440,.7,1.6);strokes.push(stroke(q.a,q.b,hairs(P?70:130),i=>{const u=(i-q.a)/n;return base+B*Math.pow(Math.sin(Math.PI*cl(u)),1.1)},{k:P?.8:1.5,dry:1,pat:()=>[[0,q.k]]}));strokes.at(-1).h.forEach(h=>{h.i0=Math.round(q.a+n*(.03+.2*Math.abs(h.o)*h.e));h.i1=Math.round(q.b-n*(.03+.26*h.ph))})}
 reach=[];let y=0;for(let i=A;i<=Z;i++){y=Math.max(y,Y[i]);reach.push(y)}F0=at[mark.f];F1=Z;patterns(sw)}
// each work lies hidden under the paper, and the brush uncovers it
function patterns(sw){pats=[];const put=(k,x,y,w,h)=>{const m=works[k];if(!m)return;const a=m.naturalWidth/m.naturalHeight,z=Math.max(w,h*a),c=document.createElement('canvas');c.width=Math.max(1,Math.round(z*D));c.height=Math.max(1,Math.round(z/a*D));const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(m,0,0,c.width,c.height);const q=pats[k]=sheet(0).createPattern(c,'repeat');q.setTransform(new DOMMatrix().translate(x+(w-z)/2,y+(h-z/a)/2).scale(1/D))};
 if(own)put(0,0,0,W,V);else{const w=P?W*1.15:W*.735,h=w/(works[0]?works[0].naturalWidth/works[0].naturalHeight:1.4),x=P?-W*.08:-W*.04,y=P?Y[HE]-h*.62:V*.1;put(0,ltr?W-x-w:x,y,w,h)}
 for(const q of sw){let y0=1e9,y1=0;for(let i=q.a;i<=q.b;i++){y0=Math.min(y0,Y[i]);y1=Math.max(y1,Y[i])}put(q.k,0,y0-40,W,y1-y0+80)}}

/* ---------- the visitor's own line ---------- */
const spot=e=>{const r=page.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
begin.addEventListener('pointerdown',e=>{if(e.button||pen||!key)return;pen={id:e.pointerId,q:spot(e),p:spot(e),on:false,L:0,d:null}});
addEventListener('pointermove',e=>{if(!pen||e.pointerId!==pen.id)return;pen.q=spot(e);if(!pen.on&&Math.hypot(pen.q[0]-pen.p[0],pen.q[1]-pen.p[1])>9){pen.on=true;try{begin.setPointerCapture(e.pointerId)}catch{}
  clear();X=[];Y=[];NX=[];NY=[];S=[];seed=1+Math.floor(performance.now())%9999;const L=(P?W*1.5:Math.max(620,W*.62));own={W,V,L,X,Y,end:0};strokes=[first(L)];HE=0;patterns([])}},{passive:true});
const up=e=>{if(!pen||e.pointerId!==pen.id)return;const p=pen;pen=null;if(!p.on)return;for(let i=0;i<14;i++)follow(p,.4);if(X.length<6){own=null;build(true);return}
 // the brush lifts: its hairs run dry one after another
 const end=X.length-1,n=Math.round((P?14:24)+Math.min(24,end*.05)),dx=p.d[0],dy=p.d[1];for(let i=1;i<=n;i++){add(X[end]+dx*i*(P?2.6:3.6),cl(Y[end]+dy*i*(P?2.6:3.6),30,V*1.05),p)}
 own.end=end;HE=X.length-1;const s=strokes[0];s.b=HE;fray(s,end);s.h.forEach(h=>{if(h.i1<s.at)h.i1=s.at});HL=S[HE];own.X=X.slice();own.Y=Y.slice();rest();tip=s.at};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
function add(x,y,p){const i=X.length;if(i){const l=Math.hypot(x-X[i-1],y-Y[i-1])||1,u=[(x-X[i-1])/l,(y-Y[i-1])/l];p.d=p.d?[mix(p.d[0],u[0],.3),mix(p.d[1],u[1],.3)]:u;const n=Math.hypot(...p.d)||1;p.d=[p.d[0]/n,p.d[1]/n];S.push(S[i-1]+l)}else S.push(0);X.push(x);Y.push(y);const d=p.d||[1,0];NX.push(-d[1]);NY.push(d[0]);if(i===1){NX[0]=NX[1];NY[0]=NY[1]}}
function follow(p,k){const st=P?2.6:3.6,x=mix(p.p[0],p.q[0],k),y=mix(p.p[1],p.q[1],k),l=Math.hypot(x-p.p[0],y-p.p[1]),n=Math.floor(l/st);if(!X.length)add(...p.p,p);if(!n)return;const a=p.p;for(let i=1;i<=n;i++)add(mix(a[0],x,i*st/l),mix(a[1],y,i*st/l),p);p.p=[X.at(-1),Y.at(-1)]}

/* ---------- called by the page ---------- */
function build(fresh){clear();hero();rest();const n=fresh?0:tip;tip=0;strokes.forEach(s=>s.at=s.a);if(n>0){tip=Math.min(n,X.length-1);down(0,tip)}}
const goal=y=>{if(O.still)return X.length-1;if(y<12||!reach.length)return HE;const lim=y+V*mix(.6,.78,cl(y/(V*.6)));let a=0,b=reach.length;while(a<b){const m=(a+b)>>1;reach[m]<=lim?a=m+1:b=m}return Math.max(HE,HE+a)};
window.artLine={
 size(o){O=o;const w=page.clientWidth,h=page.offsetHeight;if(!w||pen?.on)return;W=w;P=o.small;ltr=document.documentElement.dir==='ltr';const q=[$('mine'),$('sign'),...page.querySelectorAll('.makes,.vows li')].map(e=>{const r=rect(e);return Math.round(r.t)+','+Math.round(r.l)+','+Math.round(r.r)}).join(),n=[w,h,o.vh,ltr,q].join();if(n===key)return;const was=key,at=tip>HE;key=n;V=o.vh;H=h;D=Math.min(devicePixelRatio||1,P?2:1.5,Math.sqrt(24e6/(w*h)));
  build(true);if(was){tip=at?goal(scrollY):0;tip&&down(0,tip)}if(o.still){tip=X.length-1;down(0,tip)}
  if(!works.asked){works.asked=1;const L=o.lead.works.filter(w=>o.shape(w)==='wall').slice(0,3);Promise.all(L.map(w=>o.face(w))).then(m=>{const ok=m.filter(Boolean),asked=1;works=ok;works.asked=asked;if(ok[0]&&!$('mine').classList.contains('has')){const c=ok[0].cloneNode();c.alt='';c.id='lent';$('mine').prepend(c);$('mine').style.setProperty('--ar',ok[0].naturalWidth/ok[0].naturalHeight)}key='';if(page.clientWidth)artLine.size(O)})}},
 enter(o,y){O=o;t0=0;wait=.45;if(!key)return;build(true);if(o.still||y>V*.5){tip=o.still?X.length-1:HE;if(!o.still)while(tip<X.length-1&&reach[tip-HE]<y)tip++;down(0,tip)}},
 // a new photo has a new shape, so the frame is drawn again
 frame(o){const n=tip>F0;key='';artLine.size(o);if(n&&!O.still){clear();strokes.forEach(s=>s.at=s.a);tip=F0;down(0,tip)}},
 tick(o,y){O=o;if(!key)return;if(pen?.on){follow(pen,.42);const s=strokes[0],n=X.length-1;if(n>s.at)down(s.at,n);return}
  const dt=Math.min(.05,o.dt/1000);if(wait>0){wait-=dt;return}const g=goal(y);if(tip>=g)return;
  const step=P?2.6:3.6,far=(g-tip)*step;let v;if(tip<HE){t0+=dt;v=HL/(own?.6:2.5)*mix(.35,1.25,Math.min(1,t0*1.4))+(g>HE?far*2:0)}else v=Math.max(P?700:Math.max(1500,W*1.05),far*2.6);
  const a=Math.floor(tip);tip=Math.min(g,tip+v*dt/step);const b=Math.floor(tip);if(b>a)down(a,b)}
};
}
