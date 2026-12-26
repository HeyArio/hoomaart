{
const $=i=>document.getElementById(i),root=document.documentElement,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:859px)'),touch=matchMedia('(hover:none)').matches;
const FEATHER='M6 31C8 16 18 6 34 5c-1 15-10 25-25 27l12-13',en=()=>root.lang==='en';
// wall, text, painted line, light, button (paint, over-paint, words)
const PAL=[['#02404d','#f1faf6','#0a6b78','rgba(60,200,200,.34)','#1cc5b7','#fff','#01222b'],['#b5e6da','#01222b','#45c4b4','rgba(255,255,255,.8)','#142a8c','#006b4a','#fff'],['#142a8c','#f1faf6','#2a50d8','rgba(80,140,255,.42)','#1cc5b7','#fff','#01222b'],['#007480','#fff','#025866','rgba(120,240,220,.36)','#142a8c','#01222b','#fff'],['#00553c','#f1faf6','#087a55','rgba(60,220,150,.3)','#1cc5b7','#fff','#01222b'],['#9ed2ee','#01222b','#5ba9e0','rgba(255,255,255,.75)','#142a8c','#006b4a','#fff']];
// W: works on the wall [id, fa, en, ratio, hanging height, room, label, image]. Everything is filled by hang().
let E,LEAD,W=[],EX=[],R=[],pg='home',X=0;const src=w=>w[7],T=w=>en()?w[2]:w[1],esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),two=(o,tag='span')=>`<${tag} data-en="${esc(o.en||o.fa)}">${esc(o.fa||o.en)}</${tag}>`;
const KIND={painting:['نقاشی','Painting'],photography:['عکاسی','Photography'],print:['چاپ دستی','Printmaking'],sculpture:['مجسمه','Sculpture'],calligraphy:['خوشنویسی','Calligraphy']};
const img=w=>w.img||`/site/i/${w.id}.jpg`,shape=w=>w.category==='sculpture'?'stand':w.ratio>2.6?'long':'wall';
const label=w=>{const f=k=>[w.artist?.[k],w.medium?.[k]||KIND[w.category]?.[k==='fa'?0:1]].filter(Boolean).join(k==='fa'?'، ':', ');return[f('fa'),f('en')]};
const kinds=k=>{const l=[...new Set(E.works.map(w=>KIND[w.category]?.[k]).filter(Boolean))];if(!l.length)return'';const s=l.length>1?l.slice(0,-1).join(k?', ':'، ')+(k?' and ':' و ')+l.at(-1):l[0];return k?s[0]+s.slice(1).toLowerCase():s};
const lines=s=>{const a=s.trim().split(/\s+/);if(a.length<2)return[s];let best=1,min=1e9;for(let i=1;i<a.length;i++){const d=Math.max(a.slice(0,i).join(' ').length,a.slice(i).join(' ').length);if(d<min){min=d;best=i}}return[a.slice(0,best).join(' '),a.slice(best).join(' ')]};
const big=(o,x='')=>{const f=lines(o.fa||o.en),g=lines(o.en||o.fa),n=Math.max(f.length,g.length),L=Math.max(...f.map(s=>s.length)),G=Math.max(...g.map(s=>s.length));return`<div class="big" style="--fit:${Math.min(1,9/L).toFixed(3)};--fit-en:${Math.min(1,8.6/G).toFixed(3)}"><h2>${Array.from({length:n},(_,i)=>`<span class="ln"><span data-en="${esc(g[i]||'')}">${esc(f[i]||'')}</span></span>`).join('')}</h2>${x}</div>`};
const work=i=>{const w=W[i];return`<div class="work" style="--ar:${w[3]};--h0:${w[4]}"><button data-w="${i}" aria-label="${esc(w[2])}"><span class="frame"><img src="${src(w)}" alt="${esc(w[2])}" draggable="false"></span></button><p class="cap">${two({fa:w[1],en:w[2]},'b')}${two({fa:w[6][0],en:w[6][1]})}</p></div>`};
const bare=(ar,h)=>`<div class="work bare" style="--ar:${ar};--h0:${h}"><span class="frame"></span></div>`;

