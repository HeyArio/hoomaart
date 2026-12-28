// Sculptures, long works, and the eye. All of it follows the scroll.
{
const $=i=>document.getElementById(i),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
let stands=[],bands=[];
// each work is shown the way its own shape asks for: standing, or read along its length
const GR=[['#1a2f85','#f2f8f4','#f2f8f4','#c3e4da','#06202a'],['#0e6a72','#f2f8f4','#f2f8f4','#c3e4da','#06202a'],['#045241','#f2f8f4','#f2f8f4','#c3e4da','#06202a'],['#c3e4da','#06202a','#1a2f85','#056049','#fff']];
function build(E,{shape,img,two,label,heading,spoken,told,KIND,esc}){const ask=w=>`<button class="paint" data-ask="${w.id}">${two({fa:'از نزدیک ببینید',en:'See it in person'})}</button>`,sub=w=>{const l=label(w);return two({fa:l[0],en:l[1]},'p')};
 const st=E.works.filter(w=>shape(w)==='stand'),lo=E.works.filter(w=>shape(w)==='long');
 $('floor').innerHTML=st.map((w,i)=>{const g=E.wall?[E.wall,...GR[0].slice(1)]:GR[i%GR.length],ws=[{fa:KIND.sculpture[0],en:KIND.sculpture[1]},...(w.words||[w.artist].filter(a=>a&&(a.fa||a.en)))],L=Math.max(...ws.map(x=>(x.fa||x.en).length)),M=Math.max(...ws.map(x=>(x.en||x.fa).length));
  return`<section class="forms${i%2?' flip':''}" data-id="${w.id}" data-ink="${g[1]}" style="--g:${g[0]};--e:${g[0]};--f:${g[1]};--a:${g[2]};--b:${g[3]};--t:${g[4]};--len:${ws.length};--fit:${Math.min(1,10/L).toFixed(3)};--fit-en:${Math.min(1,10/M).toFixed(3)}"><div class="pin">${ws.map(x=>`<p class="fword"><span class="ln">${two(x)}</span></p>`).join('')}
  <img class="stand${w.cut?'':' framed'}" src="${img(w)}" ${told(w.alt||spoken(w))} loading="lazy"><div class="ftxt">${two(heading(w),'h2')}${sub(w)}</div>${w.story&&(w.story.fa||w.story.en)?`<div class="ftxt">${two(w.story,'h2')}${sub(w)}</div>`:''}${ask(w)}</div></section>`}).join('')
 +(lo.length?`<section class="thread" data-ink="#f2f8f4">${lo.map((w,i)=>`<div class="band" data-id="${w.id}"><img src="${img(w)}" width="1500" height="${Math.round(1500/w.ratio)}" ${told(spoken(w))} loading="lazy"></div><div class="who">${two(heading(w),'b')}${sub(w)}</div>${w.story?two(w.story,'h2'):''}`).join('')}</section>`:'');
 stands=[...$('floor').querySelectorAll('.forms')].map(sec=>({sec,bust:sec.querySelector('.stand'),word:[...sec.querySelectorAll('.fword')],txt:[...sec.querySelectorAll('.ftxt')]}));bands=[...$('floor').querySelectorAll('.band')];
}
function paint(E){works=E.works.map(w=>w._t).filter(m=>m&&m.naturalWidth);$('mix').hidden=!works.length;if(eye){eye.mix(works);eye._w=0}}
// the eye: wander, arrive at the spot, be looked at, go through the pupil
let eye=null,works=[],seen=false,blink=0,next=0,gx=0,gy=0,slow=0,done=false;
try{eye=new HoomaEye($('gl3'))}catch(e){eye=null}
const calm=()=>document.documentElement.classList.contains('calm'),noEye=()=>{eye=null;document.documentElement.classList.add('calm','flat-eye')};
if(!eye)noEye();else $('gl3').addEventListener('webglcontextlost',noEye);if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('calm');
new IntersectionObserver(e=>seen=e[0].isIntersecting,{rootMargin:'120% 0px'}).observe($('eye'));
const through=p=>cl((p-.36)/.6);
// the works on the landing page: the light comes up on each one as you reach it, and then its artist's name
function hangs(o){const flat=o.still||calm(),q=through((scrollY-top($('eye')))/o.vh-1);[...$('shown').children].forEach((n,i)=>{const r=n.getBoundingClientRect();if(r.top>o.vh||r.bottom<0)return;const l=flat?1:i?cl(1-r.top/(o.vh*.8)):q;if(n._l!==l){n._l=l;n.style.setProperty('--l',sm(l,.25,1).toFixed(3))}if(!i){const h=n._h??=n.querySelector('.hangs'),s=flat||o.small?0:Math.round((o.vw/2-h.offsetLeft-h.offsetWidth/2)*(1-sm(l,.55,1)));if(h._s!==s){h._s=s;h.style.setProperty('--s',s+'px')}}// seen through the pupil it hangs in the middle, then it moves to its place
 n.classList.toggle('on',l>.9)});
 for(const k of['door','who','forart','next']){const n=$(k),r=n.getBoundingClientRect();if(!r.height||r.top>o.vh||r.bottom<0)continue;const l=flat?1:sm(cl((o.vh*.92-r.top)/(Math.min(o.vh,r.height)*.7)),0,1);if(n._l!==l){n._l=l;n.style.setProperty('--l',l.toFixed(3))}}}
function gaze(o){if(!seen||!o.vw||!o.vh)return;const sec=$('eye'),y=scrollY-top(sec),pin=sec.firstElementChild;
 if(calm()){show($('gaze'),true,true);if(eye&&eye._w!==o.vw+o.vh){eye._w=o.vw+o.vh;eye.draw({e:1,paint:1,into:0,gx:0,gy:0,blink:.15,hole:0})}return}
 // the first screen of this section lies under the living room while the room dissolves
 const p=y/o.vh-1,W=cl((p+.85)/.8),e=sm(p,-.55,0),into=through(p);
 const gone=into>=1;if(gone!==done){done=gone;pin.style.visibility=gone?'hidden':''}pin.style.setProperty('--veil',(1-sm(into,.1,.45)).toFixed(3));if(gone||p<-1.05)return;
 show($('mix'),p>-.45&&p<-.06);show($('gaze'),p>-.02&&p<.4);
 // it looks at the cursor, or at the last place a finger touched; left alone, it glances about
 const c=eye.spot(),free=o.touch?o.time-o.tap>3:!o.moved,to=(v,m)=>1.35*v/(.6+Math.abs(v))*m,dx=(o.lead.x-o.vw*c[0])/(o.vw/2),dy=(o.vh*c[1]-o.lead.y)/(o.vh/2),
  tx=free?Math.sin(o.time*.27)*.16:to(dx,.33),ty=free?Math.sin(o.time*.19)*.04:to(dy,dy>0?.09:.12),on=sm(W,.62,.8)*(1-sm(into,0,.14)),ease=1-Math.pow(free?.975:.90,o.dt/16.7);gx+=(tx*on-gx)*ease;gy+=(ty*on-gy)*ease;if(!isFinite(gx+gy))gx=gy=0;
 if(W>=1&&into===0){if(!next)next=o.time+3;if(o.time>next){blink=o.time;next=o.time+7+Math.random()*6}}else next=0;
 // the lid rests a little low, follows the gaze up and down, and now and then closes
 const b=(o.time-blink)/.8,rest=(.15-gy*.55)*(1-sm(into,0,.4)),shut=b>0&&b<1&&into===0?Math.pow(Math.sin(b*Math.PI),1.5):0;eye.draw({e,paint:W,into,gx,gy,blink:rest+(1-rest)*shut,hole:sm(into,.52,.72)});
 slow=o.dt>30&&o.dt<400?slow+1:Math.max(0,slow-.5);if(slow>40&&eye.q>.55){eye.q*=.8;slow=0}}
const show=(x,on,still)=>{if(on===!!x._on)return;x._on=on;gsap.to(x,on?{autoAlpha:1,y:0,delay:still?0:.24,duration:still?.01:.6,ease:'power3.out',overwrite:true}:{autoAlpha:0,y:-18,duration:still?.01:.22,overwrite:true})};
const top=n=>n.getBoundingClientRect().top+scrollY;
window.stage=o=>{if(o.pg==='home'){hangs(o);return gaze(o)}if(o.pg!=='evening')return;let y,L;for(const{sec,bust,word,txt}of stands){y=scrollY-top(sec);L=sec.offsetHeight-o.vh;
 if(y>-o.vh*1.1&&y<L+o.vh*1.1){const p=cl(y/L),s=word.length>1?cl((p-.13)/.80)*(word.length-1):0,z=o.still?0:sm(p,.12,.8);
  // the word behind the head changes; each name rises as the last one leaves
  word.forEach((w,k)=>{const d=k===word.length-1?Math.min(0,s-k):s-k,a=sm(d,-.62,-.18),b=sm(d,.38,.82);w.style.visibility=a>.01&&b<.99?'visible':'hidden';w.firstChild.firstChild.style.transform=`translateY(${((1-a)*112-b*112).toFixed(1)}%)`});
  const enter=o.still?0:(1-sm(y,-o.vh*.9,0))*14;bust.style.transform=`translate(-50%,${enter.toFixed(2)}%) scale(${(1+z*(o.small?.03:.1)).toFixed(4)})`;
  txt.forEach((x,k)=>show(x,y>-o.vh*.3&&(k===(p>.2&&txt[1]?1:0)),o.still))}}
 bands.forEach((b,k)=>{const r=b.getBoundingClientRect();if(r.top>o.vh||r.bottom<0)return;const i=b.firstChild,q=cl((o.vh-r.top)/(o.vh+r.height)),sp=i.offsetWidth-o.vw,t=(k?1-q:q);i.style.transform=`translateX(${(o.dir*(o.still?.5:t)*sp).toFixed(1)}px)`})};
window.stage.build=build;window.stage.paint=paint;
}
