// The site: six pages in one document, chosen by the part of the address after #. Everything about an evening comes from evenings.js.
{
const $=i=>document.getElementById(i),all=(q,n=document)=>[...n.querySelectorAll(q)],root=document.documentElement,en=()=>root.lang==='en';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEAD=EVENINGS.find(x=>x.id===NOW)||EVENINGS[0];

/* ---------- two languages: every text carries both, and say() shows the right one ---------- */
const now=o=>en()?o.en||o.fa:o.fa||o.en;
const two=(o,tag='span',x='')=>`<${tag}${x} data-fa="${esc(o.fa||o.en)}" data-en="${esc(o.en||o.fa)}">${esc(now(o))}</${tag}>`;
const told=(o,at='alt')=>`${at}="${esc(now(o))}" data-at="${at}" data-at-fa="${esc(o.fa||o.en)}" data-at-en="${esc(o.en||o.fa)}"`;
const put=(id,fa,e)=>{const n=$(id);n.dataset.fa=fa;n.dataset.en=e;n.textContent=en()?e:fa};
const say=()=>{all('[data-en]').forEach(n=>{n.dataset.fa??=n.textContent;n.textContent=en()?n.dataset.en:n.dataset.fa});all('[data-at]').forEach(n=>n.setAttribute(n.dataset.at,en()?n.dataset.atEn:n.dataset.atFa));
 const l=$('lang');l.textContent=en()?'فا':'EN';l.lang=en()?'fa':'en';l.setAttribute('aria-label',en()?'فارسی':'English')};
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
// a name never breaks across two lines
const whole=s=>s.replace(/ /g,'\u00a0'),roll=a=>({fa:a.map(x=>whole(x.fa||x.en)).join('، '),en:a.map(x=>whole(x.en||x.fa)).join(', ')});

/* ---------- a work and its label ---------- */
const KIND={painting:['نقاشی','Painting'],photography:['عکاسی','Photography'],print:['چاپ دستی','Print'],sculpture:['مجسمه','Sculpture'],calligraphy:['خوشنویسی','Calligraphy']};
const shape=w=>w.category==='sculpture'?'stand':w.ratio>2.6?'long':'wall';
const order=E=>['wall','stand','long'].flatMap(k=>E.works.filter(w=>shape(w)===k));
const home=w=>EVENINGS.find(E=>E.works.includes(w)),byId=(E,id)=>E.works.find(w=>w.id===id);
const known=w=>!!(w.artist&&(w.artist.fa||w.artist.en));
// who made it comes first. A title is shown only when it is the artist's own (titled); until then the work goes by its number in the evening
const nth=w=>{const n=order(home(w)).indexOf(w)+1;return{fa:'اثر '+fa(n),en:'Work '+n}};
const heading=w=>known(w)?w.artist:w.titled?w.title:nth(w);
// the work as it is named inside a sentence
const spoken=w=>{const t=w.titled?w.title:nth(w);if(!known(w))return t;const a=w.artist;return w.titled?{fa:`${t.fa||t.en}، اثر ${a.fa}`,en:`${t.en||t.fa} by ${a.en}`}:{fa:`اثر ${a.fa}`,en:`The work by ${a.en}`}};
const lines=w=>[known(w)?(w.titled?w.title:w.from?null:{fa:'عنوان در دست تأیید',en:'Title being confirmed'}):w.titled?{fa:'نام هنرمند در دست تأیید',en:'Artist being confirmed'}:{fa:'نام هنرمند و عنوان در دست تأیید',en:'Artist and title being confirmed'},
 w.medium||(KIND[w.category]&&{fa:KIND[w.category][0],en:KIND[w.category][1]}),w.year&&{fa:fa(w.year),en:String(w.year)},w.w&&w.h&&{fa:`${fa(w.w)} × ${fa(w.h)} سانتی‌متر`,en:`${w.w} × ${w.h} cm`},w.from].filter(Boolean);
const label=(w,tag='h3',x='')=>two(heading(w),tag,x)+lines(w).map(l=>two(l,'p')).join('');
// every picture has light copies made by tools/pictures.py: i/m for phones, i/l for computers, i/t as a thumbnail; without them the original is used
const lite=(f,k)=>/\/i\/[^\/]+$/.test(f)?f.replace(/([^\/]+)\.\w+$/,`${k}/$1.webp`):f,raw=w=>w.img||`/site/i/${w.id}.jpg`;
const pic=(f,at,x='loading="lazy"',tall=f)=>`<picture><source media="(max-width:859px)" srcset="${lite(tall,'m')}"><img src="${lite(f,'l')}" data-raw="${f}" ${at} ${x}></picture>`;
addEventListener('error',e=>{const n=e.target;if(n.tagName==='IMG'&&n.dataset.raw){n.parentNode.querySelector('source')?.remove();n.src=n.dataset.raw;delete n.dataset.raw}},true);
const face=(w,x)=>pic(raw(w),told(w.alt||spoken(w)),x);
const link=w=>`#evening-${home(w).id}/${w.id}`;
const hung=(w,k='')=>`<figure class="work ${k}" style="--ar:${w.ratio}"><a href="${link(w)}" class="art">${face(w)}</a><figcaption class="tag">${label(w)}</figcaption></figure>`;
// the living room: a work is put on its wall, to an approximate size
const inRoom=w=>`<span class="placed${w.cut?' cut':''}" style="--ar:${w.ratio}">${face(w,'')}</span>`;

/* ---------- filling the pages ---------- */
const onWall=LEAD.works.filter(w=>shape(w)==='wall');
{const w=byId(LEAD,LEAD.show?.home)||onWall[0];if(w){$('room').insertAdjacentHTML('beforeend',inRoom(w));$('room-c').innerHTML=`<a href="${link(w)}">${two(heading(w))}</a>`}
 $('late-n').outerHTML=two(LEAD.name,'h2',' id="late-n"');$('late-d').innerHTML=two(LEAD.date);$('late-l').href='#evening-'+LEAD.id;
 const row=(LEAD.show?.row||[]).map(id=>byId(LEAD,id)).filter(Boolean);$('late-w').innerHTML=(row.length?row:onWall.slice(0,3)).map(w=>hung(w)).join('');
 const a=LEAD.artists||[];$('peers').hidden=!a.length;if(a.length){$('late-a').innerHTML=two(roll(a));put('peers-t',`آثار این هنرمندان در ${LEAD.name.fa} دیده شد`,`Works by these artists were shown at ${LEAD.name.en}`);$('peers-l').innerHTML=two(roll(a))}
 for(const i of['peers-a','host-a']){put(i,`${LEAD.name.fa} را ببینید`,`See ${LEAD.name.en}`);$(i).href='#evening-'+LEAD.id}
 const s=LEAD.sponsor;put('sponsor',s?`نام شما کنار همان شب می‌آید، مثل ${s.fa} کنار ${LEAD.name.fa}.`:'نام شما کنار همان شب می‌آید.',s?`Your name stands beside that evening, as ${s.en}’s did beside ${LEAD.name.en}.`:'Your name stands beside that evening.')}
const kinds=(E,k)=>[...new Set(E.works.map(w=>KIND[w.category]?.[k]).filter(Boolean))].map((s,i)=>k&&i?s.toLowerCase():s).join(k?', ':'، ');
$('shelf').innerHTML=EVENINGS.map(E=>{const n=E.artists?.length;return`<a class="past" href="#evening-${E.id}">${pic(E.photo.wide,told(E.photo.alt||E.name),'')}<span class="split"><span class="big">${two(E.name)}</span><span>${two(E.date)}${two({fa:kinds(E,0)+(n?`، ${fa(n)} هنرمند`:''),en:kinds(E,1)+(n?`, ${n} artists`:'')})}<span class="link">${two({fa:'دیدن این شب',en:'See this evening'})}</span></span></span></a>`}).join('')
 +`<div class="past coming split"><span class="big">${two(NEXT.name)}</span><span>${two({fa:'مهمانان شخصاً دعوت می‌شوند.',en:'Guests are invited personally.'})}<a class="link" href="#invitation">${two({fa:'درخواست دعوت',en:'Request an invitation'})}</a></span></div>`;

let E=null;
function hang(e){if(E===e)return;E=e;
 $('eve-p').innerHTML=pic(e.photo.wide,told(e.photo.alt||e.name),'fetchpriority="high"',e.photo.tall||e.photo.wide).replace(/^<picture>|<\/picture>$/g,'');$('eve-n').innerHTML=two(e.name);$('eve-d').innerHTML=two(e.date);const a=e.artists||[];$('eve-a').innerHTML=a.length?two(roll(a)):'';
 // one work alone, then two together, and so on
 const wall=e.works.filter(w=>shape(w)==='wall');let h='';for(let i=0,k=0;i<wall.length;k++){const n=k%2&&i+1<wall.length?2:1;h+=n>1?`<div class="pair">${hung(wall[i])}${hung(wall[i+1])}</div>`:hung(wall[i],'solo'+(k%4?' far':''));i+=n}
 $('wall').innerHTML=h||two({fa:'آثار این شب به‌زودی این‌جا دیده می‌شوند.',en:'The works of this evening will be here soon.'},'p',' class="band"');
 const story=w=>w.story?two(w.story,'p',' class="lead"'):'';
 $('floor').innerHTML=e.works.filter(w=>shape(w)==='stand').map(w=>`<section class="stand night"><a href="${link(w)}" class="art${w.cut?' cut':''}">${face(w)}</a><div class="tag">${label(w)}${story(w)}${w.words?`<p class="words">${w.words.map(x=>two(x)).join('')}</p>`:''}</div></section>`).join('')
  +e.works.filter(w=>shape(w)==='long').map(w=>`<figure class="work long" style="--ar:${w.ratio}"><a href="${link(w)}" class="art">${face(w)}</a><figcaption class="tag">${label(w)}${story(w)}</figcaption></figure>`).join('');
 $('names').hidden=!a.length;put('names-t',`هنرمندان ${e.name.fa}`,`Artists of ${e.name.en}`);$('names-l').innerHTML=a.map(x=>`<li>${two(x,'b')}${x.work?two(x.work):''}</li>`).join('');
 $('facts-l').innerHTML=(e.facts||[]).map(([k,v])=>`<div>${two(k,'dt')}${two(v,'dd')}</div>`).join('')}

/* ---------- one work, on its own ---------- */
const D=$('near');let W=null,room=false;
function show(w){const first=!D.open;W=w;room=false;const l=order(home(w)),i=l.indexOf(w);fill();
 $('n-i').textContent=en()?`${i+1} of ${l.length}`:`${fa(i+1)} از ${fa(l.length)}`;if(first){D.showModal();$('n-t').focus({preventScroll:true})}}
function fill(){const w=W;$('n-s').className='stage'+(room?' home night':w.cut?' cut':'');
 $('n-s').innerHTML=room?`<div class="scene">${pic('/site/i/day.jpg','alt=""','')}${inRoom(w)}</div>`:`<span class="art${w.cut?' cut':''}" style="--ar:${w.ratio}">${face(w,'')}</span>`;
 $('n-c').innerHTML=label(w,'h2',' id="n-t" tabindex="-1"')+(w.story?two(w.story,'p'):'')+`<p class="go"><a class="link" href="#visit-${w.id}">${two({fa:'درخواست بازدید خصوصی',en:'Request a private viewing'})}</a>${shape(w)==='wall'?`<button class="link" id="n-home" aria-pressed="${room}">${two(room?{fa:'بازگشت به اثر',en:'Back to the work'}:{fa:'در یک خانه ببینید',en:'See it in a home'})}</button>`:''}</p>`;
 const b=$('n-home');if(b)b.onclick=()=>{room=!room;fill();$('n-home').focus()}}
const step=d=>{const l=order(home(W));location.replace(link(l[(l.indexOf(W)+d+l.length)%l.length]))};
$('n-prev').onclick=()=>step(-1);$('n-next').onclick=()=>step(1);
const shut=()=>{const h='#evening-'+home(W).id;inside?history.back():location.replace(h)};
$('n-back').onclick=shut;D.addEventListener('cancel',e=>{e.preventDefault();shut()});
D.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(en()?-1:1);if(e.key==='ArrowRight')step(en()?1:-1)});