// what a picture's own colours are, so a room can be painted to suit it
const hue=w=>{const c=document.createElement('canvas');c.width=c.height=12;const g=c.getContext('2d',{willReadFrequently:true});try{g.drawImage(w._m,0,0,12,12);const d=g.getImageData(0,0,12,12).data;let a=[0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)a[k]+=d[i+k]/144;return a}catch{return[128,128,128]}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function plaster(cols){const used=PAL.map(()=>0),out=[];for(const c of cols){let b=0,top=-1e9;PAL.forEach((p,i)=>{const q=rgb(p[0]),d=Math.hypot((q[0]-c[0])*.8,q[1]-c[1],(q[2]-c[2])*.9)/90-used[i]*1.1-(out.at(-1)===i?9:0)-(out.at(-2)===i?1.2:0);if(d>top){top=d;b=i}});used[b]++;out.push(b)}return out}

function rooms_(){const wall=E.works.filter(w=>shape(w)==='wall'),tall=Math.max(0,...wall.map(w=>+w.h||0)),S=[];W=[];
 // hang by real height when it is known, otherwise by a rhythm of large and small
 const plan=[];for(let i=0,k=0;i<wall.length;k++){const n=k&&k%2&&i+1<wall.length?2:1;plan.push(wall.slice(i,i+n));i+=n}
 const paints=plaster(plan.length?plan.map(g=>hue(g[0])):[[250,250,250],[10,20,90]]);R=paints.map(i=>PAL[i]);
 plan.forEach((g,r)=>g.forEach((w,j)=>W.push([w.id,w.title.fa||w.title.en,w.title.en||w.title.fa,w.ratio,w.h&&tall?Math.max(24,64*w.h/tall):j?36:w.ratio<1.15?58:62,r,label(w),img(w),w])));
 let n=0;plan.forEach((g,r)=>{const a=g.map(()=>work(n++)).join('');S.push(g.length>1?a:big(g[0].title)+a)});
 if(!plan.length)S.push(big({fa:'دیوارها خالی‌اند',en:'The walls are empty'})+bare(1.5,56),bare(.8,60)+bare(1.4,32)+big({fa:'شب بعدی در راه است',en:'The next evening is coming'},`<button class="paint wait" data-ask="next">${two({fa:'درخواست دعوت',en:'Request an invitation'})}</button>`));
 $('track').innerHTML=S.map((h,r)=>`<div class="room" style="--fg:${R[r][1]};--gl:${R[r][3]};--a:${R[r][4]};--b:${R[r][5]};--t:${R[r][6]}">${h}</div>`).join('');
 $('walls').innerHTML=R.map((r,i)=>`<div style="--bg:${r[0]}"><i class="tex"></i><i class="floor"></i>${R[i+1]?`<i class="jamb" style="--nb:${R[i+1][0]}"></i>`:''}</div>`).join('');
 $('plan').innerHTML=R.map((r,i)=>`<button data-r="${i}" aria-label="Room ${i+1}"><i style="background:${r[0]}"></i></button>`).join('')+`<svg class="feather" id="you" viewBox="0 0 40 40" aria-hidden="true"><path d="${FEATHER}"/></svg>`}

// the opening: this evening's first work goes up in the living room, by day, dusk and night
const base=['r-day','r-dusk','r-night'].map(n=>{const m=new Image;m.src=`/site/i/${n}.jpg`;return m});
function dress(){const E=LEAD,lead=E.works.find(w=>shape(w)==='wall'),st=E.works.find(w=>shape(w)==='stand'&&w.cut),cs=all('.flat canvas'),X=small.matches?1800:2600;
 base.forEach((m,k)=>{if(!m.naturalWidth)return;const c=cs[k],g=c.getContext('2d');c.width=X;c.height=Math.round(X*m.height/m.width);const H=c.height;g.drawImage(m,0,0,X,H);
  if(lead){const ar=lead.ratio,w=Math.min(X*.25,H*.262*ar),h=w/ar,p=X*.0068,l=Math.max(2,X*.0021),x=X*.492-w/2,y=H*.366-h/2;g.save();g.shadowColor=`rgba(0,14,20,${[.5,.55,.8][k]})`;g.shadowBlur=X*.016;g.shadowOffsetY=X*.008;g.fillStyle='#0b0e0f';g.fillRect(x-p-l,y-p-l,w+2*(p+l),h+2*(p+l));g.restore();g.fillStyle='#f4f5f1';g.fillRect(x-p,y-p,w+2*p,h+2*p);g.drawImage(lead._m,x,y,w,h);if(k===1){g.fillStyle='rgba(20,90,120,.16)';g.fillRect(x-p-l,y-p-l,w+2*(p+l),h+2*(p+l))}}
  if(st){const h=H*.70,w=h*st._m.width/st._m.height,t=document.createElement('canvas');t.width=w;t.height=h;const q=t.getContext('2d');q.drawImage(st._m,0,0,w,h);q.globalCompositeOperation='source-atop';if(k===1){q.fillStyle='rgba(14,40,140,.5)';q.fillRect(0,0,w,h)}if(k===2){const s=q.createRadialGradient(w/2,h*.28,h*.08,w/2,h*.3,h*.55);s.addColorStop(0,'rgba(0,16,30,.12)');s.addColorStop(1,'rgba(0,14,28,.93)');q.fillStyle=s;q.fillRect(0,0,w,h)}g.save();g.filter=`blur(${X*.006}px)`;g.fillStyle='rgba(6,20,28,.4)';g.fillRect(X*.15-w*.52,H*.94,w*1.04,H*.02);g.restore();g.drawImage(t,X*.15-w/2,H*.955-h)}
  room?.image(k+1,'DEN'[k],c)})}

let rooms,walls,works,bigs,jambs,plans;
const all=q=>[...document.querySelectorAll(q)],tops=all('.top .logo,.top nav>*');

/* ---------- paint surfaces ---------- */
let room=null,marble=null;
try{room=new Paint($('gl1'),ROOM,.9);marble=new Paint($('gl2'),MARBLE,small.matches?.8:.7)}catch(e){room=marble=null;root.classList.add('nogl')}
// the name and feather, drawn once and floated in the marbling
function nameplate(){if(!marble)return;const f=$('foot'),w=f.clientWidth,h=f.clientHeight,k=Math.min(2,1600/w),c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
 const s=en()?'Hooma Art':'هوما آرت',narrow=w<860;g.direction=en()?'ltr':'rtl';g.font="900 100px Sahel,'Sahel Latin'";const m=g.measureText(s),fs=Math.min(100*w*.93/m.width,h*(narrow?.4:.56));g.font=`900 ${fs}px Sahel,'Sahel Latin'`;const mm=g.measureText(s);g.textAlign='center';g.fillStyle='#f00';const base=h-Math.max(narrow?82:46,h*.065)-mm.actualBoundingBoxDescent;g.fillText(s,w/2,base);
 const top=base-mm.actualBoundingBoxAscent,z=narrow?Math.min(w*.5,h*.24):Math.min(h*.36,w*.24);g.translate(narrow?(en()?w-z-20:20):w/2-z/2,narrow?top-z-14:Math.max(h*.05,top-z*1.02));g.scale(z/40,z/40);g.strokeStyle='#0f0';g.lineWidth=2.6;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(FEATHER));marble.image(1,'W',c)}

