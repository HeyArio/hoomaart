// The hosts page: a hall drawn by hand, painted into a real room, and lit for the evening. Below it, the plan of the same hall fills with guests.
{
const $=i=>document.getElementById(i),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(v,a=0,b=1)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const U=2000,V=1334,h1=n=>{n=Math.sin(n*127.1)*43758.5453;return n-Math.floor(n)};
// the lines, traced from the photograph in its own 2000 x 1334 space: main edges, lesser ones, faint construction lines, and curves through three points
const A='92 -10 92 1112|0 66 92 104|95 1084 136 872|96 214 136 574|136 574 538 639|136 574 136 872|137 864 584 842|538 639 538 844|584 643 584 850|584 643 650 652|648 582 648 874|672 571 672 882|729 582 729 872|645 582 672 570|672 570 732 582|647 872 672 881|672 881 731 871|909 476 909 930|971 446 971 942|1041 476 1041 928|905 477 971 445|971 445 1045 477|908 930 971 942|971 942 1041 928|1043 803 1748 832|1057 819 1746 852|1057 906 1746 998|1746 832 1746 998|1057 806 1057 906|1746 998 1772 990|1750 836 1772 832|1772 832 1772 985|1948 510 1950 945|1953 520 1992 112|1992 112 2010 60|1772 928 1952 943|1952 943 2010 1070|370 606 1180 -10|382 612 1212 -10',B='0 1099 95 1084|0 1136 95 1116|137 876 584 853|729 704 909 682|729 828 909 852|648 864 672 870|672 870 729 861|909 910 971 921|971 921 1041 908|1043 656 1950 470|1043 690 1200 660|1200 660 1950 520|1185 436 1185 712|1325 566 1325 716|1505 502 1505 704|1744 452 1744 680|1185 712 1744 680|1185 668 1744 612|1285 590 1285 752|1415 610 1415 750|1586 584 1586 746|1772 556 1772 744|1285 752 1772 744|1285 690 1772 640|1772 967 1952 983|1952 983 2010 1100|496 552 872 322|872 322 1452 -10|566 588 968 378|968 378 1494 92|258 540 452 -10|342 520 640 -10',C='136 574 1010 440|136 872 1000 880|300 962 492 1340|560 1060 905 1340|735 1195 1210 1048|205 1040 700 965|430 1310 1500 1120|1210 1048 1900 1334|905 930 1450 1340|0 1250 420 1130|440 860 880 1000|140 260 470 330|205 0 178 490|240 10 196 380',R='458 88 520 142 584 122|398 142 432 214 516 226|362 232 402 308 468 296|338 296 374 362 434 350|318 350 350 406 402 396|302 396 334 446 382 436|290 432 318 474 358 462|278 466 300 502 342 490|772 384 784 436 826 452|934 286 948 342 992 364|1056 214 1070 268 1114 286|1212 96 1232 168 1290 200|640 462 650 500 682 516';
// the two walls that carry pictures (left edge x, top, bottom; right edge x, top, bottom), and where a sculpture stands
const WALL=[137,576,864,533,638,846],FAR=[735,712,826,906,690,842],STAND={x:1120,y:1196,h:600};
// the brush, stroke by stroke: x from, x to, y, width, slant
const SWEEP=[[30,700,610,150,-34],[720,20,700,150,10],[30,760,800,150,-14],[740,10,905,160,16],[60,700,1010,150,-10],
 [-20,1080,500,170,-40],[1100,560,660,190,8],[620,1130,820,190,-8],[1120,560,980,190,6],[-20,1180,1140,190,-16],[1160,-20,1290,190,10],[1240,-20,350,200,30],[-20,1340,190,210,-34],[1420,-20,40,190,16],
 [1080,2020,560,190,-22],[2020,1080,730,200,14],[1090,2020,900,200,-10],[2020,1080,1070,200,12],[1100,2020,1240,210,-10],[2020,1200,390,210,18],[1260,2020,210,210,-20],[2020,1320,50,190,8]];
const FIRST=5/SWEEP.length;
let hair=[],cv,g,lay,lg,mask,mg,day,night,spots=[],lines=null,S=1,W=0,H=0,D=1,key='',done=-1,loaded=null,born=null,auto=0,shown=0,late=0,o0=null,plan=null,seenAt=0;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};