/* ---------- the visit page: a private viewing of a work, or an invitation ---------- */
let invite=false,pickOf=null;
const chosen=()=>{const q=document.querySelector('.pick :checked');return q&&q.value?byId(pickOf,q.value):null};
function ask(id,inv){invite=inv;pickOf=EVENINGS.find(e=>byId(e,id))||LEAD;$('done').textContent='';$('which').hidden=inv;
 $('ask-t').innerHTML=two(inv?{fa:'درخواست دعوت',en:'Request an invitation'}:{fa:'بازدید خصوصی',en:'A private viewing'});
 $('ask-l').innerHTML=two(inv?{fa:'مهمانان شب بعدی شخصاً دعوت می‌شوند. نام شما نزد ما می‌ماند.',en:'Guests of the next evening are invited personally. Your name stays with us.'}:{fa:'زمان بازدید را با شما هماهنگ می‌کنیم. قیمت را در گفت‌وگو می‌گوییم و پرداخت آنلاین لازم نیست.',en:'We will find a time that suits you. Prices are shared in conversation, and nothing is paid online.'});
 $('ask-b').innerHTML=two(inv?{fa:'درخواست دعوت',en:'Request an invitation'}:{fa:'درخواست بازدید خصوصی',en:'Request a private viewing'});
 $('pick').innerHTML=`<label class="any"><input type="radio" name="w" value=""${byId(pickOf,id)?'':' checked'}>${two({fa:'هنوز انتخاب نکرده‌ام',en:'I have not chosen yet'})}</label>`+order(pickOf).map(w=>`<label><input type="radio" name="w" value="${w.id}" ${told(spoken(w),'aria-label')}${w.id===id?' checked':''}><img src="${lite(raw(w),'t')}" alt="" loading="lazy"></label>`).join('');look()}