/* ---------- measuring ---------- */
let vw,vh,tw,span,dir=1,openH,wallY,eveY,pos=0,rx=[],wx=[],bx=[];
function size(){vw=root.clientWidth;vh=$('probe').offsetHeight;dir=en()?-1:1;openH=wallY=eveY=1e9;const c=$('line'),d=Math.min(devicePixelRatio||1,1.5),flat=root.classList.contains('calm');
 if(pg==='home'){openH=$('light').offsetHeight;eveY=$('door').offsetTop+(flat?0:vh*1.15);room?.size();sheet(0)}
 if(pg==='evening'){tw=$('track').offsetWidth;walls.forEach((d,i)=>d.style.width=rooms[i].offsetWidth+'px');
  $('works').style.height=Math.round((tw-vw)*(small.matches?1.25:1)+vh*2)+'px';
  const off=e=>{let x=0;while(e&&e!==$('track')){x+=e.offsetLeft;e=e.offsetParent}return x};
  rx=rooms.map(r=>[off(r),r.offsetWidth]);wx=works.map(w=>off(w)+w.offsetWidth/2);bx=bigs.map(b=>off(b)+b.offsetWidth/2);
  const pw=Math.min(vw-40,640);plans.forEach((b,i)=>b.style.setProperty('--n',rx[i][1]/tw*pw));wallY=$('works').offsetTop;span=$('works').offsetHeight-vh*2;
  c.width=vw*d;c.height=vh*.87*d;c.getContext('2d').setTransform(d,0,0,d,0,0);brushPath()}
 marble?.size();nameplate();draw()}
const walkAt=y=>cl((y-wallY-vh)/span)*(tw-vw),left=walk=>dir>0?vw-tw+walk:-walk;

/* ---------- the painted line: one stroke through every room ---------- */
let P=[],NB=26,rough=[];
const hash=n=>{n=Math.sin(n*127.1)*43758.5453;return n-Math.floor(n)},ns=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return mix(hash(i),hash(i+1),u)};
function brushPath(){P=[];const H=vh*.87,loops=Math.max(5,Math.round(tw/(small.matches?1.9*vw:1.05*vw))),rad=Math.min(vw*.24,H*.42),N=Math.round(tw/9);
 for(let i=0;i<=N;i++){const t=i/N,th=t*Math.PI*2*loops-1.57;const s=t*tw+Math.sin(th)*rad*(.75+.5*ns(t*9)),y=H*(.47+.1*Math.sin(t*17))-Math.cos(th)*H*(.27+.12*ns(t*7+40));P.push([s,y,0,0,0,t*tw])}
 for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;P[i][2]=-(b[1]-a[1])/l;P[i][3]=(b[0]-a[0])/l;P[i][4]=H*(.034+.05*ns(i*.018)+.018*Math.abs(P[i][3]))}
 rough=Array.from({length:NB},(_,j)=>({o:(j/(NB-1))*2-1,k:hash(j+3),w:.7+hash(j+9)*1.1}))}
let head=0;
function drawLine(walk){const g=$('line').getContext('2d'),H=vh*.87;g.clearRect(0,0,vw,H);
 const goal=walk+vw*(small.matches?.9:.72);head+=(goal-head)*(still?1:.09);const x0=left(walk),toX=s=>dir>0?x0+tw-s:x0+s;
 g.lineCap='round';g.globalAlpha=.6;let a=P.findIndex(p=>p[5]>walk-vw*.5);if(a<0)a=0;
 for(let r=0;r<R.length;r++){const[l,w]=rx[r],sx=x0+l;if(sx>vw||sx+w<0)continue;g.save();g.beginPath();g.rect(sx,0,w+.6,H);g.clip();g.strokeStyle=R[r][2];
  for(const b of rough){const ex=head-b.k*vw*.05-Math.abs(b.o)*vw*.015;g.beginPath();let on=0;
   for(let i=a;i<P.length;i++){const p=P[i];if(p[5]>ex||p[5]>walk+vw*1.6)break;const x=toX(p[0]),dry=ns(i*.055+b.k*90);if(x<-80||x>vw+80||dry<.16+.3*Math.max(0,Math.abs(b.o)-.55)){on=0;continue}
    const y=p[1]+p[3]*b.o*p[4],xx=x+(dir>0?-1:1)*p[2]*b.o*p[4];on?g.lineTo(xx,y):g.moveTo(xx,y);on=1}
   g.lineWidth=b.w*vh*.0068;g.stroke()}
  g.restore()}}

/* ---------- through the feather ---------- */
function sheet(p){const z=Math.min(vw*(small.matches?.7:.34),vh*.62)/40,k=Math.pow(1+p*3.2,3.4)*z,cx=vw*(small.matches?.5:(dir>0?.27:.73)),cy=vh*(small.matches?.34:.5),X=mix(cx,vw/2,p),Y=mix(cy,vh/2,p),px=26,py=13.5,e=1-sm(p,0,.12),ax=mix(20,px,1-e),ay=mix(19,py,1-e);
 const m=(a,b)=>`${(X+(a-ax)*k).toFixed(1)} ${(Y+(b-ay)*k).toFixed(1)}`;
 $('hole').setAttribute('d',`M0 0H${vw}V${vh}H0ZM${m(6,31)}C${m(8,16)} ${m(18,6)} ${m(34,5)}C${m(33,20)} ${m(24,30)} ${m(9,32)}Z`);
 $('vein').setAttribute('d',`M${m(9,32)}L${m(21,19)}`);$('vein').setAttribute('stroke-width',(2.2*k).toFixed(1))}