/* ---------- the drawing ---------- */
// a ruled line is never quite straight, and it runs on a little past the corner
function rule(){if(lines)return;lines=[];let n=1;
 const add=(P,w,a,at)=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);lines.push({P,w,a,at,L})};
 const seg=(x0,y0,x1,y1,over,wob)=>{const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,k=++n,e0=over*(.4+h1(k)),e1=over*(.4+h1(k+.5)),m=Math.max(2,Math.round(L/34)),P=[];
  for(let i=0;i<=m;i++){const t=-e0+(L+e0+e1)*i/m,d=wob*(Math.sin(t*.011+h1(k+.2)*9)+.45*Math.sin(t*.037+h1(k+.7)*9));P.push([x0+ux*t-uy*d,y0+uy*t+ux*d])}return P};
 const each=(s,f)=>s.split('|').forEach((q,i,all)=>f(q.split(' ').map(Number),i/all.length));
 each(C,(q,t)=>add(seg(...q,30,.9),.8,.3,t*.25));
 each(A,(q,t)=>{const back=t*7%1>.5,r=back?[q[2],q[3],q[0],q[1]]:q;add(seg(...r,15,1.1),2,.95,.1+t*.45);add(seg(...r,24,1.9),1,.42,.24+t*.45)});
 each(B,(q,t)=>add(seg(...q,11,1.1),1.25,.72,.32+t*.38));
 each(R,(q,t)=>{const[a,b,c,d,e,f]=q,cx=2*c-(a+e)/2,cy=2*d-(b+f)/2,k=++n,P=[];for(let i=0;i<=14;i++){const s=-.04+1.08*i/14;P.push([(1-s)**2*a+2*s*(1-s)*cx+s*s*e+h1(k+i)*1.2,(1-s)**2*b+2*s*(1-s)*cy+s*s*f])}add(P,1.5,.8,.5+t*.3)})}
function rulers(c,q,v,z){c.lineCap='round';c.lineJoin='round';
 c.strokeStyle='rgba(160,205,255,.13)';c.lineWidth=D;c.beginPath();for(let x=Math.ceil(v.x/46)*46;x<v.x+v.w;x+=46){c.moveTo((x-v.x)*z,0);c.lineTo((x-v.x)*z,H)}for(let y=Math.ceil(v.y/46)*46;(y-v.y)*z<H;y+=46){c.moveTo(0,(y-v.y)*z);c.lineTo(W,(y-v.y)*z)}c.stroke();
 for(const l of lines){const t=sm((q-l.at)/(.1+.12*Math.min(1,l.L/900)));if(t<=0)continue;const N=l.P.length-1,e=t*N;c.strokeStyle=`rgba(222,243,250,${l.a})`;c.lineWidth=l.w*D;c.beginPath();c.moveTo((l.P[0][0]-v.x)*z,(l.P[0][1]-v.y)*z);
  for(let i=1;i<=N&&i-1<e;i++){const f=Math.min(1,e-i+1),a=l.P[i-1],b=l.P[i];c.lineTo((mix(a[0],b[0],f)-v.x)*z,(mix(a[1],b[1],f)-v.y)*z)}c.stroke()}
 const G=c.createLinearGradient(0,0,0,110*D);G.addColorStop(0,'rgba(0,0,0,.8)');G.addColorStop(.6,'rgba(0,0,0,.72)');G.addColorStop(1,'rgba(0,0,0,0)');c.save();c.globalCompositeOperation='destination-out';c.fillStyle=G;c.fillRect(0,0,W,110*D);c.restore()}

/* ---------- the brush ---------- */
function sweep(c,i,t){const[xa,xb,y,w,sl]=SWEEP[i],m=hair[i%hair.length],d=Math.sign(xb-xa),L=Math.abs(xb-xa);if(t<=0)return;c.save();c.translate(xa,y-sl/2);c.scale(d,i%3===1?-1:1);c.rotate((i%3===1?-1:1)*Math.atan2(sl,L));m?c.drawImage(m,-30,-w*.62,30+(L+30)*t,w*1.24):c.fillRect(-10,-w/2,L*t,w);c.restore()}
function brush(q){const e=q*SWEEP.length,n=Math.min(SWEEP.length,Math.floor(e+1e-6));if(n<done||done<0){mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,mask.width,mask.height);done=0}
 mg.setTransform(S,0,0,S,0,0);while(done<n)sweep(mg,done++,1);return e-n}

