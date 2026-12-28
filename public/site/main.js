{
const $=i=>document.getElementById(i),root=document.documentElement,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:859px)'),touch=matchMedia('(hover:none)').matches;
const CROWN='M49.8 113.5C50.7 113.1 53.3 112.2 55 111.4C56.7 110.6 58.3 109.7 59.9 108.8C61.6 108 63.2 107.1 64.8 106.2C66.5 105.4 68 104.6 69.8 103.8C71.6 103 73.6 102.3 75.5 101.6C77.3 100.9 78.9 100.2 80.7 99.6C82.4 99 84.1 98.6 85.8 98.1C87.5 97.6 89.2 97 90.9 96.6C92.7 96.1 94.4 95.6 96.2 95.3C98 94.9 99.8 94.6 101.6 94.2C103.4 93.9 105.2 93.4 107 93.1C108.8 92.8 110.6 92.6 112.4 92.4C114.2 92.3 116 92.1 117.8 92C119.6 91.8 121.4 91.8 123.3 91.8C125.1 91.8 126.8 91.8 128.7 91.8C130.6 91.8 132.8 91.8 134.7 91.9C136.6 92 138.3 92.1 140.1 92.3C141.9 92.5 143.7 92.6 145.5 92.8C147.3 93.1 149.2 93.4 151 93.7C152.8 94 154.6 94.3 156.4 94.7C158.2 95 160.1 95.5 161.9 95.9C163.7 96.3 165.5 96.7 167.2 97.2C169 97.7 170.7 98.3 172.4 98.9C174.2 99.4 175.9 99.9 177.8 100.5C179.6 101.1 181.7 101.9 183.5 102.5C185.3 103.2 186.9 103.6 188.6 104.3C190.2 104.9 191.9 105.8 193.6 106.5C195.3 107.3 197 108 198.7 108.7C200.3 109.5 201.9 110.3 203.6 111C205.2 111.7 207.7 112.7 208.5 113.1C209 112.4 210.4 110.2 211.2 108.6C212.1 107.1 212.8 105.3 213.6 103.7C214.3 102.1 215 100.8 215.8 99.3C216.6 97.8 217.5 96.1 218.4 94.5C219.3 93 220.2 91.4 221.1 89.8C222 88.3 223 86.7 224 85.2C225 83.7 226.1 82.1 227.2 80.7C228.2 79.3 229.1 78.1 230.2 76.7C231.3 75.3 232.5 73.8 233.8 72.5C235 71.1 236.2 69.8 237.5 68.5C238.8 67.2 240 65.9 241.4 64.7C242.8 63.5 244.3 62.3 245.7 61.3C247 60.3 248.3 59.4 249.7 58.5C251.2 57.6 252.8 56.7 254.3 55.9C255.9 55 258.1 53.9 258.9 53.5C258 53.4 255 52.9 253.2 52.9C251.4 52.8 249.9 52.9 248.2 53.1C246.4 53.2 244.5 53.5 242.8 54C241 54.4 239.2 55.1 237.6 55.8C236 56.5 234.7 57.3 233.1 58.1C231.5 59 229.8 60.1 228.2 60.6C226.6 61.2 225 61.4 223.3 61.4C221.6 61.4 219.8 60.9 218.1 60.4C216.4 59.9 214.8 58.9 213.2 58.3C211.6 57.6 210.3 57 208.6 56.6C206.9 56.1 204 55.8 203.1 55.6C203.5 56.3 204.6 58.4 205.5 59.9C206.3 61.4 207.5 62.8 208.3 64.4C209 66.1 209.5 67.8 209.7 69.5C209.9 71.3 209.8 73.2 209.3 74.8C208.8 76.4 207.9 77.8 206.9 79.1C205.8 80.5 204.4 81.9 202.9 82.9C201.5 83.9 199.8 84.6 198.1 85.1C196.4 85.5 194.6 85.5 192.8 85.5C191.1 85.5 189.2 85.2 187.4 85C185.6 84.8 183.7 84.6 181.8 84.4C180 84.2 178.2 84 176.3 83.7C174.5 83.4 172.6 83.1 170.8 82.7C169 82.3 167 82 165.3 81.5C163.6 81.1 162.2 80.7 160.5 80.2C158.9 79.8 157.1 79.3 155.4 78.6C153.7 78 151.9 77.3 150.4 76.4C148.8 75.5 147.2 74.4 145.9 73.1C144.7 71.8 143.6 70.4 142.8 68.9C142 67.3 141.3 65.6 140.9 63.9C140.5 62.2 140.4 60.4 140.4 58.6C140.3 56.9 140.5 55.2 140.8 53.5C141.1 51.8 141.5 50.1 142.2 48.4C142.9 46.8 143.9 45.1 144.9 43.8C145.9 42.4 147 41.4 148.3 40.4C149.7 39.3 151.3 38.4 153 37.6C154.6 36.8 156.4 36.2 158.1 35.7C159.8 35.1 161.8 34.8 163.4 34.2C165 33.7 167 32.5 167.7 32.2C166.9 31.8 164.4 30.6 162.7 30.1C160.9 29.6 159.1 29.5 157.3 29.4C155.4 29.3 153.6 29.4 151.7 29.3C149.9 29.1 148 29.2 146.4 28.5C144.8 27.8 143.3 26.4 142.1 25.1C141 23.7 140.2 22 139.3 20.4C138.5 18.8 137.9 17.1 137.1 15.5C136.4 13.8 135.7 12.1 134.9 10.5C134.1 8.9 133.5 7.2 132.4 5.9C131.4 4.6 129.2 3.2 128.5 2.7C127.9 3.3 125.9 5.1 125 6.5C124 7.9 123.5 9.3 122.7 10.9C122 12.5 121.2 14.3 120.5 15.9C119.8 17.5 119.3 19 118.5 20.6C117.7 22.2 116.8 24.1 115.6 25.4C114.3 26.7 112.8 27.8 111.2 28.4C109.7 29 108.1 29 106.4 29.2C104.6 29.4 102.6 29.4 100.8 29.6C99.1 29.7 97.5 29.7 95.8 30.2C94.1 30.6 91.5 31.9 90.6 32.2C91.3 32.5 93.3 33.7 94.9 34.3C96.4 34.9 98.3 35.2 100 35.8C101.7 36.4 103.4 37.1 105 37.9C106.6 38.7 108.3 39.6 109.7 40.7C111 41.7 112.1 42.8 113.2 44.1C114.3 45.5 115.4 47.1 116.2 48.8C117 50.4 117.7 52.1 118.1 53.9C118.4 55.6 118.5 57.4 118.4 59.3C118.4 61.1 118.2 63 117.6 64.8C117.1 66.6 116.3 68.4 115.3 70C114.3 71.5 113 72.8 111.6 74C110.2 75.2 108.6 76.2 107 77C105.5 77.9 103.7 78.6 102.1 79.2C100.5 79.8 99.1 80.2 97.4 80.5C95.7 80.9 93.9 81.2 92.1 81.5C90.4 81.8 88.6 82 86.8 82.3C85 82.6 83.2 83.1 81.5 83.5C79.7 83.9 77.9 84.4 76.1 84.8C74.3 85.1 72.5 85.5 70.8 85.6C69 85.8 67.2 85.9 65.4 85.8C63.6 85.7 61.8 85.6 60.1 85.2C58.4 84.7 56.7 84 55.3 83.1C53.8 82.1 52.5 80.8 51.5 79.5C50.5 78.1 49.7 76.8 49.3 75.2C48.8 73.6 48.6 71.7 48.6 69.9C48.7 68.2 49.2 66.6 49.8 65C50.4 63.4 51.3 61.9 52.2 60.4C53 58.8 54.4 56.4 54.8 55.6C53.9 55.8 51.2 56.1 49.4 56.8C47.6 57.4 45.7 58.7 43.9 59.4C42.2 60.2 40.6 61 38.9 61.3C37.1 61.6 35.3 61.6 33.5 61.3C31.8 61.1 30.2 60.4 28.5 59.7C26.8 59 25 58 23.3 57.3C21.6 56.5 20.1 55.8 18.4 55.2C16.7 54.6 15.1 54.1 13.2 53.8C11.3 53.5 9 53.1 7 53.2C5.1 53.2 2.3 53.8 1.4 53.9C2.1 54.4 4.1 55.8 5.5 56.8C7 57.7 8.7 58.6 10.2 59.7C11.7 60.7 13.1 61.8 14.5 63C16 64.1 17.7 65.5 19.1 66.8C20.5 68.1 21.7 69.5 22.9 70.8C24.2 72.2 25.4 73.5 26.6 74.9C27.8 76.4 29 77.8 30.1 79.3C31.2 80.8 32.3 82.4 33.3 84C34.4 85.5 35.4 87.1 36.3 88.7C37.3 90.3 38.2 91.8 39.2 93.5C40.1 95.2 41.1 97.2 42 98.9C42.9 100.6 43.8 102.1 44.6 103.7C45.5 105.4 46.3 107 47.2 108.6C48.1 110.2 49.4 112.7 49.8 113.5Z',en=()=>root.lang==='en';
// wall, text, painted line, light, button (paint, over-paint, words)
const PAL=[['#07343f','#f2f8f4','#1a6170','rgba(190,220,215,.20)','#f2f8f4','#c3e4da','#06202a'],['#c3e4da','#06202a','#7fc4b8','rgba(255,255,255,.8)','#1a2f85','#056049','#fff'],['#1a2f85','#f2f8f4','#3450b4','rgba(160,175,225,.24)','#f2f8f4','#c3e4da','#06202a'],['#0e6a72','#f2f8f4','#2a7f88','rgba(190,225,215,.22)','#f2f8f4','#c3e4da','#06202a'],['#045241','#f2f8f4','#1c6f57','rgba(175,215,195,.20)','#f2f8f4','#c3e4da','#06202a'],['#b0d3e6','#06202a','#7aaed0','rgba(255,255,255,.75)','#1a2f85','#056049','#fff']];
// W: works on the wall [id, fa, en, ratio, hanging height, room, label, image]. Everything is filled by hang().
let E,LEAD,W=[],EX=[],R=[],pg='home',X=0;const src=w=>w[7],T=w=>en()?w[2]:w[1],esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),two=(o,tag='span')=>`<${tag} data-en="${esc(o.en||o.fa)}">${esc(o.fa||o.en)}</${tag}>`;
const KIND={painting:['نقاشی','Painting'],photography:['عکاسی','Photography'],print:['چاپ دستی','Printmaking'],sculpture:['مجسمه','Sculpture'],calligraphy:['خوشنویسی','Calligraphy']};
// every picture has light copies made by tools/pictures.py: i/m for phones, i/l for computers, i/t as a thumbnail; without them the original is used
const lite=(f,k)=>f&&/(^|\/)i\/[^\/]+$/.test(f)?f.replace(/([^\/]+)\.\w+$/,`${k}/$1.webp`):f,fit=f=>lite(f,small.matches?'m':'l');
const raw=w=>w.img||`/site/i/${w.id}.jpg`,img=w=>w._raw?raw(w):fit(raw(w)),tiny=w=>w._raw?raw(w):lite(raw(w),'t'),shape=w=>w.category==='sculpture'?'stand':w.ratio>2.6?'long':'wall';
// who made it comes first. A title is shown only when it is the artist's own (titled, in evenings.js); until then the work goes by its number in the evening
const known=w=>!!(w.artist&&(w.artist.fa||w.artist.en)),nth=w=>{const n=['wall','stand','long'].flatMap(k=>E.works.filter(x=>shape(x)===k)).indexOf(w)+1;return{fa:'اثر '+String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),en:'Work '+n}},title=w=>w.titled?{fa:w.title.fa||w.title.en,en:w.title.en||w.title.fa}:nth(w),by=w=>({fa:w.artist.fa||w.artist.en,en:w.artist.en||w.artist.fa}),heading=w=>known(w)?by(w):title(w);
// the work as it is named inside a sentence
const spoken=w=>{const t=title(w);if(!known(w))return t;const a=by(w);return w.titled?{fa:`${t.fa}، اثر ${a.fa}`,en:`${t.en} by ${a.en}`}:{fa:`اثر ${a.fa}`,en:`a work by ${a.en}`}};
const whole=s=>s.replace(/ /g,'\u00a0'),roll=a=>({fa:a.map(x=>whole(x.fa||x.en)).join('، '),en:a.map(x=>whole(x.en||x.fa)).join(', ')}); // a name never breaks across two lines
// a description for people who cannot see the picture, in the language of the page (say2 changes it)
const told=(o,at='alt')=>`${at}="${esc(en()?o.en:o.fa)}" data-at="${at}" data-at-fa="${esc(o.fa)}" data-at-en="${esc(o.en)}"`;
const label=w=>{const f=k=>{const fa=k==='fa',t=known(w)?(w.titled?title(w)[k]:w.from?.[k]?w.from[k]:fa?'عنوان در دست تأیید':'title being confirmed'):w.titled?(fa?'نام هنرمند در دست تأیید':'artist being confirmed'):fa?`از آثار ${E.name.fa}`:`shown at ${E.name.en}`,s=[w.medium?.[k]||KIND[w.category]?.[fa?0:1],t];if(known(w)&&w.titled)s.reverse();const l=s.filter(Boolean).join(fa?'، ':', ');return l[0].toUpperCase()+l.slice(1)};return[f('fa'),f('en')]};
const kinds=k=>{const l=[...new Set(E.works.map(w=>KIND[w.category]?.[k]).filter(Boolean))];if(!l.length)return'';const s=l.length>1?l.slice(0,-1).join(k?', ':'، ')+(k?' and ':' و ')+l.at(-1):l[0];return k?s[0]+s.slice(1).toLowerCase():s};
const lines=s=>{const a=s.trim().split(/\s+/);if(a.length<2)return[s];let best=1,min=1e9;for(let i=1;i<a.length;i++){const d=Math.max(a.slice(0,i).join(' ').length,a.slice(i).join(' ').length);if(d<min){min=d;best=i}}return[a.slice(0,best).join(' '),a.slice(best).join(' ')]};
const big=(o,x='')=>{const f=lines(o.fa||o.en),g=lines(o.en||o.fa),n=Math.max(f.length,g.length),L=Math.max(...f.map(s=>s.length)),G=Math.max(...g.map(s=>s.length));return`<div class="big" style="--fit:${Math.min(1,9/L).toFixed(3)};--fit-en:${Math.min(1,8.6/G).toFixed(3)}"><h2>${Array.from({length:n},(_,i)=>`<span class="ln"><span data-en="${esc(g[i]||'')}">${esc(f[i]||'')}</span></span>`).join('')}</h2>${x}</div>`};
const work=i=>{const w=W[i];return`<div class="work" style="--ar:${w[3]};--h0:${w[4]}"><button data-w="${i}" ${told(w[9],'aria-label')}><span class="frame"><img src="${src(w)}" alt="" draggable="false" loading="lazy" style="background-image:url(${tiny(w[8])})"></span></button><p class="cap">${two({fa:w[1],en:w[2]},'b')}${two({fa:w[6][0],en:w[6][1]})}</p></div>`};
const bare=(ar,h)=>`<div class="work bare" style="--ar:${ar};--h0:${h}"><span class="frame"></span></div>`;