/* ---------- everything that follows the scroll ---------- */
const say=gsap.timeline({paused:true}).set('#say',{visibility:'visible'}).from('#say .ln>span',{yPercent:115,duration:1.1,stagger:.12,ease:'expo.out'}).from('#say .paint',{clipPath:'inset(-10% 0 -10% 100%)',duration:.8,ease:'power3.inOut'},.35);
const eveT=gsap.timeline({paused:true}).set('#etxt',{visibility:'visible'}).from('#etxt .ln>span',{yPercent:115,duration:1.1,stagger:.12,ease:'expo.out'}).from('#etxt p',{opacity:0,y:24,duration:.8,stagger:.12},.4);
let sayOn=0,eveOn=0,words=[],cur=0,V={a:0,b:0,x:0,i:still?1:0,z:1.07};
const play=(t,on)=>on?t.timeScale(1).play():t.timeScale(2.4).reverse();
function split(){const h=$('state');h.innerHTML=h.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');words=[...h.children]}
function draw(speed=0){const y=pos;
 if(pg==='home'){const flat=root.classList.contains('calm'),p=cl(y/(openH-vh*2));
  V.a=cl((p-.02)/.42);V.b=cl((p-.46)/.34);V.x=flat?0:cl((y-(openH-vh*2))/(vh*.95));V.zz=V.z+sm(p,.3,1)*.06+V.x*.12;
  $('pin').style.visibility=V.x<1?'visible':'hidden';$('pin').style.opacity=1-sm(V.x,0,1);if(!room){$('f1').style.opacity=V.a;$('f2').style.opacity=V.b}
  $('hint').style.visibility=p>.02?'hidden':'visible';const so=p>.84&&V.x<.18;if(so!=sayOn){sayOn=so;play(say,so)}
  const ep=(y-eveY)/(vh*1.9);if(ep>-.8&&ep<1.6){const q=cl(ep/.7);sheet(Math.pow(q,1.5));$('sheet').style.visibility=q>=1?'hidden':'visible';$('word').style.transform=`translate(${(dir*Math.pow(q,1.3)*vw*1.1).toFixed(1)}px,${small.matches?'20%':'-50%'})`;$('pic').style.transform=`scale(${(1.12-.12*sm(ep,0,1)).toFixed(4)})`;const eo=ep>.6;if(eo!=eveOn){eveOn=eo;play(eveT,eo)}}}
 if(pg==='evening'){X=cl((y-wallY)/(vh*.95));const cv=$('cover').firstElementChild;cv.style.opacity=1-X;cv.style.visibility=X<1?'visible':'hidden';$('eve-p').style.transform=still?'':`scale(${(1+X*.05).toFixed(4)})`;
  if(y>wallY-vh&&y<wallY+$('works').offsetHeight){const walk=walkAt(y),L=left(walk);$('track').style.transform=$('walls').style.transform=`translate3d(${dir*walk}px,0,0)`;
   works.forEach((w,i)=>{const d=(L+wx[i]-vw/2)/vw;if(Math.abs(d)>1.4)return;w.style.setProperty('--lit',(1-sm(Math.abs(d),small.matches?.5:.4,.95)).toFixed(3));w.style.transform=still?'':`rotateY(${cl(d*-9+speed*dir*.05,-10,10).toFixed(2)}deg) translateZ(${(-Math.abs(d)*45).toFixed(1)}px)`});
   bigs.forEach((b,i)=>{const d=(L+bx[i]-vw/2)/vw;b.style.transform=still?'':`translateX(${(d*vw*.07).toFixed(1)}px)`;if(X>.35&&Math.abs(d)<.78)b.classList.add('in');else if(Math.abs(d)>1.2)b.classList.remove('in')});
   jambs.forEach((j,i)=>{const e=dir>0?vw/2-(L+rx[i][0]):L+rx[i][0]+rx[i][1]-vw/2;j.style.transform=`scaleX(${cl(e/vw*2)})`});
   cur=Math.max(0,rx.findIndex(([l,w])=>L+l<=vw/2&&L+l+w>vw/2));
   const q=plans[cur],f=cl((vw/2-L-rx[cur][0])/rx[cur][1]);$('you').style.transform=`translateX(${q.offsetLeft+f*q.offsetWidth}px) rotate(${cl(speed*.2,-14,14)}deg)`;drawLine(walk)}}
 if(pg==='artists'){
  lis.forEach(l=>{const r=l.getBoundingClientRect();l.style.setProperty('--w',sm((vh*.98-r.top)/(vh*.36),0,1).toFixed(3))})}
 // the menu takes the colour it needs from whatever is behind it
 const at=i=>{const q=typeof i==='string'?$(i):i,b=q.getBoundingClientRect();return b.height>0&&b.top<=38};$('top').classList.toggle('away',!menuOn&&$('foot').getBoundingClientRect().top<vh*.45);let k='#01222b',mixd=0,floor,phs=null;
 if(at('foot'))k='#f1faf6';else if(pg==='visit')k='#142a8c';else if(pg==='hosts')k='#f1faf6';else if(pg==='evenings')phs=all('.past .ph').map(n=>n.getBoundingClientRect());else if(pg==='home'){if(at('eye')||at('door')||at('next')||V.a>.6||V.i<.5)k='#f1faf6'}
 else if(pg==='evening'){if(at('facts'))k='#f1faf6';else if(at('names'))k='#01222b';else if(floor=[...$('floor').children].filter(at).at(-1))k=floor.dataset.ink;else if(X>.45)mixd=1;else k='#f1faf6'}
 const L=mixd?left(walkAt(y)):0;tops.forEach(n=>{let c=k;if(menuOn)c='#fff';else if(phs){const r=n.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(phs.some(q=>x>q.left&&x<q.right&&y>q.top&&y<q.bottom))c='#f1faf6'}else if(mixd){const r=n.getBoundingClientRect(),m=r.left+r.width/2,i=rx.findIndex(([l,w])=>m>=L+l&&m<L+l+w);if(i>=0){const e=dir>0?m-(L+rx[i][0]):L+rx[i][0]+rx[i][1]-m,j=jambs[i]?jambs[i].getBoundingClientRect().width:0;c=R[e<j?i+1:i][1]}}n.style.setProperty('--k',c)})}
const lis=all('.art li');let menuOn=false;

/* ---------- clock ---------- */
let lenis=null;if(!still&&window.Lenis)lenis=new Lenis({lerp:.075,wheelMultiplier:.9});
let intro=false,wait=null;const goTo=(y,now)=>{if(intro&&!now){wait=y;return}if(lenis)lenis.scrollTo(y,now?{immediate:true,force:true}:{duration:1.8,easing:t=>t<.5?8*t**4:1-((-2*t+2)**4)/2});else scrollTo(0,y)};
let slow=0;const ease=(dt,p)=>{slow=dt>26&&dt<400?slow+1:Math.max(0,slow-.5);if(slow>45&&p.scale>.55){p.scale*=.75;p.size();slow=0}};
let last=0,vis=false,idle=0,lastY=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($('foot'));
const lead={x:0,y:0};
function tick(time,dt){const live=pg==='home'&&V.x<1&&scrollY<openH;window.stage?.({pg,vw,vh,dir,still,small:small.matches,time,dt,lead,moved,touch,tap});if(!still){if(room&&live)ease(dt,room);else if(marble&&vis)ease(dt,marble)}lenis?.raf(time*1000);const y=scrollY,speed=mix(last,y-lastY,.25);lastY=y;last=speed;pos=y;draw(speed);
 if(room&&live&&ready&&!still){if(!still&&(touch||!moved)&&V.i>.6){const q=time*.3;room.brush(.5+.42*Math.sin(q*1.3),.25+.13*Math.sin(q*2.1+1),.5)}room.draw({a:V.a,b:V.b,x:0,i:V.i,z:V.zz},time)}else if(room&&still&&ready&&live)room.draw({a:V.a,b:V.b,x:0,i:1,z:V.zz},0);
 if(marble&&vis){if(!still&&(touch||time-fMove>4)){const q=time*.5;marble.brush(.5+.4*Math.sin(q),.42+.28*Math.sin(q*1.7),.55)}marble.draw({},still?20:time+20)}}
let moved=false,fMove=-9,ready=false;
let tap=-9;const touched=e=>{if(e.pointerType!=='mouse'){lead.x=e.clientX;lead.y=e.clientY;tap=gsap.ticker.time}};addEventListener('pointerdown',touched,{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return touched(e);lead.x=e.clientX;lead.y=e.clientY;moved=true;
 if(pg==='home'&&room&&V.x<1&&V.i>.4)room.brush(e.clientX/vw,1-e.clientY/vh);if(marble&&vis){const r=$('foot').getBoundingClientRect(),v=1-(e.clientY-r.top)/r.height;if(v<1.1){marble.brush(e.clientX/vw,v);fMove=gsap.ticker.time}}},{passive:true});

/* ---------- arriving ---------- */
let introT=null;LEAD=EVENINGS.find(x=>x.id===NOW);
Promise.all([document.fonts.load('900 40px Sahel','هوما'),document.fonts.load("900 40px 'Sahel Latin'",'Ho'),...base.map(m=>m.decode().catch(()=>{})),pictures(LEAD)]).then(async()=>{E=LEAD;dress();stage.paint(LEAD);landing();archive();const r=where();if(r.e&&r.e!==LEAD)await pictures(r.e);hang((r.e||LEAD).id);pg=r.p;turn();say2();split();ready=true;greet();size();lastY=scrollY;gsap.ticker.add(tick);root.classList.add('here');
 const done=()=>{V.i=1;V.z=1;$('hint').style.opacity=1};if(still||pg!=='home'||scrollY>40)return done();
 const lg=document.querySelector('.top .logo'),nav=document.querySelector('.top nav');lenis?.stop();intro=true;gsap.set([lg,nav],{opacity:0});gsap.set('#intro',{opacity:1});gsap.set('#intro path',{strokeDasharray:1,strokeDashoffset:1});if(!room)gsap.set('#pin .flat',{opacity:0});
 introT=gsap.timeline({onComplete(){intro=false;lenis?.start();if(wait!==null){goTo(wait);wait=null}}}).to('#intro path',{strokeDashoffset:0,duration:1.6,ease:'power2.inOut'}).from('#intro .ln>span',{yPercent:115,duration:1,ease:'expo.out'},.8)
  .to(V,{i:1,duration:2.6,ease:'sine.out'},2).to(V,{z:1,duration:3.4,ease:'power2.out'},2).to('#pin .flat',{opacity:1,duration:1},2)
  .to('#intro',{opacity:0,duration:.7},2.2).to([lg,nav],{opacity:1,duration:.8},2.7).to('#hint',{opacity:1,duration:.9},3.3)});
addEventListener('resize',()=>ready&&size());
// anything that changes the page's length later must not leave the sections measured wrong
let tall=0;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(ready&&Math.abs(h-tall)>2&&!turning){tall=h;size();tall=document.body.offsetHeight}}).observe(document.body);small.addEventListener('change',()=>ready&&size());