/* ---------- the room itself: empty, hung, and lit ---------- */
// a flat board of pictures laid on to a wall that runs away from the eye
function lay_(c,board,[x0,t0,b0,x1,t1,b1]){const z0=1/(b0-t0),z1=1/(b1-t1),l=x1-x0,at=s=>s*z0/(z1-s*z1+s*z0)*board.width;for(let X=Math.ceil(x0*S);X<Math.floor(x1*S);X++){const s=(X/S-x0)/l,u=at(s),w=Math.max(1,at(s+1/S/l)-u),t=mix(t0,t1,s);c.drawImage(board,Math.min(u,board.width-w),0,w,board.height,X,t*S,1,(mix(b0,b1,s)-t)*S)}}
const spotOn=([x0,t0,b0,x1,t1,b1],u,v)=>{const z0=1/(b0-t0),z1=1/(b1-t1),x=((1-u)*x0*z0+u*x1*z1)/((1-u)*z0+u*z1),s=(x-x0)/(x1-x0),t=mix(t0,t1,s),b=mix(b0,b1,s);return[x,mix(t,b,v),b-t]};
function hangOn(works,bw,bh,tall,wall){let hs=works.map(w=>tall*(w.ratio<1.15?.86:1)),gap=66,sum=()=>works.reduce((a,w,i)=>a+hs[i]*w.ratio,0)+gap*(works.length-1);const k=Math.min(1,(bw-120-gap*(works.length-1))/(sum()-gap*(works.length-1)));hs=hs.map(h=>h*k);let x=(bw-sum())/2;
 return works.map((w,i)=>{const h=hs[i],b={w,x,y:bh*.45-h/2,W:h*w.ratio,h,wall,bw,bh};x+=b.W+gap;return b})}
function room(photo,works,lit){const c=canvas(U*S,V*S),q=c.getContext('2d'),w=c.width,h=c.height;q.imageSmoothingQuality='high';q.drawImage(photo,0,0,w,h);
 const tint=(l,a)=>{const m=q.createLinearGradient(0,0,w,h*.45);l.forEach((x,i)=>m.addColorStop(i/(l.length-1),x));q.save();q.globalCompositeOperation='multiply';q.globalAlpha=a;q.fillStyle=m;q.fillRect(0,0,w,h);q.restore()};
 if(lit<0)tint(['#46bfae','#1f9298','#12657c'],.86);else{tint(['#14756b','#0c4a52','#07323e'],1);q.fillStyle='rgba(0,20,28,.36)';q.fillRect(0,0,w,h)}
 for(const wall of[WALL,FAR]){const l=works.filter(b=>b.wall===wall);if(!l.length)continue;const b=canvas(l[0].bw,l[0].bh),d=b.getContext('2d');d.imageSmoothingQuality='high';
  for(const p of l){if(lit!==0){const G=d.createRadialGradient(p.x+p.W/2,p.y+p.h*.42,0,p.x+p.W/2,p.y+p.h*.42,Math.max(p.W,p.h)*1.15);G.addColorStop(0,`rgba(255,238,198,${lit>0?.62:.26})`);G.addColorStop(1,'rgba(255,238,198,0)');d.fillStyle=G;d.fillRect(0,0,b.width,b.height)}}
  for(const p of l){d.save();d.shadowColor='rgba(0,14,20,.65)';d.shadowBlur=20;d.shadowOffsetY=9;d.fillStyle='#0b0e0f';d.fillRect(p.x-6,p.y-6,p.W+12,p.h+12);d.restore();d.fillStyle='#f4f5f1';d.fillRect(p.x-4,p.y-4,p.W+8,p.h+8);d.drawImage(p.w._m,p.x,p.y,p.W,p.h);if(lit===0){d.fillStyle='rgba(0,26,34,.66)';d.fillRect(p.x-6,p.y-6,p.W+12,p.h+12)}}
  lay_(q,b,wall)}
 const s=works.find(b=>b.stand);if(s&&lit>=0){const m=s.w._m,sh=STAND.h*S,sw=sh*m.naturalWidth/m.naturalHeight,x=STAND.x*S-sw/2,y=STAND.y*S-sh;
  if(lit){const G=q.createRadialGradient(STAND.x*S,y+sh*.36,0,STAND.x*S,y+sh*.36,sh*.72);G.addColorStop(0,'rgba(255,228,168,.52)');G.addColorStop(1,'rgba(255,228,168,0)');q.fillStyle=G;q.fillRect(0,0,w,h)}
  const f=q.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'rgba(0,12,16,.75)');f.addColorStop(1,'rgba(0,12,16,0)');q.save();q.translate(STAND.x*S,STAND.y*S-4*S);q.scale(sw*.78,sh*.055);q.fillStyle=f;q.fillRect(-1,-1,2,2);q.restore();
  const t=canvas(sw,sh),d=t.getContext('2d');d.imageSmoothingQuality='high';d.drawImage(m,0,0,t.width,t.height);if(!lit){d.globalCompositeOperation='source-atop';d.fillStyle='rgba(1,28,36,.8)';d.fillRect(0,0,t.width,t.height)}q.drawImage(t,x,y,sw,sh)}
 return c}