function look(){const w=invite?null:chosen();$('hung').innerHTML=w?`<span class="art${w.cut?' cut':''}" style="--ar:${w.ratio}">${face(w,'')}</span><div class="tag">${label(w,'h2')}</div>`:`<div class="fill">${pic(invite?NEXT.photo.wide:pickOf.photo.wide,'alt=""','',invite?undefined:pickOf.photo.tall)}</div>`;$('hung').classList.toggle('photo',!w)}
$('pick').onchange=look;

/* ---------- the forms: both go to the site's inbox (/api/submit), where the admin page lists them ---------- */
const digits=s=>s.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
// what is missing is explained under its own field, before anyone is thanked
const wrong=(i,f,e)=>{const p=i.closest('.f');let n=p.querySelector('.err');if(!n){n=document.createElement('span');n.className='err';n.id=i.id+'-err';p.append(n);i.setAttribute('aria-describedby',n.id)}n.textContent=en()?e:f;i.setAttribute('aria-invalid','true')};
const right=i=>{i.removeAttribute('aria-invalid');const n=i.closest('.f').querySelector('.err');if(n)n.textContent=''};
all('.f input').forEach(i=>i.addEventListener('input',()=>right(i)));
function good(name,tel){let bad=null;if(digits(tel.value).replace(/\D/g,'').length<8){wrong(tel,'لطفاً شمارهٔ تماس را کامل بنویسید.','Please write the full phone number.');bad=tel}if(!name.value.trim()){wrong(name,'لطفاً نامتان را بنویسید.','Please write your name.');bad=name}bad?.focus();return!bad}
async function post(form,out,data,after){if(form._busy)return;form._busy=true;const b=form.querySelector('.btn'),tell=(f,e)=>$(out).textContent=en()?e:f;b.disabled=true;tell('در حال ارسال…','Sending…');
 try{const d=await data(),r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,website:form.website.value,lang:en()?'en':'fa'})});
  if(r.ok){after();tell('ممنون از شما. به‌زودی با شما تماس می‌گیریم.','Thank you. We will call you soon.')}
  else if(r.status===400)tell('لطفاً نام و شمارهٔ تماس را کامل بنویسید.','Please add your name and phone number.');
  else if(r.status===429)tell('درخواست‌های زیادی از این‌جا رسیده است. لطفاً کمی بعد دوباره امتحان کنید یا در واتس‌اپ پیام بدهید.','There have been many requests from here. Please try again a little later, or message us on WhatsApp.');
  else throw 0}catch{tell('ارسال نشد. لطفاً دوباره امتحان کنید یا در واتس‌اپ پیام بدهید.','It could not be sent. Please try again, or message us on WhatsApp.')}
 form._busy=false;b.disabled=false}