/* ---------- getting around ---------- */
const goS=(l,w,now)=>{const c=l+w/2,walk=cl(dir>0?tw-c-vw/2:c-vw/2,0,tw-vw);goTo(wallY+vh+walk/(tw-vw)*span,now)};
$('plan').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.r;i?goS(...rx[i]):goTo(wallY+vh)}};
const menu=on=>{menuOn=on;$('menu').classList.toggle('on',on);$('burger').setAttribute('aria-expanded',on);on?lenis?.stop():lenis?.start()};$('burger').onclick=()=>menu(!menuOn);
// every page has its own address: #evenings, #evening-first, #artists, #visit. No address is the landing page.
const where=()=>{const h=location.hash.slice(1),m=h.match(/^evening-(.+)$/),e=m&&EVENINGS.find(x=>x.id===m[1]);return e?{p:'evening',e,k:h}:['evenings','artists','hosts','visit'].includes(h)?{p:h,k:h}:{p:'home',k:'home'}};
const greet=()=>{if(pg==='artists'&&!still)gsap.fromTo(words,{opacity:.12},{opacity:1,duration:1.1,stagger:.07,ease:'sine.out',overwrite:true})};
const been={};let here=where().k,fwd=false,turning=false,then=null;try{history.scrollRestoration='manual'}catch{}
function turn(){all('.page').forEach(n=>n.hidden=n.dataset.p!==pg);const n=pg==='evening'?'evenings':pg;all('.top nav a,.sheet a').forEach(a=>a.hash==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
async function route(){const r=where();if(turning)return;if(r.k===here){fwd=false;return}turning=true;if(menuOn)menu(false);if(now>=0)close();if(intro)introT.progress(1);wait=null;been[here]=scrollY;const y=fwd?0:been[r.k]||0,w=$('wipe'),t=still?0:.5;fwd=false;lenis?.stop();
 try{await Promise.all([gsap.to(w,{autoAlpha:1,duration:t,ease:'sine.inOut'}),r.e&&r.e!==E?pictures(r.e):0]);if(r.e&&r.e!==E)hang(r.e.id);pg=r.p;here=r.k;turn();head=0;X=0;size();lenis?.resize();lenis?.start();goTo(y,1);scrollTo(0,y);pos=lastY=y;last=0;draw();tall=document.body.offsetHeight;greet();$('main').focus({preventScroll:true});if(then){then();then=null}}
 finally{gsap.to(w,{autoAlpha:0,duration:still?0:.7,ease:'sine.inOut',delay:still?0:.08});turning=false}if(where().k!==here)route()}
addEventListener('hashchange',route);const visit=f=>{then=f||null;fwd=true;if(here==='visit'){then?.();then=null;goTo(0)}else location.hash='visit'};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey)return;fwd=true;const k=a.hash.slice(1);if(k===here||(k==='home'&&here==='home')){e.preventDefault();fwd=false;if(menuOn)menu(false);goTo(0)}});
// drag the wall like something hung on rails
let dr=null,dragged=false;const hold=$('hold');
hold.addEventListener('pointerdown',e=>{if(e.button||now>=0)return;dr={x:e.clientX,y:scrollY,id:e.pointerId};dragged=false});
addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const d=e.clientX-dr.x;if(!dragged&&Math.abs(d)<7)return;dragged=true;hold.classList.add('drag');const y=cl(dr.y+dir*d*span/(tw-vw)*1.25,wallY+vh*.96,wallY+vh+span);lenis?lenis.scrollTo(y,{lerp:.16}):scrollTo(0,y)});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{dr=null;hold.classList.remove('drag')});
$('track').addEventListener('focusin',e=>{const i=e.target.dataset.w;if(i!=null&&e.target.matches(':focus-visible')&&now<0){const w=works[i];goS(wx[i]-w.offsetWidth/2,w.offsetWidth)}});