// each lamp is a soft-edged piece of the fully lit room, laid over the dark one
function lamps(full,works){return works.map(b=>{let x,y,rx,ry;if(b.stand){x=STAND.x;y=STAND.y-STAND.h*.5;rx=STAND.h*.62;ry=STAND.h*.74}else{const[a,,k]=spotOn(b.wall,(b.x+b.W/2)/b.bw,.5),z=k/b.bh;[x,y]=spotOn(b.wall,(b.x+b.W/2)/b.bw,(b.y+b.h/2)/b.bh);rx=(b.W*.5+170)*z*.95;ry=(b.h*.5+230)*z}
 const c=canvas(rx*2*S,ry*2*S),d=c.getContext('2d');d.drawImage(full,(rx-x)*S,(ry-y)*S);d.globalCompositeOperation='destination-in';d.translate(c.width/2,c.height/2);d.scale(c.width/2,c.height/2);const G=d.createRadialGradient(0,0,b.stand?.42:.5,0,0,1);G.addColorStop(0,'#000');G.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=G;d.fillRect(-1,-1,2,2);return{c,x:x-rx,y:y-ry,w:rx*2,h:ry*2}})}
async function fetch_(o){const src=cv.dataset.room,E=o.lead,wall=E.works.filter(w=>o.shape(w)==='wall'),st=E.works.find(w=>o.shape(w)==='stand'&&w.cut),own=(E.show?.hosts||[]).map(id=>wall.find(w=>w.id===id)).filter(Boolean),pick=(own.length?own:wall).slice(0,4).concat(st||[]);
 const at=n=>o.first(src.replace(/[^\/]+$/,n)),[photo,b1,b2]=await Promise.all([o.first(o.fit(src),src),at('s1-b.webp'),at('s2-b.webp'),...pick.map(o.face)]);hair=[b1,b2].filter(Boolean);if(!photo)return;
 const have=pick.filter(w=>w._m?.naturalWidth&&w!==st),far=have.length>3?have.splice(have.findIndex(w=>w.ratio<1.2)>=0?have.findIndex(w=>w.ratio<1.2):3,1):[];
 const works=[...(have.length?hangOn(have,1000,560,215,WALL):[]),...(far.length?hangOn(far,420,380,190,FAR):[]),...(st?._m?.naturalWidth?[{stand:true,w:st}]:[])];
 S=Math.min(1,photo.naturalWidth/U);mask=canvas(U*S,V*S);mg=mask.getContext('2d');done=-1;
 day=room(photo,works,-1);night=room(photo,works,0);spots=lamps(room(photo,works,1),works);key='';return true}