// what a picture's own colours are, so a room can be painted to suit it
const hue=w=>{const c=document.createElement('canvas');c.width=c.height=12;const g=c.getContext('2d',{willReadFrequently:true});try{g.drawImage(w._t,0,0,12,12);const d=g.getImageData(0,0,12,12).data;let a=[0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)a[k]+=d[i+k]/144;return a}catch{return[128,128,128]}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function plaster(cols){const used=PAL.map(()=>0),out=[];for(const c of cols){let b=0,top=-1e9;PAL.forEach((p,i)=>{const q=rgb(p[0]),d=Math.hypot((q[0]-c[0])*.8,q[1]-c[1],(q[2]-c[2])*.9)/90-used[i]*1.1-(out.at(-1)===i?9:0)-(out.at(-2)===i?1.2:0);if(d>top){top=d;b=i}});used[b]++;out.push(b)}return out}

function rooms_(){const wall=E.works.filter(w=>shape(w)==='wall'),tall=Math.max(0,...wall.map(w=>+w.h||0)),S=[];W=[];
 // hang by real height when it is known, otherwise by a rhythm of large and small
 const plan=[];for(let i=0,k=0;i<wall.length;k++){const n=k&&k%2&&i+1<wall.length?2:1;plan.push(wall.slice(i,i+n));i+=n}
 const paints=plaster(plan.length?plan.map(g=>hue(g[0])):[[250,250,250],[10,20,90]]);R=paints.map(i=>E.wall?[E.wall,'#f2f8f4','#4a5cb8','rgba(190,205,240,.22)','#f2f8f4','#c3e4da','#06202a']:PAL[i]);$('works').parentNode.style.setProperty('--wall',E.wall||'#0b3c49');root.style.setProperty('--ewall',E.wall||'#0b3c49');
 plan.forEach((g,r)=>g.forEach((w,j)=>W.push([w.id,heading(w).fa,heading(w).en,w.ratio,w.h&&tall?Math.max(24,64*w.h/tall):j?36:w.ratio<1.15?58:62,r,label(w),img(w),w,spoken(w)])));
 let n=0;plan.forEach((g,r)=>{const a=g.map(()=>work(n++)).join('');S.push(a)});
 if(!plan.length)S.push(big({fa:'دیوارها خالی‌اند',en:'The walls are empty'})+bare(1.5,56),bare(.8,60)+bare(1.4,32)+big({fa:'شب بعدی در راه است',en:'The next evening is coming'},`<button class="paint wait" data-ask="next">${two({fa:'درخواست دعوت',en:'Request an invitation'})}</button>`));
 $('track').innerHTML=S.map((h,r)=>`<div class="room" style="--fg:${R[r][1]};--gl:${R[r][3]};--a:${R[r][4]};--b:${R[r][5]};--t:${R[r][6]}">${h}</div>`).join('');
 $('walls').innerHTML=R.map((r,i)=>`<div style="--bg:${r[0]}"><i class="tex"></i><i class="floor"></i>${R[i+1]?`<i class="jamb" style="--nb:${R[i+1][0]}"></i>`:''}</div>`).join('');
 $('plan').innerHTML=R.map((r,i)=>`<button data-r="${i}" ${told({fa:'اتاق '+(i+1),en:'Room '+(i+1)},'aria-label')}><i style="background:${r[0]}"></i></button>`).join('')+`<svg class="crown" id="you" viewBox="0 0 261 116" aria-hidden="true"><path d="${CROWN}"/></svg>`}

// the opening: this evening's first work goes up in the living room, by day, dusk and night
const base=[0,1,2].map(()=>new Image),scene=k=>base[k]._p??=(f=>first(fit(f),f).then(m=>{if(m)(base[k]=m)._p=1}))(`/site/i/${['r-day','r-dusk','r-night'][k]}.jpg`);
// an evening can say which work suits which part of the site (show, in evenings.js); otherwise the first on the wall is used
const suits=(E,k)=>{const l=E.works.filter(w=>shape(w)==='wall');return l.find(w=>w.id===E.show?.[k])||l[0]};
// the work of the day: each artist has a day in turn, counted from the evening itself and changing at midnight in Tehran. An artist with
// several works shows another one the next time round. A work without its artist yet has a day of its own. Every second one comes first,
// then the others, so works hung side by side, often by one hand, are not shown on days that follow each other
const DAY=864e5,nthOf=(l,i)=>l[(i%l.length+l.length)%l.length];
const turns=E=>{const m=new Map;for(const w of [suits(E,'home'),...E.works])if(w&&shape(w)==='wall'){const k=known(w)?by(w).fa:'#'+w.id,l=m.get(k)||[];l.includes(w)||l.push(w);m.set(k,l)}const a=[...m.values()];return[...a.filter((_,i)=>!(i%2)),...a.filter((_,i)=>i%2)]};
const daily=E=>{const a=turns(E),d=Math.floor((Date.now()+126e5)/DAY)-Math.floor(Date.parse(E.iso)/DAY);return a.length?nthOf(nthOf(a,d),Math.floor(d/a.length)):suits(E,'home')};
function dress(){const E=LEAD,lead=daily(E),st=statue(),cs=all('.flat canvas'),X=small.matches?1800:2600;
 base.forEach((m,k)=>{const late=!m.naturalWidth;if(late)m=base[0];if(!m.naturalWidth)return;const c=cs[k],g=c.getContext('2d');c.width=X;c.height=Math.round(X*m.height/m.width);const H=c.height;g.drawImage(m,0,0,X,H);g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${[.58,.52,.45][k]})`;g.fillRect(0,0,X,H);g.restore();if(late&&k){g.save();g.globalCompositeOperation='multiply';g.fillStyle=k<2?'#2b7f93':'#0d2b36';g.fillRect(0,0,X,H);g.restore()}// until dusk and night have arrived
  if(lead?._m?.naturalWidth){const ar=lead.ratio,w=Math.min(X*.25,H*.262*ar),h=w/ar,x=X*.492-w/2,y=H*.366-h/2;g.save();g.shadowColor=`rgba(0,14,20,${[.5,.55,.8][k]})`;g.shadowBlur=X*.016;g.shadowOffsetY=X*.008;g.fillRect(x,y,w,h);g.restore();g.drawImage(lead._m,x,y,w,h);if(k===1){g.fillStyle='rgba(20,60,80,.14)';g.fillRect(x,y,w,h)}}
  if(st?._m?.naturalWidth){const h=H*.70,w=h*st._m.width/st._m.height,t=document.createElement('canvas');t.width=w;t.height=h;const q=t.getContext('2d');q.drawImage(st._m,0,0,w,h);q.globalCompositeOperation='source-atop';if(k===1){q.fillStyle='rgba(20,36,70,.42)';q.fillRect(0,0,w,h)}if(k===2){const s=q.createRadialGradient(w/2,h*.28,h*.08,w/2,h*.3,h*.55);s.addColorStop(0,'rgba(0,16,30,.12)');s.addColorStop(1,'rgba(0,14,28,.93)');q.fillStyle=s;q.fillRect(0,0,w,h)}g.save();g.filter=`blur(${X*.006}px)`;g.fillStyle='rgba(6,20,28,.4)';g.fillRect(X*.15-w*.52,H*.94,w*1.04,H*.02);g.restore();g.drawImage(t,X*.15-w/2,H*.955-h)}
  room?.image(k+1,'DEN'[k],c)})}

let rooms,walls,works,bigs,jambs,plans;
const all=q=>[...document.querySelectorAll(q)],tops=all('.top .logo,.top nav>*');

/* ---------- paint surfaces ---------- */
let room=null,marble=null;
try{room=new Paint($('gl1'),ROOM,.9);marble=new Paint($('gl2'),MARBLE,small.matches?.8:.7)}catch(e){room=marble=null;root.classList.add('nogl')}
// the name and crown, drawn once and floated in the marbling
function nameplate(){if(!marble)return;const f=$('foot'),w=f.clientWidth,h=f.clientHeight,k=Math.min(2,1600/w),c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
 const s=en()?'Hooma Art':'هوما آرت',narrow=w<860;g.direction=en()?'ltr':'rtl';g.font="700 100px Sahel,'Sahel Latin'";const m=g.measureText(s),fs=Math.min(100*w*(narrow?.5:.24)/m.width,h*.2);g.font=`700 ${fs}px Sahel,'Sahel Latin'`;const mm=g.measureText(s);g.textAlign='center';g.fillStyle='#f00';const base=h-Math.max(narrow?88:72,h*.12)-mm.actualBoundingBoxDescent;g.fillText(s,w/2,base);
 const top=base-mm.actualBoundingBoxAscent,z=fs*1.15/261;g.translate(w/2-z*130.5,top-z*116-fs*.22);g.scale(z,z);g.fillStyle='#0f0';g.fill(new Path2D(CROWN));marble.image(1,'W',c)}

/* ---------- the evenings: one curtain, and each evening waiting behind it ---------- */
const STEP=1.5,Q={open:0,peek:0};let velvet=null,nights=[],scenes=[],pasts=[],seen=-1;
function sew(){if(velvet||root.classList.contains('nogl'))return;try{velvet=new Paint($('gl4'),VELVET,.9)}catch(e){root.classList.add('nogl');return}
 const c=document.createElement('canvas');c.width=1044;c.height=464;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1044,464);g.scale(4,4);g.fillStyle='#fff';g.fill(new Path2D(CROWN));velvet.image(1,'C',c)}
const soft=x=>{x=cl(x);return x*x*(3-2*x)};
function curtain(time,dt){const n=pasts.length,p=cl(scrollY/(vh*STEP)/Math.max(1,n-1))*(n-1),i=Math.round(p),d=Math.abs(p-i),end=i===n-1,flat=still||!velvet;
 const o=end?0:Q.open*(flat?1:1-soft((d-.1)/.27));
 if(seen!==i){seen=i;pasts.forEach((q,j)=>{q.classList.toggle('now',j===i);q.style.opacity=j===i?1:0});scenes.forEach((q,j)=>{q.classList.toggle('near',Math.abs(j-i)<2);q.classList.toggle('now',j===i)});$('play').classList.toggle('shut',end)}
 pasts[i].style.opacity=flat?1:1-soft((d-.33)/.14);if(scenes[i]&&!flat)scenes[i].style.transform=`scale(${1.08-.08*o})`;
 const over=!touch&&!end&&pasts[i].matches(':hover,:focus-visible');Q.peek+=((over?1:0)-Q.peek)*(still?1:1-Math.pow(.93,dt/16.7));
 if(!velvet||$('hall').getBoundingClientRect().bottom<=0)return;
 if(!still&&(touch||!moved)){const q=time*.35;velvet.brush(.5+.45*Math.sin(q),.45+.3*Math.sin(q*1.7),.35)}
 const f=small.matches?1:0;if(still){const k=[o,f,vw,vh,dir,Q.y,Math.round(Q.peek)].join();if(k===Q.k)return;Q.k=k}velvet.draw({a:o,s:f?.5:.38,m:dir,P:f,w:vw,Y:Q.y,g:Q.peek,K:f?[.5,.34]:[.38,.13]},still?4:time)}

/* ---------- measuring ---------- */
const hostO=(time=gsap.ticker.time,dt=16)=>({vw,vh,still,time,dt,small:small.matches,lead:LEAD,nights,next:NEXT,first,fit,face,shape,two});
let vw,vh,tw,span,dir=1,openH,wallY,pos=0,rx=[],wx=[],bx=[];
function size(){vw=root.clientWidth;vh=$('probe').offsetHeight;dir=en()?-1:1;openH=wallY=1e9;const c=$('line'),d=Math.min(devicePixelRatio||1,1.5);
 if(pg==='home'){openH=$('light').offsetHeight;room?.size()}
 if(pg==='evening'){tw=$('track').offsetWidth;walls.forEach((d,i)=>d.style.width=rooms[i].offsetWidth+'px');
  const lap=$('film').hidden?vh:0;$('works').style.height=Math.round((tw-vw)*.72+vh+lap)+'px';// without a film the wall first lies under the cover for one screen
  const off=e=>{let x=0;while(e&&e!==$('track')){x+=e.offsetLeft;e=e.offsetParent}return x};
  rx=rooms.map(r=>[off(r),r.offsetWidth]);wx=works.map(w=>off(w)+w.offsetWidth/2);bx=bigs.map(b=>off(b)+b.offsetWidth/2);
  const pw=Math.min(vw-40,640);plans.forEach((b,i)=>b.style.setProperty('--n',rx[i][1]/tw*pw));wallY=$('works').offsetTop-vh+lap;span=$('works').offsetHeight-vh-lap;
  c.width=vw*d;c.height=vh*.87*d;c.getContext('2d').setTransform(d,0,0,d,0,0);brushPath()}
 if(pg==='evenings'){sew();$('hall').style.height=Math.round(vh*(1+(pasts.length-1)*STEP))+'px';const b=$('headl');Q.y=(b.offsetTop+b.offsetHeight)/vh+.012;$('play').style.setProperty('--y',Q.y);velvet?.size();seen=-1;Q.k=''}
 if(pg==='hosts')hostRoom.size(hostO());if(pg==='artists')artLine.size(hostO());
 marble?.size();nameplate();draw()}
const walkAt=y=>cl((y-wallY-vh)/span)*(tw-vw),left=walk=>dir>0?vw-tw+walk:-walk;

/* ---------- the painted line: one stroke through every room ---------- */
let P=[],NB=26,rough=[];
const hash=n=>{n=Math.sin(n*127.1)*43758.5453;return n-Math.floor(n)},ns=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return mix(hash(i),hash(i+1),u)};
function brushPath(){P=[];const H=vh*.87,loops=Math.max(5,Math.round(tw/(small.matches?1.9*vw:1.05*vw))),rad=Math.min(vw*.24,H*.42),N=Math.round(tw/9);
 for(let i=0;i<=N;i++){const t=i/N,th=t*Math.PI*2*loops-1.57;const s=t*tw+Math.sin(th)*rad*(.75+.5*ns(t*9)),y=H*(.47+.1*Math.sin(t*17))-Math.cos(th)*H*(.27+.12*ns(t*7+40));P.push([s,y,0,0,0,t*tw])}
 for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;P[i][2]=-(b[1]-a[1])/l;P[i][3]=(b[0]-a[0])/l;P[i][4]=H*(.016+.022*ns(i*.018)+.008*Math.abs(P[i][3]))}
 rough=Array.from({length:NB},(_,j)=>({o:(j/(NB-1))*2-1,k:hash(j+3),w:.7+hash(j+9)*1.1}))}
let head=0;
function drawLine(walk){const g=$('line').getContext('2d'),H=vh*.87;g.clearRect(0,0,vw,H);
 const goal=walk+vw*(small.matches?.9:.72);head+=(goal-head)*(still?1:.09);const x0=left(walk),toX=s=>dir>0?x0+tw-s:x0+s;
 g.lineCap='round';g.globalAlpha=.34;let a=P.findIndex(p=>p[5]>walk-vw*.5);if(a<0)a=0;
 for(let r=0;r<R.length;r++){const[l,w]=rx[r],sx=x0+l;if(sx>vw||sx+w<0)continue;g.save();g.beginPath();g.rect(sx,0,w+.6,H);g.clip();g.strokeStyle=R[r][2];
  for(const b of rough){const ex=head-b.k*vw*.05-Math.abs(b.o)*vw*.015;g.beginPath();let on=0;
   for(let i=a;i<P.length;i++){const p=P[i];if(p[5]>ex||p[5]>walk+vw*1.6)break;const x=toX(p[0]),dry=ns(i*.055+b.k*90);if(x<-80||x>vw+80||dry<.16+.3*Math.max(0,Math.abs(b.o)-.55)){on=0;continue}
    const y=p[1]+p[3]*b.o*p[4],xx=x+(dir>0?-1:1)*p[2]*b.o*p[4];on?g.lineTo(xx,y):g.moveTo(xx,y);on=1}
   g.lineWidth=b.w*vh*.0034;g.stroke()}
  g.restore()}}

/* ---------- everything that follows the scroll ---------- */
const say=gsap.timeline({paused:true}).set('#say h1',{visibility:'visible'}).from('#say .ln>span',{yPercent:115,duration:1.1,stagger:.12,ease:'expo.out'});
const aim=gsap.timeline({paused:true}).set('#aim',{visibility:'visible'}).from('#aim p',{opacity:0,y:16,duration:.7,ease:'power3.out'}).from('#aim .paint',{clipPath:'inset(-10% 0 -10% 100%)',duration:.8,ease:'power3.inOut'},.15);
// a and b: dusk and night. They fall by themselves (see evening), never with the scroll. d: a slow step towards the painting. h: the headline may show
let sayOn=0,aimOn=0,words=[],cur=0,V={a:0,b:0,x:0,i:still?1:0,z:1.07,d:0,h:0};
const play=(t,on)=>still?t.progress(on?1:0):on?t.timeScale(1).play():t.timeScale(2.4).reverse();
function split(){const h=$('state');h.innerHTML=h.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');words=[...h.children]}
function draw(speed=0){const y=pos;
 if(pg==='home'){const flat=root.classList.contains('calm'),from=openH-vh*2;
  V.x=flat?0:cl((y-from)/(vh*.95));V.zz=V.z+V.d+V.x*.12;
  $('pin').style.visibility=V.x<1?'visible':'hidden';$('pin').style.opacity=1-sm(V.x,0,1);if(!room){$('f1').style.opacity=V.a;$('f2').style.opacity=V.b}
  $('pin').style.setProperty('--in',sm(V.i,.3,.9).toFixed(3));$('hint').style.visibility=y>vh*.06?'hidden':'visible';const near=V.x<.18,so=near&&V.h>0,ao=near&&V.i>.6;if(so!=sayOn){sayOn=so;play(say,so)}if(ao!=aimOn){aimOn=ao;play(aim,ao)}}
 if(pg==='evening'){X=cl((y-wallY)/(vh*.95));const cv=$('cover').firstElementChild,lap=$('film').hidden;cv.style.opacity=lap?1-sm(X,.12,.62):1-X;cv.style.visibility=X<1?'visible':'hidden';
  // the words leave first, then the photograph, and only then do the works come up out of the bare wall: never two pictures or two texts at once
  cv.lastElementChild.style.opacity=lap?1-sm(X,0,.3):1;for(const i of['track','line','plan'])$(i).style.opacity=lap?sm(X,.55,.95):1;$('eve-p').style.transform=still?'':`scale(${(1+X*.05).toFixed(4)})`;
  if(y>wallY-vh&&y<wallY+vh+span+vh){const walk=walkAt(y),L=left(walk);$('track').style.transform=$('walls').style.transform=`translate3d(${dir*walk}px,0,0)`;
   works.forEach((w,i)=>{const d=(L+wx[i]-vw/2)/vw;if(Math.abs(d)>1.4)return;w.style.setProperty('--lit',(1-sm(Math.abs(d),small.matches?.5:.4,.95)).toFixed(3));w.style.transform=still?'':`rotateY(${cl(d*-9+speed*dir*.05,-10,10).toFixed(2)}deg) translateZ(${(-Math.abs(d)*45).toFixed(1)}px)`});
   bigs.forEach((b,i)=>{const d=(L+bx[i]-vw/2)/vw;b.style.transform=still?'':`translateX(${(d*vw*.07).toFixed(1)}px)`;if(X>.35&&Math.abs(d)<.78)b.classList.add('in');else if(Math.abs(d)>1.2)b.classList.remove('in')});
   jambs.forEach((j,i)=>{const e=dir>0?vw/2-(L+rx[i][0]):L+rx[i][0]+rx[i][1]-vw/2;j.style.transform=`scaleX(${cl(e/vw*2)})`});
   cur=Math.max(0,rx.findIndex(([l,w])=>L+l<=vw/2&&L+l+w>vw/2));
   const q=plans[cur],f=cl((vw/2-L-rx[cur][0])/rx[cur][1]);$('you').style.transform=`translateX(${q.offsetLeft+f*q.offsetWidth}px) rotate(${cl(speed*.2,-14,14)}deg)`;drawLine(walk)}}
 // the menu takes the colour it needs from whatever is behind it
 const at=i=>{const q=typeof i==='string'?$(i):i,b=q.getBoundingClientRect();return b.height>0&&b.top<=38};topBar(y);$('top').classList.toggle('away',!menuOn&&$('foot').getBoundingClientRect().top<vh*.45);let k='#06202a',mixd=0,floor;
 if(at('foot'))k='#f2f8f4';else if(pg==='visit'||pg==='evenings')k='#f2f8f4';else if(pg==='hosts')k=$('hosts-t').getBoundingClientRect().top<=38+cl(vw*.08,60,130)*.72?'#06202a':'#f2f8f4';else if(pg==='home'){if(at('eye')||at('shown')||at('door')||at('forart')||at('who')||at('next')||V.a>.6||V.i<.5)k='#f2f8f4'}
 else if(pg==='evening'){if(at('facts'))k='#f2f8f4';else if(at('names'))k='#f2f8f4';else if(at('clips'))k='#f2f8f4';else if(floor=[...$('floor').children].filter(at).at(-1))k=floor.dataset.ink;else if(X>.45&&!(at('film')&&$('works').getBoundingClientRect().top>38))mixd=1;else k='#f2f8f4'}
 if(strip){k='#f2f8f4';mixd=0}
 const L=mixd?left(walkAt(y)):0;tops.forEach(n=>{let c=k;if(menuOn)c='#fff';else if(mixd){const r=n.getBoundingClientRect(),m=r.left+r.width/2,i=rx.findIndex(([l,w])=>m>=L+l&&m<L+l+w);if(i>=0){const e=dir>0?m-(L+rx[i][0]):L+rx[i][0]+rx[i][1]-m,j=jambs[i]?jambs[i].getBoundingClientRect().width:0;c=R[e<j?i+1:i][1]}}n.style.setProperty('--k',c);n.style.setProperty('--g',c==='#f2f8f4'||c==='#fff'?'var(--gold)':c)})}
let topY=0,gone=false,strip=false;
function topBar(y){if(menuOn||y<vh*.1){gone=false;topY=y;if(!menuOn)strip=false}else if(gone?y>topY:y<topY)topY=y;else if(y>topY+14){gone=true;topY=y}else if(y<topY-26){gone=false;topY=y}if(!menuOn&&y>=vh*.1&&!gone)strip=true;$('top').classList.toggle('gone',gone);$('top').classList.toggle('strip',strip&&!menuOn)}
let menuOn=false;

/* ---------- clock ---------- */
let lenis=null;if(!still&&window.Lenis)lenis=new Lenis({lerp:.075,wheelMultiplier:.9});
let intro=false,wait=null;const goTo=(y,now)=>{if(intro&&!now){wait=y;return}if(lenis)lenis.scrollTo(y,now?{immediate:true,force:true}:{duration:1.8,easing:t=>t<.5?8*t**4:1-((-2*t+2)**4)/2});else scrollTo(0,y)};
let slow=0;const ease=(dt,p)=>{slow=dt>26&&dt<400?slow+1:Math.max(0,slow-.5);if(slow>45&&p.scale>.55){p.scale*=.75;p.size();slow=0}};
let last=0,vis=false,idle=0,lastY=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($('foot'));
const lead={x:0,y:0};
function tick(time,dt){const live=pg==='home'&&V.x<1&&scrollY<openH;if(pg==='hosts'&&ready)hostRoom.tick(hostO(time,dt));if(pg==='artists'&&ready)artLine.tick(hostO(time,dt),scrollY);window.stage?.({pg,vw,vh,dir,still,small:small.matches,time,dt,lead,moved,touch,tap});if(!still){if(room&&live)ease(dt,room);else if(velvet&&pg==='evenings'&&!vis)ease(dt,velvet);else if(marble&&vis)ease(dt,marble)}lenis?.raf(time*1000);const y=scrollY,speed=mix(last,y-lastY,.25);lastY=y;last=speed;pos=y;draw(speed);if(pg==='evenings'&&ready)curtain(time,dt);
 if(room&&live&&ready&&!still){if(!still&&(touch||!moved)&&V.i>.6){const q=time*.3;room.brush(.5+.42*Math.sin(q*1.3),.25+.13*Math.sin(q*2.1+1),.5)}room.draw({a:V.a,b:V.b,x:0,i:V.i,z:V.zz},time)}else if(room&&still&&ready&&live)room.draw({a:V.a,b:V.b,x:0,i:1,z:V.zz},0);
 if(marble&&vis){if(!still&&(touch||time-fMove>4)){const q=time*.5;marble.brush(.5+.4*Math.sin(q),.42+.28*Math.sin(q*1.7),.55)}marble.draw({},still?20:time+20)}}
let moved=false,fMove=-9,ready=false;
let tap=-9;const touched=e=>{if(e.pointerType!=='mouse'){lead.x=e.clientX;lead.y=e.clientY;tap=gsap.ticker.time}};addEventListener('pointerdown',touched,{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return touched(e);lead.x=e.clientX;lead.y=e.clientY;moved=true;
 if(pg==='home'&&room&&V.x<1&&V.i>.4)room.brush(e.clientX/vw,1-e.clientY/vh);if(pg==='evenings')velvet?.brush(e.clientX/vw,1-e.clientY/vh,.8);if(marble&&vis){const r=$('foot').getBoundingClientRect(),v=1-(e.clientY-r.top)/r.height;if(v<1.1){marble.brush(e.clientX/vw,v);fMove=gsap.ticker.time}}},{passive:true});

/* ---------- arriving ---------- */
let introT=null,nightIn=null,fell=false;
// night falls once, by itself, the first time the living room is seen: dusk, then the light over the painting, then the headline
const evening=()=>{if(fell)return;fell=true;if(still){V.a=V.b=V.h=1;return}
 const t=gsap.timeline({paused:true}).to(V,{a:1,duration:2.3,ease:'sine.inOut'},0).to(V,{b:1,duration:2.4,ease:'sine.inOut'},1.7).set(V,{h:1},2.7).to(V,{d:.07,duration:12,ease:'sine.inOut'},1.7).to('#hint',{opacity:1,duration:.8},4.2);
 Promise.race([nightIn,new Promise(r=>setTimeout(r,2000))]).then(()=>t.play())};
E=LEAD=EVENINGS.find(x=>x.id===NOW);
// the artists page names whose works hung in the latest evening
{const a=LEAD.artists||[];$('peers').hidden=!a.length;const l=roll(a),put=(n,fa,e)=>{n.dataset.fa=fa;n.dataset.en=e;n.textContent=fa};put($('peers-t'),`آثار این هنرمندان در ${LEAD.name.fa} دیده شد`,`Works by these artists were shown at ${LEAD.name.en}`);put($('peers-l'),l.fa,l.en);put($('peers-a'),`${LEAD.name.fa} را ببینید`,`See ${LEAD.name.en}`);$('peers-a').href='#evening-'+LEAD.id;const s=LEAD.sponsor;put($('sponsor'),s?`نام شما کنار همان شب می‌آید، مثل ${s.fa} کنار ${LEAD.name.fa}.`:'نام شما کنار همان شب می‌آید.',s?`Your name stands beside that evening, as ${s.en}’s did beside ${LEAD.name.en}.`:'Your name stands beside that evening.');
 const w=daily(LEAD),many=turns(LEAD).length>1,o=w&&(known(w)?spoken(w):{fa:`اثری از ${LEAD.name.fa}`,en:`a work from ${LEAD.name.en}`});if(w)put($('room-c'),`${many?'امروز ':''}روی دیوار: ${o.fa}`,`On the wall${many?' today':''}: ${o.en}`)}
{const r=where(),lead=daily(LEAD),atHome=r.p==='home';
const dusk=()=>nightIn=Promise.all([0,1,2].map(scene).concat(face(lead),face(statue()))).then(()=>{dress();if(still)draw()});
Promise.all([document.fonts.load('700 40px Sahel','هوما'),document.fonts.load("700 40px 'Sahel Latin'",'Ho'),pictures(LEAD),...(atHome?[scene(0),face(lead)]:[]),r.e&&r.e!==LEAD?pictures(r.e):0]).then(()=>{E=LEAD;if(atHome)dress();stage.paint(LEAD);landing();archive();hang((r.e||LEAD).id);pg=r.p;turn();say2();split();ready=true;greet();size();lastY=scrollY;gsap.ticker.add(tick);if(r.w)setTimeout(()=>visitWork(r.w,1),60);
 const lp=getComputedStyle(document.querySelector('.wipe path')),o=parseFloat(lp.strokeDashoffset)||0,f0=parseFloat(lp.fillOpacity)||0,w=$('wipe'),soon=still||pg!=='home'||scrollY>40;root.classList.add('here');dusk().then(()=>all('#door-p img').forEach(i=>i.loading='eager'));
 if(soon){V.i=1;V.z=1;if(pg==='home')evening();if(!still)gsap.fromTo(w,{autoAlpha:1},{autoAlpha:0,duration:.7,ease:'sine.inOut'});return}
 // the crown that was being drawn while the page loaded carries straight on into the opening
 const lg=document.querySelector('.top .logo'),nav=document.querySelector('.top nav'),t=.7*o;lenis?.stop();intro=true;gsap.set([lg,nav],{opacity:0});gsap.set('#intro',{opacity:1});gsap.set('#intro path',{strokeDasharray:1,strokeDashoffset:o,fillOpacity:f0});if(!room)gsap.set('#pin .flat',{opacity:0});
 const free=()=>{if(!intro)return;intro=false;lenis?.start();if(wait!==null){goTo(wait);wait=null}};
 introT=gsap.timeline().to('#intro path',{strokeDashoffset:0,duration:Math.max(.01,1.1*o),ease:'power2.out'}).to('#intro path',{fillOpacity:1,duration:.5,ease:'sine.inOut'},t).from('#intro .ln>span',{yPercent:115,duration:1,ease:'expo.out'},Math.max(0,t-.25))
  .to(V,{i:1,duration:2.6,ease:'sine.out'},t+.95).to(V,{z:1,duration:3.4,ease:'power2.out'},t+.95).to('#pin .flat',{opacity:1,duration:1},t+.95)
  .to('#intro',{opacity:0,duration:.7},t+1.15).to([lg,nav],{opacity:1,duration:.8},t+1.65).call(free,null,t+1.65).call(evening,null,t+2.2)})}
addEventListener('resize',()=>ready&&size());
// anything that changes the page's length later must not leave the sections measured wrong
let tall=0;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(ready&&Math.abs(h-tall)>2&&!turning){tall=h;size();tall=document.body.offsetHeight}}).observe(document.body);small.addEventListener('change',()=>ready&&size());

/* ---------- getting around ---------- */
const goS=(l,w,now)=>{const c=l+w/2,walk=cl(dir>0?tw-c-vw/2:c-vw/2,0,tw-vw);goTo(wallY+vh+walk/(tw-vw)*span,now)};
$('plan').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.r;i?goS(...rx[i]):goTo(wallY+vh)}};
const menu=on=>{menuOn=on;$('menu').classList.toggle('on',on);$('burger').setAttribute('aria-expanded',on);on?lenis?.stop():lenis?.start()};$('burger').onclick=()=>menu(!menuOn);
// every page has its own address: #evenings, #evening-first, #artists, #visit, #invitation, and every work: #evening-first/shore. No address is the landing page.
function where(){const h=decodeURIComponent(location.hash.slice(1)),m=h.match(/^evening-([^/]+)(?:\/(.+))?$/),e=m&&EVENINGS.find(x=>x.id===m[1]);return e?{p:'evening',e,k:'evening-'+e.id,w:e.works.find(w=>w.id===m[2])}:h==='invitation'?{p:'visit',k:h,inv:true}:['evenings','artists','hosts','visit'].includes(h)?{p:h,k:h}:{p:'home',k:'home'}}
const greet=()=>{if(pg==='hosts'){hostRoom.enter(hostO());say2()}if(pg==='evening')eager();if(pg==='artists')artLine.enter(hostO(),scrollY);if(pg==='artists'&&!still)gsap.fromTo(words,{opacity:.12},{opacity:1,duration:1.1,stagger:.07,ease:'sine.out',overwrite:true});if(pg==='visit'&&!still)lampUp();if(pg==='evenings')still?Q.open=1:gsap.fromTo(Q,{open:0},{open:1,duration:3,delay:.35,ease:'sine.inOut',overwrite:true})};
const been={};let here=where().k,fwd=false,turning=false,then=null;try{history.scrollRestoration='manual'}catch{}
const NAMES={home:['هوما آرت','Hooma Art'],evenings:['شب‌ها','Evenings'],artists:['برای هنرمندان','For artists'],hosts:['میزبانی و حمایت','Host or sponsor'],visit:['بازدید خصوصی','A private viewing'],invitation:['درخواست دعوت','Request an invitation']};
const named=()=>{const r=where(),t=r.w?spoken(r.w):r.e?r.e.name:{fa:NAMES[r.k][0],en:NAMES[r.k][1]};document.title=r.k==='home'?'هوما آرت | Hooma Art':en()?`${t.en[0].toUpperCase()+t.en.slice(1)} | Hooma Art`:`${t.fa} | هوما آرت`};
// a work on the wall opens close up; a sculpture or a long work is shown where it stands
let inside=false;
function visitWork(w,quick){if(!w){if(now>=0)shut();return}const i=W.findIndex(x=>x[0]===w.id);if(i<0){if(now>=0)close();const n=document.querySelector(`#floor [data-id="${w.id}"]`);if(n)goTo(n.getBoundingClientRect().top+scrollY,1);return}
 if(now===i)return;if(now>=0){turnTo(i,(i-now+W.length)%W.length>W.length/2?-1:1);return}
 const r=fr(i).getBoundingClientRect();if(quick||r.left<0||r.right>vw||r.top<0||r.bottom>vh){lenis?.resize();goS(wx[i]-works[i].offsetWidth/2,works[i].offsetWidth,1);pos=lastY=scrollY;draw()}open(i)}
function turn(){invite=!!where().inv;purpose();named();root.dataset.pg=pg;all('.page').forEach(n=>n.hidden=n.dataset.p!==pg);const n=pg==='evening'?'evenings':invite?'invitation':pg;root.classList.toggle('inviting',invite);all('.top nav a,.sheet a').forEach(a=>a.hash==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
async function route(){const r=where();if(turning)return;if(r.k===here){fwd=false;named();if(r.e)visitWork(r.w);return}inside=false;turning=true;if(menuOn)menu(false);if(now>=0)close();if(intro)introT.progress(1);wait=null;been[here]=scrollY;const y=fwd?0:been[r.k]||0,w=$('wipe'),t=still?0:.5;fwd=false;lenis?.stop();
 try{await Promise.all([gsap.to(w,{autoAlpha:1,duration:t,ease:'sine.inOut'}),r.e&&r.e!==E?pictures(r.e):0]);if(r.e&&r.e!==E)hang(r.e.id);pg=r.p;here=r.k;turn();head=0;X=0;size();lenis?.resize();lenis?.start();goTo(y,1);scrollTo(0,y);pos=lastY=topY=y;gone=false;last=0;draw();tall=document.body.offsetHeight;greet();if(r.w)visitWork(r.w,1);if(pg==='home')evening();$('main').focus({preventScroll:true});if(then){then();then=null}}
 finally{gsap.to(w,{autoAlpha:0,duration:still?0:.7,ease:'sine.inOut',delay:still?0:.08});turning=false}if(where().k!==here||now>=0&&!where().w)route()}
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
function fill(i){now=i;const w=W[i],r=R[w[5]];for(const[k,v]of Object.entries({bg:r[0],fg:r[1],ln:r[2],gl:r[3],ba:r[4],bb:r[5],bt:r[6],gx:dir>0?'36%':'64%'}))N.style.setProperty('--'+k,v);$('n-img').style.cssText=`aspect-ratio:auto ${w[3]};background-image:url(${tiny(w[8])})`;$('n-img').src=src(w);$('n-img').alt=w[9][en()?'en':'fa'];$('n-t').textContent=T(w);$('n-k').textContent=w[6][en()?1:0];$('n-d').textContent=facts(w[8]);const b=small.matches?vw-48:vw*.56;Pc.style.width=b+'px';Pc.style.setProperty('--fh',b/w[3]+'px')}
const fr=i=>works[i].querySelector('.frame'),origin=r=>{N.style.setProperty('--ox',r.left+r.width/2+'px');N.style.setProperty('--oy',r.top+r.height/2+'px')};
const read=()=>{N.classList.add('read');gsap.fromTo('#n-t',{yPercent:115},{yPercent:0,duration:1,ease:'expo.out'});gsap.fromTo('.label p',{opacity:0,y:18},{opacity:1,y:0,duration:.7,stagger:.08,delay:.15});gsap.fromTo('.label .go>*',{clipPath:'inset(-20% 0 -20% 100%)'},{clipPath:'inset(-20% -5% -20% -5%)',duration:.8,stagger:.12,delay:.25,ease:'power3.inOut'})};
function open(i){clearTimeout(timer);from=works[i].querySelector('button');fill(i);const r=fr(i).getBoundingClientRect();origin(r);N.className='near-by on';put({x:r.left,y:r.top,w:r.width},1);fr(i).style.visibility='hidden';lenis?.stop();root.style.overflow='hidden';N.offsetWidth;N.classList.add('in');put(target());timer=setTimeout(()=>{read();$('n-back').focus({preventScroll:true})},still?0:800)}
function shut(cb){clearTimeout(timer);N.classList.remove('read','house');const r=fr(now).getBoundingClientRect();origin(r);N.offsetWidth;N.classList.remove('in');put({x:r.left,y:r.top,w:r.width});timer=setTimeout(()=>{works.forEach((_,i)=>fr(i).style.visibility='');N.className='near-by';root.style.overflow='';lenis?.start();now=-1;cb?cb():from?.focus({preventScroll:true})},still?0:cb?300:1260)}
const leave=()=>inside?history.back():location.replace('#evening-'+E.id),step=d=>location.replace(`#evening-${E.id}/${W[(now+d+W.length)%W.length][0]}`);
function turnTo(i,d){N.classList.remove('read');clearTimeout(timer);Pc.style.transition='opacity .25s';Pc.style.opacity=0;timer=setTimeout(()=>{works.forEach((_,j)=>fr(j).style.visibility='');fill(i);const w=works[i];root.style.overflow='';goS(wx[i]-w.offsetWidth/2,w.offsetWidth,1);root.style.overflow='hidden';fr(i).style.visibility='hidden';from=w.querySelector('button');const t=target();put({x:t.x-dir*d*90,y:t.y,w:t.w},1);Pc.style.transition='transform .9s var(--out),opacity .4s';Pc.style.opacity='';put(t);read();setTimeout(()=>Pc.style.transition='',950)},270)}
$('track').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&now<0&&!dragged){inside=true;location.hash=`evening-${E.id}/${W[+b.dataset.w][0]}`}});
const house=()=>{const h=N.classList.toggle('house');put(h?houseAt():target())};
$('n-home').onclick=house;$('n-back').onclick=()=>N.classList.contains('house')?house():leave();$('n-next').onclick=()=>step(1);$('n-prev').onclick=()=>step(-1);
let invite=false;window.askFor=id=>{const i=EX.findIndex(w=>w.id===id);if(id==='next'){fwd=true;location.hash='invitation';return}$('w'+(i>=0?W.length+i:shown()))?.click();visit()};
// one form, two purposes: a private viewing of a work, or an invitation to the next evening
function purpose(){const v=invite,put=(i,fa,e)=>{const n=$(i);n.dataset.fa=fa;n.dataset.en=e;n.textContent=en()?e:fa};$('which').hidden=v||!$('pick').children.length;$('done').textContent='';all('#form .err').forEach(n=>n.textContent='');
 put('ask-t',v?'درخواست دعوت':'درخواست بازدید خصوصی',v?'Request an invitation':'Request a private viewing');put('ask-b',v?'درخواست دعوت':'درخواست بازدید خصوصی',v?'Request an invitation':'Request a private viewing');
 put('ask-1',v?' هستم و مایلم به ':' هستم و مایلم ',v?', and I would love to be invited to ':', and I would love to see ');put('ask-2',v?' دعوت شوم. شمارهٔ تماس من ':' را از نزدیک ببینم. شمارهٔ تماس من ',v?'. My number is ':' in person. My number is ');
 put('ask-l',v?'مهمانان شخصاً دعوت می‌شوند. نام شما نزد ما می‌ماند.':'زمان بازدید را با شما هماهنگ می‌کنیم. قیمت را در گفت‌وگو می‌گوییم و پرداخت آنلاین لازم نیست.',v?'Guests are invited personally. Your name stays with us.':'We will find a time that suits you. Prices are shared in conversation, and nothing is paid online.');chosen()}
const close=()=>{clearTimeout(timer);works.forEach((_,i)=>fr(i).style.visibility='');N.className='near-by';root.style.overflow='';now=-1};
$('n-ask').onclick=()=>{$('w'+now).click();visit(()=>$('v-name').focus({preventScroll:true}))};
addEventListener('keydown',e=>{if(menuOn&&e.key==='Escape')return menu(false);if(now<0){if(pg==='evening'&&/^Arrow(Left|Right)$/.test(e.key)&&!e.target.matches('input')&&pos>wallY+vh*.5&&pos<wallY+vh+span)goTo(cl(pos+(e.key==='ArrowLeft'?dir:-dir)*vw*.7*span/(tw-vw),wallY+vh,wallY+vh+span));return}
 if(e.key==='Escape')$('n-back').click();else if(!N.classList.contains('house')&&/^Arrow(Left|Right)$/.test(e.key))step((e.key==='ArrowLeft'?1:-1)*dir);
 else if(e.key==='Tab'){const f=N.classList.contains('house')?[$('n-back')]:[$('n-back'),$('n-prev'),$('n-next'),$('n-ask'),$('n-home')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
addEventListener('resize',()=>{if(now>=0){fill(now);put(N.classList.contains('house')?houseAt():target(),1)}});

/* ---------- the request, spoken as a sentence ---------- */
const shown=()=>Math.max(0,W.findIndex(w=>w[0]===E.show?.visit));// the work under the lamp until another is chosen
const picker=()=>{const at=shown();EX=E.works.filter(w=>shape(w)!=='wall');const L=[...W.map(w=>[tiny(w[8]),w[9]]),...EX.map(w=>[w.thumb||tiny(w),spoken(w),shape(w)==='long'?'':'obj'])];$('pick').innerHTML=L.map((x,i)=>`<label><input type="radio" name="w" id="w${i}" value="${i}" ${told(x[1],'aria-label')}${i===at?' checked':''}><img class="${x[2]||''}" src="${x[0]}" alt="" loading="lazy"></label>`).join('')};
const chosenFa=()=>{const q=document.querySelector('.pick :checked'),c=q?+q.value:-1,w=c<0?null:c<W.length?W[c][8]:EX[c-W.length];return w?`${spoken(w).fa} (${w.id})`:E.name.fa||E.name.en};
const chosen=()=>{const q=document.querySelector('.pick :checked'),c=q&&!invite?+q.value:-1,k=en()?'en':'fa';$('chosen').textContent=c<0?(invite?NEXT:E).name[k]:spoken(c<W.length?W[c][8]:EX[c-W.length])[k];if(!still&&pg==='visit')gsap.fromTo('#chosen',{opacity:0},{opacity:1,duration:.7,ease:'sine.out'})/* a wipe would hide the second line when the words wrap */;
 const x=c>=W.length?EX[c-W.length]:0;c<0?invite?hangUp('next'):hangUp(E.id,fit(E.photo?.wide),0,E.photo?.wide):x?hangUp(E.id+x.id,img(x),!!x.cut):hangUp(E.id+src(W[c]),src(W[c]))};
// the private viewing: the lamp goes down, the chosen work is hung, the lamp comes back up
let hungNow,hangT=0;const lights=()=>['.viewing .glow','.viewing .lamp i'];
async function hangUp(key,s,cut,full){if(key===hungNow)return;hungNow=key;const me=++hangT,quiet=still||pg!=='visit'||!$('hung').firstChild,h=$('hung'),got=s&&first(s,full);
 const dark=quiet?0:gsap.timeline({defaults:{duration:.45,ease:'power2.in',overwrite:true}}).to(lights(),{opacity:.06},0).to(h,{filter:'brightness(.08)'},0);
 let r=1.35;if(s){const m=await got;s=m?.getAttribute('src');if(m)r=m.naturalWidth/m.naturalHeight}
 if(dark)await dark;if(me!==hangT)return;
 h.className='hung'+(s&&cut?' cut':'');h.style.setProperty('--r',r.toFixed(3));
 h.innerHTML=s?(cut?'':'<span class="frame">')+`<img src="${esc(s)}" alt="">`+(cut?'':'</span>'):`<span class="frame wait"><svg class="crown" viewBox="0 0 261 116"><path d="${CROWN}"/></svg></span>`;
 if(!quiet)lampUp()}
function lampUp(){gsap.fromTo(lights(),{opacity:.06},{opacity:1,duration:1.3,ease:'power2.out',delay:.12,overwrite:true});gsap.fromTo('#hung',{filter:'brightness(.08)'},{filter:'brightness(1)',duration:1.3,ease:'power2.out',delay:.12,overwrite:true,clearProps:'filter'});
 gsap.timeline({defaults:{ease:'sine.inOut'}}).set('#lamp',{rotation:0}).to('#lamp',{rotation:1.5,duration:.7}).to('#lamp',{rotation:-1,duration:1.1}).to('#lamp',{rotation:.5,duration:1.1}).to('#lamp',{rotation:0,duration:1.2})}
$('pick').addEventListener('change',()=>chosen());
const holders=()=>{const e=en();$('v-name').placeholder=e?'your name':'نام شما';$('v-tel').placeholder=e?'phone':'شمارهٔ تماس';$('a-name').placeholder=$('v-name').placeholder;$('a-tel').placeholder=$('v-tel').placeholder;$('a-link').placeholder=e?'Instagram or website':'اینستاگرام یا وب‌سایت'};
// an artist puts a photo of their own work in the frame; it is read here and goes nowhere
let mine=null;const tell=(fa,e)=>$('adone').textContent=en()?e:fa;
$('a-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader,m=new Image,bad=()=>{tell('این عکس باز نشد. لطفاً عکس دیگری را امتحان کنید.','That photo would not open. Please try another.');$('send').scrollIntoView({behavior:still?'auto':'smooth',block:'end'})};r.onerror=m.onerror=bad;r.onload=()=>m.src=r.result;m.onload=()=>{const a=m.naturalWidth/m.naturalHeight,b=$('mine');mine?.remove();mine=m;m.alt='';b.classList.add('has');b.classList.remove('need');right($('a-file'));b.style.setProperty('--ar',a);b.append(m);artLine.frame(hostO());$('adone').textContent='';if(!still)gsap.fromTo(m,{opacity:0,scale:1.08},{opacity:1,scale:1,duration:1.4,ease:'power2.out'})};r.readAsDataURL(f)};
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
// what is missing is explained under the sentence, before anyone is thanked
const wrong=(i,f,e)=>{$(i.id+'-err').textContent=en()?e:f;i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',i.id+'-err')},right=i=>{i.removeAttribute('aria-invalid');$(i.id+'-err').textContent=''};
for(const k of['a-name','a-tel','v-name','v-tel'])$(k).addEventListener('input',e=>right(e.target));
function good(name,tel){let bad=null;if(digits(tel.value).replace(/\D/g,'').length<8){wrong(tel,'لطفاً شمارهٔ تماس را کامل بنویسید.','Please write the full phone number.');bad=tel}if(!name.value.trim()){wrong(name,'لطفاً نامتان را بنویسید.','Please write your name.');bad=name}bad?.focus();return!bad}
$('to-send').onclick=()=>{goTo($('mywall').getBoundingClientRect().top+scrollY-(small.matches?20:110));setTimeout(()=>$('a-name').focus({preventScroll:true}),still?0:1700)};
$('aform').onsubmit=e=>{e.preventDefault();if(!good($('a-name'),$('a-tel')))return;if(!mine){wrong($('a-file'),'لطفاً عکس اثرتان را هم انتخاب کنید.','Please choose a photo of your work too.');$('mine').classList.add('need');goTo($('mywall').getBoundingClientRect().top+scrollY-(small.matches?20:110));return}
 post(e.target,'adone',()=>({role:'artist',name:$('a-name').value,phone:digits($('a-tel').value),link:$('a-link').value,message:'ارسال اثر از صفحهٔ هنرمندان',image:copy(mine)}),()=>{e.target.reset();mine.remove();mine=null;$('mine').classList.remove('has');$('mine').style.removeProperty('--ar');artLine.frame(hostO())})};
$('form').onsubmit=e=>{e.preventDefault();if(!good($('v-name'),$('v-tel')))return;const what=invite?'درخواست دعوت: '+NEXT.name.fa:'درخواست بازدید: '+chosenFa();
 post(e.target,'done',()=>({role:'viewing',name:$('v-name').value,phone:digits($('v-tel').value),message:what}),()=>{$('v-name').value=$('v-tel').value='';chosen()})};
const say2=()=>all('[data-en]').forEach(n=>{n.dataset.fa??=n.innerHTML;n.innerHTML=en()?n.dataset.en:n.dataset.fa})||all('[data-at]').forEach(n=>n.setAttribute(n.dataset.at,en()?n.dataset.atEn:n.dataset.atFa));

/* ---------- hanging an evening ---------- */
// the first of these that opens
async function first(...l){for(const f of l)if(f){const m=new Image;m.src=f;try{await m.decode();return m}catch{}}}
// thumbnails are enough to colour the rooms and the eye; the works themselves arrive once the page is open
function pictures(e){return Promise.all(e.works.map(w=>w._tp??=first(tiny(w)).then(async m=>{if(!m){w._raw=true;m=await first(raw(w))}w._t=m||Object.assign(document.createElement('canvas'),{width:8,height:8});if(!m){const g=w._t.getContext('2d');g.fillStyle='#0b4a50';g.fillRect(0,0,8,8)}})))}
function statue(){return small.matches?null:LEAD.works.find(w=>shape(w)==='stand'&&w.cut)}function face(w){return w&&(w._mp??=first(fit(raw(w)),raw(w)).then(m=>w._m=m))}// on a phone the sculpture stands outside the picture
const pic=(p,z)=>`<source media="(max-width:859px)" srcset="${lite(p.tall||p.wide,'m')}"><img src="${lite(p.wide,'l')}" data-full="${p.wide}" data-tall="${p.tall||p.wide}" ${p.alt?told(p.alt):'alt=""'}${z||''}>`;
document.addEventListener('error',e=>{const i=e.target,f=i.dataset?.full&&(small.matches?i.dataset.tall:i.dataset.full);if(f){delete i.dataset.full;i.parentNode.querySelectorAll('source').forEach(n=>n.remove());i.src=f}},true);
const eager=()=>all('#track img,#floor img,#eve-p img').forEach(i=>i.loading='eager');
// once its day has ended in Tehran, an evening says of itself that it has been held
const held=(v,o)=>Date.now()>Date.parse(v.iso+'T23:59:59+03:30')?{fa:`${o.fa} برگزار شد`,en:`Held on ${o.en}`}:o;
// the landing page only ever knows the latest evening
function landing(){$('door-p').innerHTML=pic(LEAD.photo,' loading="lazy"');const put=(n,o)=>{n.dataset.fa=n.innerHTML=o.fa;n.dataset.en=o.en};put($('door-n'),LEAD.name);put($('door-d'),held(LEAD,LEAD.date));$('door-a').href='#evening-'+LEAD.id;$('door-l').innerHTML=(LEAD.artists||[]).map(x=>two(x,'li')).join('');
 // the work from the living room. If its artist is known, up to two more follow, each by another artist; if not, all the artists are named beside it
 const w0=daily(LEAD),had={},all12=LEAD.artists||[],l=w0&&!known(w0)?[w0]:[w0,...LEAD.works].filter(w=>w&&known(w)&&shape(w)!=='long'&&!had[by(w).fa]&&(had[by(w).fa]=1)).slice(0,3);$('door-l').hidden=!!w0&&!known(w0);root.style.setProperty('--wall',LEAD.wall||'#0b3c49');
 $('shown').innerHTML=l.map(w=>{const o=heading(w),f=lines(o.fa),g=lines(o.en),t=label(w),to=`#evening-${LEAD.id}/${w.id}`,n=Array.from({length:Math.max(f.length,g.length)},(_,i)=>`<span class="ln">${two({fa:f[i]||' ',en:g[i]||' '})}</span>`).join(' ');
  return`<section class="solo" style="--ar:${w.ratio};--n:${Math.max(...f.map(s=>s.length))};--n-en:${Math.max(...g.map(s=>s.length))}"><div class="pin"><a class="hangs${w.cut?' cut':''}${w.ratio<.8?' slim':''}" href="${to}"><img src="${img(w)}" ${told(w.alt||spoken(w))}></a><div class="whose${known(w)||!all12.length?'':' many'}">${known(w)||!all12.length?`<h2>${n}</h2>${two({fa:t[0],en:t[1]},'p')}`:`<h2><span class="ln">${two({fa:`هنرمندان ${LEAD.name.fa}`,en:`Artists of ${LEAD.name.en}`})}</span></h2><ul>${all12.map(x=>two(x,'li')).join('')}</ul>`}<a class="paint" href="${to}">${two({fa:'این اثر را ببینید',en:'Look at this work'})}</a></div></div></section>`}).join('');
 const o=window.WHO||{},full=['name','role','words'].every(k=>o[k]?.fa&&o[k].en);$('who').hidden=!full;if(full)$('who').innerHTML=(o.photo?`<img src="${esc(o.photo)}" alt="" loading="lazy">`:'')+`<div>${two({fa:'چه کسی شما را دعوت می‌کند',en:'Who is inviting you'},'h2')}${two(o.words,'blockquote')}<p>${two(o.name,'b')}${two(o.role)}</p></div>`}
// the archive, newest first: a photograph of the evening, its name and date, and its works hung small beneath
function archive(){const was=E;nights=[...EVENINGS].sort((a,b)=>a.iso<b.iso?1:-1);
 $('scenes').innerHTML=nights.map(v=>{const p=v.curtain||v.photo;return`<picture class="scene" style="--fx:${(p.focus??.5)*100}%">${pic({wide:p.wide,tall:p.tall,alt:''},' loading="lazy"')}</picture>`}).join('');
 $('shelf').innerHTML=nights.map(v=>{E=v;const n=(v.artists||[]).length,k=kinds(0),num=n.toString().replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);return`<a class="past" href="#evening-${v.id}"><span class="see"></span><span class="tx"><b>${two(v.name)}</b>${two(held(v,v.date))}${two({fa:k+(n?`، ${num} هنرمند`:'')+(v.film?'، همراه با فیلم':''),en:kinds(1)+(n?`, ${n} artists`:'')+(v.film?', with film':'')})}<span class="dab">${two({fa:'دیدن این شب',en:'See this evening'})}</span></span></a>`}).join('')
 +`<div class="past"><span class="tx"><b>${two(NEXT.name)}</b>${two({fa:'مهمانان شخصاً دعوت می‌شوند.',en:'Guests are invited personally.'})}<button class="dab" data-ask="next">${two({fa:'درخواست دعوت',en:'Request an invitation'})}</button></span></div>`;
 E=was;scenes=all('.scene');pasts=all('.past');pasts.forEach((n,i)=>n.addEventListener('focusin',()=>{if(n.matches(':focus-within')&&Math.round(scrollY/(vh*STEP))!==i)goTo(i*vh*STEP,1)}))}
// an evening may have one film (film) and a few short clips (clips); tools/film.py makes the files and prints the line for evenings.js
function reel(f,h){const n=f.name||{fa:`فیلم ${E.name.fa}`,en:`${E.name.en} on film`};return`<figure style="--ar:${f.ratio||1.778}"><div class="reel" data-film="${f.id}"><button type="button"><img src="/site/v/${f.id}.jpg" alt="" loading="lazy"><i></i>${two({fa:`پخش: ${n.fa}`,en:`Play: ${n.en}`}).replace('<span','<span class="sr"')}</button></div><figcaption>${two(n,h)}${f.length?two({fa:f.length.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),en:f.length}):''}</figcaption></figure>`}
function films(){const c=E.clips||[];$('film').hidden=!E.film;$('film').innerHTML=E.film?reel(E.film,'h2'):'';$('clips').hidden=!c.length;const n=$('clips-t');n.dataset.fa=`چند لحظه از ${E.name.fa}`;n.dataset.en=`Moments from ${E.name.en}`;$('clips-l').innerHTML=c.map(f=>reel(f,'b')).join('')}
const offstage=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting||e.target.pause()));
document.addEventListener('click',e=>{const b=e.target.closest('.reel button');if(!b)return;const r=b.parentNode,v=document.createElement('video'),id=r.dataset.film,o=[`/site/v/${id}.mp4`,`/site/v/${id}-m.mp4`];if(small.matches||navigator.connection?.saveData)o.reverse();
 const go=()=>{v.src=o.shift();v.play().catch(()=>{})};v.controls=v.playsInline=true;// phones allow sound only when play is asked for by the tap itself
 v.poster=b.firstChild.src;v.setAttribute('aria-label',b.querySelector('.sr').textContent);v.onplay=()=>all('.reel video').forEach(x=>x===v||x.pause());
 v.onerror=()=>{if(o.length){go();return}offstage.unobserve(v);r.innerHTML=two({fa:'این فیلم باز نشد. لطفاً کمی بعد دوباره امتحان کنید.',en:'This film would not open. Please try again a little later.'},'p');say2()};r.replaceChildren(v);go();offstage.observe(v);v.focus()});
function hang(id){E=EVENINGS.find(x=>x.id===id);rooms_();stage.build(E,{shape,img,two,label,heading,spoken,told,KIND,esc});
 $('eve-p').innerHTML=pic(E.photo);$('eve-n').innerHTML=two(E.name);{const f=k=>E.facts?.find(x=>x[0].en===k)?.[1],where=f('Where');$('eve-d').innerHTML=two(held(E,f('When')||E.date))+(where?two(where):'')}$('eve-a').innerHTML=E.artists?.length?two(roll(E.artists)):'';$('facts-l').innerHTML=(E.facts||[]).map(([a,b])=>`<div>${two(a,'dt')}${two(b,'dd')}</div>`).join('');
 films();const a=E.artists||[];$('names').hidden=!a.length;if(a.length){const n=$('names-t');n.dataset.fa=`هنرمندان ${E.name.fa}`;n.dataset.en=`Artists of ${E.name.en}`;$('names-l').innerHTML=a.map(x=>`<li>${two(x)}${x.work?`<div>${two(x.work)}</div>`:''}</li>`).join('')}
 picker();rooms=all('.room');walls=all('.walls>div');works=all('.work');bigs=all('.big');jambs=all('.jamb');plans=all('.plan button');if(ready)say2();chosen()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a&&!dragged)askFor(a.dataset.ask)});
$('lang').onclick=()=>{const f=pg==='evening'?(pos-wallY-vh)/span:-1,inW=f>0&&f<1,e=!en();root.lang=e?'en':'fa';root.dir=e?'ltr':'rtl';try{localStorage.setItem('hooma-lang',root.lang)}catch{}say2();tongue();named();all('.err').forEach(n=>n.textContent='');$('done').textContent=$('adone').textContent='';split();holders();chosen();size();if(inW)goTo(wallY+vh+f*span,1);if(pg==='evening')head=walkAt(scrollY)};
const tongue=()=>{const l=$('lang');l.textContent=en()?'فا':'EN';l.lang=en()?'fa':'en';l.setAttribute('aria-label',en()?'فارسی':'English')};tongue();holders();
$('skip').onclick=e=>{e.preventDefault();e.stopPropagation();$('main').focus()};
}