/* ---------- step closer ---------- */
let now=-1,from=null,timer;const N=$('near'),Pc=$('piece');
const put=(r,quick)=>{if(quick)Pc.style.transition='none';Pc.style.transform=`translate(${r.x}px,${r.y}px) scale(${r.w/Pc.offsetWidth})`;if(quick){Pc.offsetWidth;Pc.style.transition=''}};
function target(){const ar=Pc.offsetWidth/Pc.offsetHeight;let bw,bh,cx,cy;if(small.matches){bw=vw-48;bh=innerHeight*.33;cx=vw/2;cy=74+bh/2}else{const lab=Math.min(vw*.36,560);bw=vw-lab-vw*.1;bh=vh*.76;cx=dir>0?(vw-lab)/2:lab+(vw-lab)/2;cy=vh*.53}const w=Math.min(bw,bh*ar);return{x:cx-w/2,y:cy-w/ar/2,w}}
function houseAt(){const s=$('house').getBoundingClientRect(),ar=Pc.offsetWidth/Pc.offsetHeight,w=Math.min(s.width*.27,s.width*.17*ar);return{x:s.left+s.width*.492-w/2,y:s.top+s.height*.366-w/ar/2,w}}
const num=n=>en()?String(n):String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const facts=w=>{const k=en()?'en':'fa',l=[w.year&&num(w.year),w.w&&w.h&&(en()?`${w.w} × ${w.h} cm`:`${num(w.w)} × ${num(w.h)} سانتی‌متر`),w.edition?.[k],w.frame?.[k],w.story?.[k]].filter(Boolean);return l.length?l.join(en()?', ':'، '):en()?'Details on request.':'جزئیات اثر را با کمال میل برایتان می‌گوییم.'};
function fill(i){now=i;const w=W[i],r=R[w[5]];for(const[k,v]of Object.entries({bg:r[0],fg:r[1],ln:r[2],gl:r[3],ba:r[4],bb:r[5],bt:r[6],gx:dir>0?'36%':'64%'}))N.style.setProperty('--'+k,v);$('n-img').src=src(w);$('n-img').alt=w[2];$('n-t').textContent=T(w);$('n-k').textContent=w[6][en()?1:0];$('n-d').textContent=facts(w[8]);const b=small.matches?vw-48:vw*.56;Pc.style.width=b+'px';Pc.style.setProperty('--fh',b/w[3]+'px')}
const fr=i=>works[i].querySelector('.frame'),origin=r=>{N.style.setProperty('--ox',r.left+r.width/2+'px');N.style.setProperty('--oy',r.top+r.height/2+'px')};
const read=()=>{N.classList.add('read');gsap.fromTo('#n-t',{yPercent:115},{yPercent:0,duration:1,ease:'expo.out'});gsap.fromTo('.label p',{opacity:0,y:18},{opacity:1,y:0,duration:.7,stagger:.08,delay:.15});gsap.fromTo('.label .go>*',{clipPath:'inset(-20% 0 -20% 100%)'},{clipPath:'inset(-20% -5% -20% -5%)',duration:.8,stagger:.12,delay:.25,ease:'power3.inOut'})};
function open(i){clearTimeout(timer);from=works[i].querySelector('button');fill(i);const r=fr(i).getBoundingClientRect();origin(r);N.className='near-by on';put({x:r.left,y:r.top,w:r.width},1);fr(i).style.visibility='hidden';lenis?.stop();root.style.overflow='hidden';N.offsetWidth;N.classList.add('in');put(target());timer=setTimeout(()=>{read();$('n-back').focus({preventScroll:true})},still?0:800)}
function shut(cb){clearTimeout(timer);N.classList.remove('read','house');const r=fr(now).getBoundingClientRect();origin(r);N.offsetWidth;N.classList.remove('in');put({x:r.left,y:r.top,w:r.width});timer=setTimeout(()=>{works.forEach((_,i)=>fr(i).style.visibility='');N.className='near-by';root.style.overflow='';lenis?.start();now=-1;cb?cb():from?.focus({preventScroll:true})},still?0:cb?300:1260)}
function step(d){const i=(now+d+W.length)%W.length;N.classList.remove('read');clearTimeout(timer);Pc.style.transition='opacity .25s';Pc.style.opacity=0;timer=setTimeout(()=>{works.forEach((_,j)=>fr(j).style.visibility='');fill(i);const w=works[i];root.style.overflow='';goS(wx[i]-w.offsetWidth/2,w.offsetWidth,1);root.style.overflow='hidden';fr(i).style.visibility='hidden';from=w.querySelector('button');const t=target();put({x:t.x-dir*d*90,y:t.y,w:t.w},1);Pc.style.transition='transform .9s var(--out),opacity .4s';Pc.style.opacity='';put(t);read();setTimeout(()=>Pc.style.transition='',950)},270)}
$('track').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&now<0&&!dragged)open(+b.dataset.w)});
const house=()=>{const h=N.classList.toggle('house');put(h?houseAt():target())};
$('n-home').onclick=house;$('n-back').onclick=()=>N.classList.contains('house')?house():shut();$('n-next').onclick=()=>step(1);$('n-prev').onclick=()=>step(-1);
let invite=false;window.askFor=id=>{const i=EX.findIndex(w=>w.id===id);if(id==='next'){const c=document.querySelector('.pick :checked');if(c)c.checked=false;invite=true;chosen()}else{invite=false;$('w'+(i>=0?W.length+i:0))?.click();chosen()}visit()};
const close=()=>{clearTimeout(timer);works.forEach((_,i)=>fr(i).style.visibility='');N.className='near-by';root.style.overflow='';now=-1};
$('n-ask').onclick=()=>{invite=false;$('w'+now).click();visit(()=>$('v-name').focus({preventScroll:true}))};
addEventListener('keydown',e=>{if(menuOn&&e.key==='Escape')return menu(false);if(now<0){if(pg==='evening'&&/^Arrow(Left|Right)$/.test(e.key)&&!e.target.matches('input')&&pos>wallY+vh*.5&&pos<wallY+vh+span)goTo(cl(pos+(e.key==='ArrowLeft'?dir:-dir)*vw*.7*span/(tw-vw),wallY+vh,wallY+vh+span));return}
 if(e.key==='Escape')$('n-back').click();else if(!N.classList.contains('house')&&/^Arrow(Left|Right)$/.test(e.key))step((e.key==='ArrowLeft'?1:-1)*dir);
 else if(e.key==='Tab'){const f=N.classList.contains('house')?[$('n-back')]:[$('n-back'),$('n-prev'),$('n-next'),$('n-ask'),$('n-home')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
addEventListener('resize',()=>{if(now>=0){fill(now);put(N.classList.contains('house')?houseAt():target(),1)}});

/* ---------- the request, spoken as a sentence ---------- */
const picker=()=>{EX=E.works.filter(w=>shape(w)!=='wall');const L=[...W.map(w=>[src(w),w[2]]),...EX.map(w=>[w.thumb||img(w),w.title.en,shape(w)==='long'?'':'obj'])];$('pick').parentNode.hidden=!L.length;$('pick').innerHTML=L.map((x,i)=>`<label><input type="radio" name="w" id="w${i}" value="${i}" aria-label="${esc(x[1])}"${i?'':' checked'}><img class="${x[2]||''}" src="${x[0]}" alt="" loading="lazy"></label>`).join('')};
const chosenFa=()=>{const q=document.querySelector('.pick :checked'),c=q?+q.value:-1,o=c<0?E.name:c<W.length?{fa:W[c][1],en:W[c][2]}:EX[c-W.length].title;return o.fa||o.en};
const chosen=()=>{const q=document.querySelector('.pick :checked'),c=q?+q.value:-1,k=en()?'en':'fa';$('chosen').textContent=c<0?(invite?NEXT:E).name[k]:c<W.length?T(W[c]):EX[c-W.length].title[k];if(!still&&pg==='visit')gsap.fromTo('#chosen',{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 -5% 0 -5%)',duration:.7,ease:'power3.inOut'})};
$('pick').addEventListener('change',()=>{invite=false;chosen()});
const holders=()=>{const e=en();$('v-name').placeholder=e?'your name':'نام شما';$('v-tel').placeholder=e?'phone':'شمارهٔ تماس';$('a-name').placeholder=$('v-name').placeholder;$('a-tel').placeholder=$('v-tel').placeholder};
// an artist hangs a photo of their own work on the living room wall; it is read here and goes nowhere
let mine=null;const tell=(fa,e)=>$('adone').textContent=en()?e:fa;
$('a-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader,m=new Image,bad=()=>{tell('این عکس باز نشد. لطفاً عکس دیگری را امتحان کنید.','That photo would not open. Please try another.');$('send').scrollIntoView({behavior:still?'auto':'smooth',block:'end'})};r.onerror=m.onerror=bad;r.onload=()=>m.src=r.result;m.onload=()=>{const a=m.naturalWidth/m.naturalHeight,b=$('mine');mine?.remove();mine=m;m.alt='';b.classList.add('has');b.style.setProperty('--ar',a);b.append(m);$('adone').textContent='';if(!still)gsap.fromTo(m,{opacity:0,scale:1.08},{opacity:1,scale:1,duration:1.4,ease:'power2.out'})};r.readAsDataURL(f)};
// both forms go to the site's inbox (/api/submit), where the admin page lists them
async function post(form,out,data,after){if(form._busy)return;form._busy=true;const b=form.querySelector('button.paint'),say=(fa,e)=>$(out).textContent=en()?e:fa;b.disabled=true;say('در حال ارسال…','Sending…');
 try{const d=await data(),r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,website:form.website.value,lang:en()?'en':'fa'})});
  if(r.ok){after();say('ممنون از شما. به‌زودی با شما تماس می‌گیریم.','Thank you. We will call you soon.')}
  else if(r.status===400)say('لطفاً نام و شمارهٔ تماس را کامل بنویسید.','Please add your name and phone number.');
  else if(r.status===429)say('درخواست‌های زیادی از این‌جا رسیده است. لطفاً کمی بعد دوباره امتحان کنید یا در واتس‌اپ پیام بدهید.','There have been many requests from here. Please try again a little later, or message us on WhatsApp.');
  else throw 0}catch{say('ارسال نشد. لطفاً دوباره امتحان کنید یا در واتس‌اپ پیام بدهید.','It could not be sent. Please try again, or message us on WhatsApp.')}
 form._busy=false;b.disabled=false}
const digits=s=>s.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
// a phone photo is far larger than anyone needs to judge a work, so a smaller copy is sent
const copy=(m,max=1800)=>{const k=Math.min(1,max/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(m.naturalWidth*k));c.height=Math.max(1,Math.round(m.naturalHeight*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)};
$('aform').onsubmit=e=>{e.preventDefault();if(!mine){tell('لطفاً ابتدا عکس اثرتان را انتخاب کنید.','Please choose a photo of your work first.');goTo($('mywall').offsetTop);return}
 post(e.target,'adone',()=>({role:'artist',name:$('a-name').value,phone:digits($('a-tel').value),message:'ارسال اثر از صفحهٔ هنرمندان',image:copy(mine)}),()=>e.target.reset())};
$('form').onsubmit=e=>{e.preventDefault();const what=invite&&!document.querySelector('.pick :checked')?'درخواست دعوت: '+NEXT.name.fa:'درخواست بازدید: '+chosenFa();
 post(e.target,'done',()=>({role:'viewing',name:$('v-name').value,phone:digits($('v-tel').value),message:what}),()=>{e.target.reset();invite=false;chosen()})};
const say2=()=>all('[data-en]').forEach(n=>{n.dataset.fa??=n.innerHTML;n.innerHTML=en()?n.dataset.en:n.dataset.fa});

/* ---------- hanging an evening ---------- */
function pictures(e){return Promise.all(e.works.map(w=>{if(w._m)return w._m.decode().catch(()=>{});const m=w._m=new Image;m.src=img(w);return m.decode().catch(()=>{const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.fillStyle='#0b4a50';g.fillRect(0,0,8,8);m.src=c.toDataURL();return m.decode().catch(()=>{})})}))}
const pic=(p,z)=>(p.tall?`<source media="(max-width:859px)" srcset="${p.tall}">`:'')+`<img src="${p.wide}" alt="${esc(p.alt||'')}"${z||''}>`;
const split2=o=>{const f=(o.fa||o.en).length>9?lines(o.fa||o.en):[o.fa||o.en],g=(o.en||o.fa).length>9?lines(o.en||o.fa):[o.en||o.fa];return Array.from({length:Math.max(f.length,g.length)},(_,i)=>`<span class="row">${two({fa:f[i]||' ',en:g[i]||' '})}</span>`).join('')};
// the landing page only ever knows the latest evening
function landing(){$('door-p').innerHTML=pic(LEAD.photo);$('word').innerHTML=split2(LEAD.name);const d=$('door-d');d.dataset.fa=d.innerHTML=LEAD.date.fa;d.dataset.en=LEAD.date.en;$('door-a').href='#evening-'+LEAD.id}
// the archive, newest first: a photograph of the evening, its name and date, and its works hung small beneath
function archive(){const was=E;$('shelf').innerHTML=[...EVENINGS].sort((a,b)=>a.iso<b.iso?1:-1).map(v=>{E=v;const n=(v.artists||[]).length,k=kinds(0),num=n.toString().replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);return`<a class="past" href="#evening-${v.id}"><span class="ph"><picture>${pic({wide:v.photo.wide,alt:v.photo.alt},' loading="lazy"')}</picture></span><span class="tx"><b>${split2(v.name)}</b>${two(v.date)}${two({fa:k+(n?`، ${num} هنرمند`:''),en:kinds(1)+(n?`, ${n} artists`:'')})}<span class="dab">${two({fa:'دیدن این شب',en:'See this evening'})}</span></span><span class="tiny" aria-hidden="true">${v.works.filter(w=>shape(w)==='wall').map(w=>`<img src="${img(w)}" alt="" loading="lazy" style="--ar:${w.ratio}">`).join('')}</span></a>`}).join('');E=was}
function hang(id){E=EVENINGS.find(x=>x.id===id);rooms_();stage.build(E,{shape,img,two,label,KIND,esc});
 $('eve-p').innerHTML=pic(E.photo);$('eve-n').innerHTML=two(E.name);$('eve-d').innerHTML=two(E.date);$('facts-l').innerHTML=(E.facts||[]).map(([a,b])=>`<div>${two(a,'dt')}${two(b,'dd')}</div>`).join('');
 const a=E.artists||[];$('names').hidden=!a.length;if(a.length){const n=$('names-t');n.dataset.fa=`هنرمندان ${E.name.fa}`;n.dataset.en=`Artists of ${E.name.en}`;$('names-l').innerHTML=a.map(x=>`<li>${two(x)}${x.work?`<div>${two(x.work)}</div>`:''}</li>`).join('')}
 picker();rooms=all('.room');walls=all('.walls>div');works=all('.work');bigs=all('.big');jambs=all('.jamb');plans=all('.plan button');if(ready)say2();chosen()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a&&!dragged)askFor(a.dataset.ask)});
$('lang').onclick=()=>{const f=pg==='evening'?(pos-wallY-vh)/span:-1,inW=f>0&&f<1,e=!en();root.lang=e?'en':'fa';root.dir=e?'ltr':'rtl';say2();$('lang').textContent=e?'فا':'EN';$('lang').lang=e?'fa':'en';$('done').textContent=$('adone').textContent='';split();holders();chosen();size();if(inW)goTo(wallY+vh+f*span,1);if(pg==='evening')head=walkAt(scrollY)};
holders();
}