/* ---------- following the scroll ---------- */
function fitted(){W=Math.round(cv.offsetWidth*D);H=Math.round(cv.offsetHeight*D);cv.width=W;cv.height=H;g=cv.getContext('2d');lay=canvas(W,H);lg=lay.getContext('2d')}
// on a phone the eye walks along the hall from the pictures to the sculpture; on a wide screen it only leans in
function view(c){const ar=W/H,w0=Math.min(1640,1084*ar),far=w0<1200,w=w0*(1-c*(far?.0:.07)),h=w/ar,xa=far?Math.max(0,118-(w0-500)*.18):30,xb=far?STAND.x-w*.5:86;return{far,x:mix(xa,xb,c),y:Math.min(mix(292,far?262:300,c),V-h),w}}
function hall(o){const sec=$('hostp'),r=sec.getBoundingClientRect(),L=sec.offsetHeight-o.vh;if(r.bottom<-20||r.top>o.vh)return;
 const p=o.still?0:cl(-r.top/Math.max(1,L)),t=o.still?1:born===null?0:cl((o.time-born)/3);
 if(loaded===true&&(t>.62||p>.02)&&auto<1)auto=o.still?1:Math.min(1,auto+Math.min(o.dt,200)/3400);
 // the paint always catches up with the scroll at its own pace, and night waits until the room is finished
 const goal=loaded===true?Math.max(FIRST*(o.still?1:sm(auto)),p>.02?FIRST+(1-FIRST)*cl((p-.02)/.52):0):0;shown=o.still||shown<0?goal:Math.abs(goal-shown)<.0005?goal:shown+(goal-shown)*(1-Math.exp(-Math.min(o.dt,200)/230));
 const qq=shown,full=sm(qq,.88,1),c=sm(p,.1,.7),n=sm(p,.54,.72)*full,k=[t.toFixed(4),qq.toFixed(4),p.toFixed(4),W,H].join();
 if(k===key)return;key=k;
 if(!o.still&&(late=o.dt>30&&o.dt<400?late+1:Math.max(0,late-.5))>24&&D>.8){D*=.75;late=0;fitted()}// a slow phone gets a slightly softer picture instead of a stutter
 const v=view(c),z=W/v.w;g.clearRect(0,0,W,H);if(qq<1)rulers(g,t,v,z);
 if(qq>0){const put=(x,im,a=1)=>{x.globalAlpha=a;x.drawImage(im,-v.x*z,-v.y*z,U*z,V*z);x.globalAlpha=1};let x=g;
  if(qq<1){const f=brush(qq);x=lg;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);put(x,mask);if(done<SWEEP.length){x.save();x.setTransform(z,0,0,z,-v.x*z,-v.y*z);sweep(x,done,f*f*(3-2*f));x.restore()}x.globalCompositeOperation='source-in'}
  if(n<1)put(x,day);x.globalCompositeOperation=qq<1?'source-atop':'source-over';if(n>0)put(x,night,n);
  spots.forEach((s,i)=>{const a=o.still?0:sm(p,v.far?.66:.64+i*.045,v.far?.82:.74+i*.045)*full;if(a>0){x.globalAlpha=a;x.drawImage(s.c,(s.x-v.x)*z,(s.y-v.y)*z,s.w*z,s.h*z);x.globalAlpha=1}});
  if(qq<1){const a=sm(qq,.93,1);g.drawImage(lay,0,0);if(a>0)put(g,day,a)}}
 sec.style.setProperty('--n',sm(p,.3,.75).toFixed(3))}