$('form').onsubmit=e=>{e.preventDefault();if(!good($('v-name'),$('v-tel')))return;const w=chosen(),what=invite?'درخواست دعوت: '+NEXT.name.fa:'درخواست بازدید: '+(w?`${spoken(w).fa} (${w.id})`:pickOf.name.fa);
 post(e.target,'done',()=>({role:'viewing',name:$('v-name').value,phone:digits($('v-tel').value),message:what}),()=>{$('v-name').value=$('v-tel').value=''})};

// an artist's own photo goes up on the wall; it stays on their device until they send it
let mine=null;const oops=(f,e)=>$('a-err').textContent=en()?e:f;
const tag=()=>put('a-tag',$('a-name').value.trim()||'نام شما',$('a-name').value.trim()||'Your name');tag();$('a-name').addEventListener('input',tag);
$('a-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader,m=new Image,bad=()=>oops('این عکس باز نشد. لطفاً عکس دیگری را امتحان کنید.','That photo would not open. Please try another.');r.onerror=m.onerror=bad;r.onload=()=>m.src=r.result;
 m.onload=()=>{mine?.remove();mine=m;m.alt='';$('mine').classList.add('has');$('mine').style.setProperty('--ar',m.naturalWidth/m.naturalHeight);$('mine').append(m);put('a-ask','تعویض عکس','Change the photo');oops('','');$('adone').textContent=''};r.readAsDataURL(f)};