/* ---------- the plan: about fifty guests come in and find a place ---------- */
const NS='http://www.w3.org/2000/svg',el=(t,a,to)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);to?.append(e);return e};
function draft(o){if(plan)return;const s=$('plan-h');let n=400;const wob=(x0,y0,x1,y1,over=7)=>{const L=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/L,uy=(y1-y0)/L,m=Math.max(2,Math.round(L/60)),k=++n;let d='';for(let i=0;i<=m;i++){const t=-over*h1(k)+(L+over*(h1(k)+h1(k+.4)))*i/m,e=1.3*Math.sin(t*.02+h1(k+.2)*9);d+=(i?'L':'M')+(x0+ux*t-uy*e).toFixed(1)+' '+(y0+uy*t+ux*e).toFixed(1)}return d};
 const ln=(d,c='')=>el('path',{d,pathLength:1,class:'ln '+c},s),box=(x,y,w,h,c)=>ln(wob(x,y,x+w,y)+wob(x+w,y,x+w,y+h)+wob(x+w,y+h,x,y+h)+wob(x,y+h,x,y),c);
 // outer and inner face of the walls, the way in, two columns, the bar
 ln(wob(40,40,960,40),'b');ln(wob(960,40,960,660),'b');ln(wob(40,40,40,660),'b');ln(wob(40,660,610,660),'b');ln(wob(730,660,960,660),'b');
 ln(wob(62,62,938,62));ln(wob(938,62,938,638));ln(wob(62,62,62,638));ln(wob(62,638,610,638));ln(wob(730,638,938,638));ln(wob(610,638,610,660,2));ln(wob(730,638,730,660,2));
 ln(wob(730,660,730,540,3));ln('M610 660A120 120 0 0 1 730 540','f');
 for(const[x,y]of[[330,250],[560,300]]){box(x,y,52,52);ln(wob(x,y+52,x+52,y,0)+wob(x,y+26,x+26,y,0)+wob(x+26,y+52,x+52,y+26,0),'f')}
 box(800,150,58,330);ln(wob(815,160,815,470,0),'f');ln(wob(40,700,960,700,0),'f');ln(wob(40,690,40,710,0),'f');ln(wob(960,690,960,710,0),'f');ln(wob(1000,40,1000,660,0),'f');ln(wob(990,40,1010,40,0),'f');ln(wob(990,660,1010,660,0),'f');
 // the works on the walls, and the sculpture on its stand
 const P=[['#d8452f',130,66,90,9],['#142a8c',270,66,130,9],['#1a9c90',450,66,80,9],['#c1902f',590,66,120,9],['#142a8c',66,170,9,110],['#d8452f',66,350,9,80],['#006b4a',66,490,9,90],['#1a9c90',250,625,120,9],['#c1902f',430,625,90,9]];P.forEach(([f,x,y,w,h])=>el('rect',{x,y,width:w,height:h,fill:f,class:'wk'},s));el('circle',{cx:455,cy:455,r:20,class:'ln',pathLength:1},s);el('circle',{cx:455,cy:455,r:8,fill:'#c1902f',class:'wk'},s);
 // fifty places: near the works, in twos and threes, never on top of one another
 const at=[],ok=(x,y)=>x>98&&x<770&&y>96&&y<606&&!(x>308&&x<404&&y>228&&y<324)&&!(x>538&&x<634&&y>278&&y<374)&&Math.hypot(x-455,y-455)>44&&!(x>600&&y>520)&&at.every(a=>Math.hypot(a[0]-x,a[1]-y)>25);
 const hub=P.map(([,x,y,w,h])=>[x+w/2+(w<h?60:0),y+h/2+(w<h?0:y<300?58:-58)]).concat([[455,455],[740,250],[740,400]]);let k=0;while(at.length<50&&k<4000){k++;const c=hub[k%hub.length],a=h1(k*1.7)*6.283,r=(18+h1(k*2.3)*66)*(1+k/2600),x=c[0]+Math.cos(a)*r,y=c[1]+Math.sin(a)*r;if(ok(x,y))at.push([x,y])}
 const col=['#142a8c','#142a8c','#0f8f86','#01222b','#006b4a'];plan={s,dots:at.map(([x,y],i)=>({x,y,c:el('circle',{r:9,fill:col[i%5],class:'gu'},s),mx:mix(670,x,.35),my:mix(600,y,.12)}))}}
function guests(o){if(!plan)return;const r=plan.s.getBoundingClientRect();if(r.bottom<-50||r.top>o.vh+50)return;const q=o.still?1:cl((o.vh*.94-r.top)/(o.vh*.42+r.height*.55)),k=q.toFixed(3);if(plan.k===k)return;plan.k=k;plan.s.style.setProperty('--q',sm(q,0,.42).toFixed(3));
 plan.dots.forEach((d,i)=>{const t=sm(q,.3+i/50*.48,.52+i/50*.48),u=1-t,x=u*u*670+2*u*t*d.mx+t*t*d.x,y=u*u*742+2*u*t*d.my+t*t*d.y;d.c.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);d.c.style.opacity=cl(t*9)})}
// the corner of every architect's drawing says whose work it is. Here: whose evening
function corner(o){const n=o.nights.find(e=>e.sponsor)||null,row=(name,who,c)=>`<div class="${c}"><span>${o.two({fa:'شب',en:'Evening'},'small')}${o.two(name,'b')}</span><span>${o.two({fa:'حامی',en:'Sponsor'},'small')}${o.two(who,'b')}</span></div>`;
 $('corner').innerHTML=(n?row(n.name,n.sponsor,'was'):'')+row(o.next.name,{fa:'نام شما',en:'Your name'},'yours')}

window.hostRoom={
 size(o){o0=o;cv=$('hall-c');if(!cv.offsetWidth)return;D=Math.min(devicePixelRatio||1,o.small?2:1.5);fitted();rule();key='';draft(o);if(plan)plan.k='';if(!loaded){loaded='…';fetch_(o).then(ok=>{loaded=ok||false;key=''}).catch(()=>loaded=false)}},
 enter(o){corner(o);born=o.still||scrollY>40?-9:o.time+.35;if(!o.still&&scrollY<=40)auto=shown=0;else{auto=1;shown=-1}late=0;key='';const h=[...$('hostp').querySelectorAll('.ln>span')];if(!o.still&&scrollY<=40)gsap.fromTo(h,{yPercent:115},{yPercent:0,duration:1.2,stagger:.14,delay:.5,ease:'expo.out',overwrite:true})},
 tick(o){if(!cv||!W)return;hall(o);guests(o)}};
}