const take=()=>{mine?.remove();mine=null;$('mine').classList.remove('has');$('mine').style.removeProperty('--ar');put('a-ask','عکس اثرتان را انتخاب کنید','Choose a photo of your work')};
// a phone photo is far larger than anyone needs to judge a work, so a smaller copy is sent
const copy=(m,max=1800)=>{const k=Math.min(1,max/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(m.naturalWidth*k));c.height=Math.max(1,Math.round(m.naturalHeight*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)};
$('aform').onsubmit=e=>{e.preventDefault();if(!good($('a-name'),$('a-tel')))return;if(!mine){oops('لطفاً عکس اثرتان را هم انتخاب کنید.','Please choose a photo of your work too.');$('a-file').focus({preventScroll:true});$('mine').scrollIntoView({behavior:still?'auto':'smooth',block:'center'});return}
 post(e.target,'adone',()=>({role:'artist',name:$('a-name').value,phone:digits($('a-tel').value),link:$('a-link').value,message:'ارسال اثر از صفحهٔ هنرمندان',image:copy(mine)}),()=>{e.target.reset();$('a-file').value='';take();tag()})};
$('to-send').onclick=()=>{$('send').scrollIntoView({behavior:still?'auto':'smooth'});$('a-name').focus({preventScroll:true})};

/* ---------- moving between the pages ---------- */
const NAMES={home:['هوما آرت','Hooma Art'],evenings:['شب‌ها','Evenings'],artists:['برای هنرمندان','For artists'],hosts:['میزبانی و حمایت','Host or sponsor'],visit:['بازدید خصوصی','A private viewing'],invitation:['درخواست دعوت','Request an invitation']};
let pg='',at='',inside=false,byLink=false;const was={};
if('scrollRestoration'in history)history.scrollRestoration='manual';
function read(){const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('/');if(a.startsWith('evening-')){const e=EVENINGS.find(x=>'evening-'+x.id===a);if(e)return{p:'evening',key:a,e,w:b&&byId(e,b)}}
 if(a==='invitation')return{p:'visit',key:a,inv:true};if(a.startsWith('visit-'))return{p:'visit',key:'visit',id:a.slice(6)};return{p:NAMES[a]&&a!=='invitation'?a:'home',key:NAMES[a]?a:'home'}}
const named=r=>{const t=r.w?spoken(r.w):r.e?r.e.name:{fa:NAMES[r.key][0],en:NAMES[r.key][1]};document.title=r.key==='home'?'هوما آرت | Hooma Art':now(t)+(en()?' | Hooma Art':' | هوما آرت')};
let R;
function go(){R=read();const r=R,fresh=r.key!==at,link=byLink;byLink=false;if(at&&fresh)was[at]=last;
 if(r.e)hang(r.e);if(r.p==='visit'&&(fresh||r.id))ask(r.id,!!r.inv);
 if(fresh){inside=false;const first=!at;at=r.key;pg=r.p;root.dataset.pg=pg;all('.page').forEach(n=>n.hidden=n.dataset.p!==pg);all('nav a,.menu a').forEach(a=>{const h=a.getAttribute('href').slice(1);h===r.p||h==='evenings'&&r.p==='evening'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});menu(false);
  if(D.open)D.close();scrollTo(0,link||first?0:was[at]||0);if(!first&&link)$('main').focus({preventScroll:true})}
 if(r.w){if(!D.open)inside=!fresh;show(r.w)}else if(D.open){const back=W;D.close();all(`a[href="${linkOf(back)}"]`).find(n=>n.offsetParent)?.focus({preventScroll:true})}
 named(r);bar()}
const linkOf=w=>`#evening-${home(w).id}/${w.id}`;
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(a.id==='skip'){e.preventDefault();$('main').focus();return}byLink=true;if(a.getAttribute('href')===(location.hash||'#home')){byLink=false;menu(false);scrollTo({top:0,behavior:still?'auto':'smooth'})}});

/* ---------- the menu bar steps aside on the way down and returns on the way up ---------- */
let last=0;
function bar(){const y=scrollY,t=$('top');if(D.open)return;const dark=document.querySelector('.page:not([hidden])>.night:first-child');t.classList.toggle('solid',y>(dark?dark.offsetHeight-90:40));t.classList.toggle('light',!!dark&&y<=dark.offsetHeight-90);if(Math.abs(y-last)>4){t.classList.toggle('away',y>last&&y>160&&!t.contains(document.activeElement));last=y}}
addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);
function menu(on){$('menu').hidden=!on;$('burger').setAttribute('aria-expanded',on);put('burger',on?'بستن':'فهرست',on?'Close':'Menu');root.classList.toggle('open-menu',on);$('main').inert=on}
$('burger').onclick=()=>menu($('menu').hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('menu').hidden){menu(false);$('burger').focus()}});
matchMedia('(min-width:860px)').addEventListener('change',()=>menu(false));
$('lang').onclick=()=>{const e=!en();root.lang=e?'en':'fa';root.dir=e?'ltr':'rtl';try{localStorage.setItem('hooma-lang',root.lang)}catch{}say();all('.err,.done').forEach(n=>n.textContent='');all('[aria-invalid]').forEach(right);named(R)};

say();go();
// night falls in the living room a moment after it is seen
const dusk=()=>setTimeout(()=>root.classList.add('dusk'),still?0:900),first=$('room').querySelector('img');first.complete?dusk():(first.onload=first.onerror=dusk);
}
