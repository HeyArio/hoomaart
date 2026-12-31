// The site's one script. Which page is open is written in the address after #, so every page and every work has a link of its own:
// #evenings, #evening-first, #evening-first/shore, #evening-first/shore/room (the work in a room), #rooms (the first work in a room), #artists, #hosts, #visit, #invitation. Without one, or with one it does not know,
// it opens the first page. Everything about an evening comes from evenings.js. An artist who has a page here has the same kind of addresses, #artist-name and #artist-name/work, and #people shows them all: people.js, written by artists.js on the server.
'use strict';   // must stay: without it iPhones from iOS 15.4 up to 17 stop at the first function inside the bracket below
{
const $ = i => document.getElementById(i), all = (q, n = document) => [...n.querySelectorAll(q)], root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:859px)'), land = matchMedia('(min-aspect-ratio:1/1)');
const LEAD = EVENINGS.find(x => x.id === NOW) || EVENINGS[0];
// an artist's page is made like an evening's: a few words, a wall, and works on it. Their wall is petrol, the artists' colour
const PEOPLE = (window.PEOPLE || []).map(p => ({ ...p, person: true, wall: '#0b4250', glow: '64,160,178', works: p.works.map(w => ({ ...w, artist: p.name, titled: true, room: w.solid ? false : undefined })) }));
let E = LEAD;                       // the evening, or the artist, whose page is open

/* ---------- words ---------- */
const en = () => root.lang === 'en', T = o => (en() ? o?.en || o?.fa : o?.fa || o?.en) || '', both = (fa, e) => ({ fa, en: e });
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), X = o => esc(T(o)).replace(/(\d{1,2}|[۰-۹]{1,2}) (\p{L}+) (\d{4}|[۰-۹]{4})/gu, '$1\u00a0$2\u00a0$3');   // a date stays on one line
const digits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]), num = n => en() ? String(n) : digits(n);
const list = a => a.filter(Boolean).join(en() ? ', ' : '، ');
const KIND = { painting: both('نقاشی', 'Painting'), photography: both('عکاسی', 'Photography'), print: both('چاپ دستی', 'Printmaking'), sculpture: both('مجسمه', 'Sculpture'), calligraphy: both('خوشنویسی', 'Calligraphy') };
const NEXT_ONE = both('دعوت به شب بعدی', 'Invitation to the next evening');

/* ---------- a work and its label. The artist comes first; what is not known is not guessed ---------- */
const shape = w => w.category === 'sculpture' ? 'stand' : w.ratio > 2.6 ? 'long' : 'wall';
const known = w => !!(w.artist && (w.artist.fa || w.artist.en));
const nth = w => { const n = E.works.indexOf(w) + 1; return both('اثر ' + digits(n), 'Work ' + n) };   // its place on the evening's wall
const title = w => w.titled ? both(w.title.fa || w.title.en, w.title.en || w.title.fa) : nth(w);
const by = w => both(w.artist.fa || w.artist.en, w.artist.en || w.artist.fa), heading = w => known(w) ? by(w) : title(w);
// the work as it is named inside a sentence
const spoken = w => { const t = title(w); if (!known(w)) return t; const a = by(w); return w.titled ? both(`${t.fa}، اثر ${a.fa}`, `${t.en} by ${a.en}`) : both(`اثر ${a.fa}`, `a work by ${a.en}`) };
const kind = w => T(w.medium) || T(KIND[w.category]), shownAt = () => en() ? `from ${whole(E.name.en)}` : `از آثار ${whole(E.name.fa)}`;
// a message about one work, ready to send
const WA = $('menu').querySelector('[href*="wa.me"]').href, chat = w => WA + '?text=' + encodeURIComponent(en() ? `Hello, I would like to ask about ${spoken(w).en}${E.person ? '' : ` (${E.name.en})`}.` : `سلام، می‌خواستم دربارهٔ ${spoken(w).fa}${E.person ? '' : ` (${E.name.fa})`} بپرسم.`);
const measure = w => w.w && w.h && (en() ? `${w.w} × ${w.h} cm` : `${digits(w.w)} × ${digits(w.h)} سانتی‌متر`);
const whole = s => s.replace(/ /g, '\u00a0');   // a name is never broken in two
const capital = s => s && s[0].toUpperCase() + s.slice(1);
// the lines under the name. away: the work is shown outside its own evening's page, so the evening is named too
const lines = (w, away) => [
  known(w) ? list([w.titled && T(title(w)), w.year && num(w.year)]) : w.titled && T(both('نام هنرمند خواهد آمد', 'artist’s name to follow')),
  list([kind(w), measure(w), T(w.edition), T(w.frame), !known(w) && w.year && num(w.year), known(w) ? T(w.from) : away && shownAt()]),
  T(w.story)].filter(Boolean).map(capital);
const label = (w, away, tag = 'h2') => `<${tag}${known(w) ? ' class="n"' : ''}>${X(heading(w))}</${tag}>${lines(w, away).map(l => `<p>${esc(l)}</p>`).join('')}`;
// what the picture shows, for people who cannot see it
const told = w => X(w.alt || spoken(w));

/* ---------- pictures. i/m holds light copies for phones, i/l for computers, i/t thumbnails (tools/pictures.py); without them the original is used ---------- */
const lite = (f, k) => /^\/uploads\/[a-f0-9]{24}\.jpg$/.test(f) ? k === 'l' ? f : f.replace('.', `-${k}.`) : f && /\/i\/[^/]+\.(jpe?g|png|webp)$/.test(f) ? f.replace(/([^/]+)\.\w+$/, `${k}/$1.webp`) : f;
const raw = w => w.img || `/site/i/${w.id}.jpg`, tiny = w => w.thumb || lite(raw(w), 't');
const pic = (f, alt = '', x = '') => `<picture><source media="(max-width:859px)" srcset="${lite(f, 'm')}"><img src="${lite(f, 'l')}" data-full="${f}" alt="${alt}" ${x}></picture>`;
const frame = (w, x = '') => pic(raw(w), told(w), `${w.cut ? 'class="cut"' : 'class="shadow"'} style="--ar:${w.ratio};aspect-ratio:${w.ratio}${w.px ? `;--px:${w.px}px` : ''}${w.cut ? '' : `;background-image:url(${tiny(w)})`}" ${x}`);
// a picture that does not arrive is asked for again, twice; then the original is tried, and names that were drawn are written out
const retry = (i, n) => { if (i.naturalWidth || !i.isConnected) return; const q = u => u.split('?')[0] + '?' + n; if (i.parentNode?.tagName === 'PICTURE') i.parentNode.querySelectorAll('source').forEach(s => { s.srcset = q(s.srcset) }); i.src = q(i.getAttribute('src')) };   // Safari 26 asks again only for a new address
const missing = i => {
  if (i.tagName !== 'IMG' || !i.getAttribute('src')) return; const d = i.dataset, n = d.again = (+d.again || 0) + 1, f = d.full;
  if (n < 3) setTimeout(retry, n * 1200, i, n);
  else if (f) { delete d.full; i.parentNode.querySelectorAll('source').forEach(s => s.remove()); i.src = f }
  else if (i.className === 'k') { i.previousElementSibling.className = 'plain'; i.remove() }
  else { i.classList.add('lost'); setTimeout(retry, n * 1200, i, n) }   // now its description may be read in its place; it is asked for now and then until the line is back
};
document.addEventListener('error', e => missing(e.target), true); for (const i of document.images) if (i.complete && !i.naturalWidth) missing(i);   // and those that failed before this script was here

/* ---------- the parts of the pages that come from evenings.js ---------- */
const key = e => (e.person ? 'artist-' : 'evening-') + e.id, to = (w, e = E, room) => `#${key(e)}${w ? '/' + w.id : ''}${room ? '/room' : ''}`;
const hangs = w => shape(w) === 'wall' && w.room !== false;   // these can be seen in a room
// once its day has ended in Tehran, an evening says of itself that it has been held
const held = (e, o) => Date.now() > Date.parse(e.iso + 'T23:59:59+03:30') ? both(`${o.fa} برگزار شد`, `Held on ${o.en}`) : o;
const last = s => s.split(' ').pop(), roster = e => { const a = [...(e.artists || [])]; return en() ? a.sort((x, y) => last(x.en).localeCompare(last(y.en))) : a };
// the colour of an evening's walls, of the light on them, and the bare wall itself
const dusk = h => `rgb(${[5, 9, 26].map((n, i) => Math.round(parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16) * .4 + n * .6))})`;   // the wall where a light ends: six parts of the night's colour in ten
const paint = (e, bare) => `--wall:${e.wall || '#17256f'};--dusk:${dusk(e.wall || '#17256f')};--glow:${e.glow || '150,160,190'}${bare && e.plaster ? `;background:url(${e.plaster}) 50% 0/100% 100% no-repeat border-box,linear-gradient(#0000 35%,var(--night)) padding-box,${e.wall || '#17256f'} padding-box` : ''}`;
const paintOn = (n, e) => paint(e).split(';').forEach(x => n.style.setProperty(...x.split(':')));
// one artist, written in two places: an evening's list, and a page of their own
const bare = o => [(o.fa || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s\u200c]/g, ''), (o.en || '').toLowerCase().replace(/[^a-z]/g, '')], same = (a, b) => bare(a).some((x, i) => x && x === bare(b)[i]);
const page = x => PEOPLE.find(p => same(p.name, x)), took = p => EVENINGS.filter(e => (e.artists || []).some(x => same(x, p.name)));
const sign = e => e.letters?.sign ? `<img class="sign" src="${e.letters.sign}" alt="" width="350" height="122" loading="lazy">` : '';

function names() {
  const a = roster(E), drawn = !en() && E.letters?.names; if (!a.length) return '';
  const li = a.map(x => `<li>${X(x)}</li>`).join(''), h = `<h2 class="sr">${en() ? `Artists of ${E.name.en}` : `هنرمندان ${E.name.fa}`}</h2>`;
  return `<section class="names dim" style="${paint(E, true)}"><div>${h}<ul class="${drawn ? 'sr' : 'plain'}">${li}</ul>${drawn ? `<img class="k" src="${drawn}" alt="" width="350" height="549">` : ''}</div>`
    + `<div class="about">${(E.lines || [E.date]).map(l => `<p><span>${X(l).replace(/([،؛,.]) /g, '$1</span> <span>')}</span></p>`).join('')}${PEOPLE.length ? `<a class="thin" href="#people">${en() ? 'Artists and their works' : 'هنرمندان و آثارشان'}</a>` : ''}</div><div class="foot-of">${sign(E) || `<p class="big">${X(E.name)}</p>`}</div></section>`;
}
// a work on the long wall
const spot = (w, away) => away ? '' : ` id="at-${w.id}"`;   // only on its evening's page: closing a work leads back to it
const hang = (w, away) => `<a class="hang ${shape(w)}"${spot(w, away)} href="${to(w)}">${frame(w, 'loading="lazy"')}<div class="label">${label(w, away)}</div></a>`;
// a work that has a screen of its own, under its own light
function alone(w, away, more = '') {
  const s = E.scenes?.[w.id], wall = `style="${paint(E)}"`; if (!s) return `<section class="wall" ${wall}>${hang(w, away)}${more && `<div class="label facts">${more}</div>`}</section>`;
  const text = `<div class="face label">${label(w, away)}${more}</div>`, a = `<a${spot(w, away)} href="${to(w)}">`;
  return shape(w) === 'stand'
    ? `<section class="on dim"><div class="mv">${a}<picture><source media="(min-width:600px),(min-width:500px) and (max-height:500px)" srcset="${s.wide}"><img class="bg" src="${s.tall}" alt="${told(w)}" loading="lazy"></picture></a>${text}</div></section>`
    : `<section class="on onwall wallside dim" ${wall}><div class="mv">${a}<img class="bg" src="${s.tall}" alt="${told(w)}" loading="lazy"><img class="framed shadow" src="${s.framed}" alt="${told(w)}" loading="lazy" style="aspect-ratio:${s.ratio || w.ratio}"></a>${text}</div></section>`;
}

// the first page: the way in, the names, a few works alone, one in a room, and the people behind it
let lived = null;
function home() {
  E = LEAD; laid = land.matches; const p = E.photo, v = p && (p[land.matches ? 'wide' : 'tall'] || p.tall || p.wide), w = p && E.works.find(x => x.id === p.work);
  if (p) $('lit').alt = T(p.alt); if (p) all('#pic picture').forEach((n, i) => { const k = i ? 'lit' : 'dark', a = p.tall || p.wide, b = p.wide || p.tall; const m = n.lastElementChild; if (m.getAttribute('src').split('?')[0] !== (a[k] || a.lit)) { n.firstElementChild.srcset = b[k] || b.lit; m.src = a[k] || a.lit } });
  $('credit').textContent = w && known(w) ? `${en() ? 'Painting' : 'نقاشی'}: ${T(by(w))}` : '';
  const other = both('پشت این شیشه، <br>آثار دیگری هم بود.', 'Behind this glass, <br>there were other works.');
  $('glass').innerHTML = !w ? `<h2 class="mid">${T(other)}</h2>` : known(w) ? `<div class="label">${label(w, true)}</div><p class="more">${T(other).replace('<br>', '')}</p>`
    : `<h2 class="mid">${T(other)}</h2><a class="thin" href="${to(w)}">${esc(T(nth(w)))}${en() ? ', ' : '، '}${esc(shownAt())}</a>`;
  const show = (E.show?.home || []).map(id => E.works.find(x => x.id === id)).filter(Boolean), every = `<a class="thin" href="${to()}">${en() ? `More works from ${E.name.en}` : `آثار دیگر ${E.name.fa}`}</a>`;
  $('latest').innerHTML = names() + show.map((x, i) => alone(x, true, i === show.length - 1 ? every : '')).join('');
  // a room on the first page: its names change it at once, and a touch on the work opens it as large as the window
  lived = E.works.find(x => x.id === E.show?.room && hangs(x)) || E.works.find(hangs); $('live').hidden = !lived; if (lived) { const L = $('live'), k = L.dataset.home; L.innerHTML = `<a class="room" href="${to(lived, E, true)}" aria-label="${en() ? 'See the works in a home' : 'آثار را در یک خانه ببینید'}"></a><div class="label"><h2 class="mid">${en() ? 'See the works in a&nbsp;home.' : 'آثار را در یک&nbsp;خانه ببینید.'}</h2>${choice()}<a class="thin" href="#rooms">${en() ? 'More works in this home' : 'آثار دیگر در همین خانه'}</a></div>`; enter(L, lived, k || liked || 'night') }
  const o = window.WHO || {}, us = (o.people || []).filter(x => x.name?.fa && x.name.en); $('who').hidden = !us.length;
  $('who').innerHTML = `<svg class="crown" viewBox="0 0 261 116" aria-hidden="true"><use href="#crown"/></svg><h2 class="sr">${en() ? 'The founders of Hooma Art' : 'بنیان‌گذاران هوما آرت'}</h2>${T(o.line) ? `<p>${X(o.line)}</p>` : ''}<ul>${us.map(x => `<li><b class="big">${X(x.name)}</b>${T(x.role) ? `<span>${X(x.role)}</span>` : ''}</li>`).join('')}</ul>`;
  placeNear(v, w);
}

// the room itself, in photographs, never cut. A phone draws them sideways in one row; on a computer they hang two and two
const pairs = a => a.map((v, i) => (i % 2 ? '' : '<div class="pair">') + `<figure style="--ar:${v.ratio}">${pic(v.img, X(v.alt), `loading="lazy" style="aspect-ratio:${v.ratio}"`)}</figure>` + (i % 2 || i === a.length - 1 ? '</div>' : '')).join('');

// one evening: its name, its film, its works one after the other, its artists, and what there is to know about it
function evening() {
  if (E.person) return person();
  const fact = k => E.facts?.find(f => f[0].en === k)?.[1], where = fact('Where'), a = roster(E), sg = sign(E);
  const waits = E.works.some(w => !known(w)) ? `<p class="aside">${en() ? 'A selection of the works shown.<br>Each artist’s name will stand beside the work.' : 'گزیده‌ای از آثار آن شب.<br>نام هنرمند هر اثر کنار آن خواهد آمد.'}</p>` : '';
  paintOn($('eve'), E);
  $('eve').innerHTML = `<section class="cover dim" style="${paint(E, true)}">${sg}<h1 class="${sg && !en() ? 'sr' : 'big'}">${X(E.name)}</h1><p>${X(held(E, fact('When') || E.date))}</p>${where ? `<p>${X(where)}</p>` : ''}${waits}</section>`
    + (E.film ? `<section class="film dark dim${E.film.ratio < 1 ? ' upright' : ''}">${reel(E.film, true)}</section>` : '')
    + `<div class="wall">${E.works.map(w => shape(w) === 'stand' ? '</div>' + alone(w) + '<div class="wall">' : hang(w)).join('')}</div>`.replace('<div class="wall"></div>', '')
    + (E.views ? `<section class="views dark"><h2 class="mid">${X(E.views.name)}</h2><div class="strip"${!matchMedia('(min-width:860px),(min-width:600px) and (min-height:501px)').matches ? ` tabindex="0" role="group" aria-label="${X(E.views.name)}"` : ''}>${pairs(E.views.list)}</div></section>` : '')
    + (E.clips?.length ? `<section class="clips dark"><h2 class="mid">${en() ? `Moments from ${E.name.en}` : `چند لحظه از ${E.name.fa}`}</h2><div class="strip">${E.clips.map(f => reel(f)).join('')}</div></section>` : '')
    + (a.length ? `<section class="list dark" id="who-hung"><h2 class="mid">${en() ? `Artists of ${E.name.en}` : `هنرمندان ${E.name.fa}`}</h2><ul>${a.map(x => { const w = E.works.find(w => known(w) && (w.artist.fa === x.fa || w.artist.en === x.en)); return `<li>${w || page(x) ? `<a href="${page(x) ? to(0, page(x)) : to(w)}">` : ''}<b>${X(x)}</b>${x.work ? `<span${en() && /[\u0600-\u06ff]/.test(x.work.en) ? ' lang="fa" dir="rtl"' : ''}>${X(x.work)}</span>` : ''}${w || page(x) ? '</a>' : ''}</li>` }).join('')}</ul></section>` : '')
    + `<section class="facts dark"><h2 class="mid">${en() ? 'About this evening' : 'دربارهٔ این شب'}</h2><dl>${(E.facts || []).map(([k, v]) => `<div><dt>${X(k)}</dt><dd>${X(v)}</dd></div>`).join('')}</dl><div class="two"><a class="thin" href="#visit">${en() ? 'A private viewing' : 'بازدید خصوصی'}</a><a class="thin" href="#evenings">${en() ? 'All evenings' : 'همهٔ شب‌ها'}</a></div></section>`;
}

// a name drawn large, with one long stroke between two letters that join, as a pen would draw it. The stroke is a line let down a little in the middle (tools/names.py draws the wall of names the same way).
// It stands where such strokes look best: after the teeth of a sin or the arm of a kaf, before a last ye, rather late in the word. A name in other letters, or without such a place, is simply written large
const JOIN = 'بپتثجچحخسشصضطظعغفقکگلمنهیئ', good4 = { س: 3, ش: 3, ص: 3, ض: 3, ک: 3, گ: 3, ف: 2, ق: 2, ل: 0, ه: 1 }, then4 = { ی: 3, ک: 2, ن: 2, ب: 2, ت: 2, ا: 1 };
const joint = t => { let best = 0, top = -1; for (let i = 0; i < t.length - 1; i++) { const a = t[i], b = t[i + 1], end = !/\p{L}/u.test(t[i + 2] || ' '); if (!JOIN.includes(a) || !/[آ-ی]/.test(b) || a === 'ل' && /[اآألإه]/.test(b)) continue; const n = (good4[a] ?? 1) + (end || b === 'ا' ? then4[b] || 0 : 0) + i / t.length * 3; if (n > top) { top = n; best = i + 1 } } return best };
function drawn(name) {
  const t = name.fa.trim(); if (en() || !/^[\u0621-\u064a\u067e\u0686\u0698\u06a9\u06af\u06cc\u200c ]+$/.test(t)) return `<h1 class="who">${X(name)}</h1>`;
  const W = t.split(/ +/), two = W.slice(1).map((_, i) => [W.slice(0, i + 1).join(' '), W.slice(i + 1).join(' ')]).sort((a, b) => Math.max(...a.map(x => x.length)) - Math.max(...b.map(x => x.length))), L = two[0] || [t], at = L.map(joint), long = at[1] ? 1 : at[0] ? 0 : -1; if (long < 0 || L.some(x => x.length > 15)) return `<h1 class="who">${X(name)}</h1>`;
  return `<h1 class="who drawn"><span class="sr">${esc(t)}</span>${L.map((x, i) => `<span class="ln${i === long ? ' long' : ''}" aria-hidden="true">${at[i] ? `<span>${esc(x.slice(0, at[i]))}\u200d</span><i><svg preserveAspectRatio="none"><path/></svg></i><span>\u200d${esc(x.slice(at[i]))}</span>` : `<span>${esc(x)}</span>`}</span>`).join('')}</h1>`;
}
// both lines have letters of one size, as large as the longer one allows, and the stroke takes what is left of the line. The longer a stroke, the deeper it hangs
function ink() {
  for (const h of all('.drawn')) {
    const W = h.clientWidth, S = all('.ln', h); if (!W) continue; h.style.fontSize = '100px'; const wide = Math.max(...S.map(l => all('span', l).reduce((n, x) => n + x.getBoundingClientRect().width, 0) + (l.className === 'ln' ? 60 : 110)));
    h.style.fontSize = ''; const most = parseFloat(getComputedStyle(h).fontSize), z = Math.min(most, W / wide * 100); h.style.fontSize = z + 'px';
    // the box is a whole number of pixels high and stands on the line, so that a stroke meets its letters without a step
    for (const i of all('i', h)) { const l = i.offsetWidth / z * 2048, y = 12 * 2048 / z, t = y - 180, sag = 84 * (l / 3300) ** .9, o = 24 / l * 100, d = n => n.toFixed(1), v = i.firstChild; v.setAttribute('viewBox', `0 0 100 ${d(y)}`); v.firstChild.setAttribute('d', `M${-o} ${d(t)}H0C5 ${d(t)} 24 ${d(t + sag)} 50 ${d(t + sag)}S95 ${d(t)} 100 ${d(t)}H${100 + o}V${d(y)}H100C95 ${d(y)} 76 ${d(y + sag * 1.1)} 50 ${d(y + sag * 1.1)}S5 ${d(y)} 0 ${d(y)}H${-o}Z`) }
  }
}
addEventListener('resize', ink); document.fonts?.load?.('400 20px Sahel', 'نام').then(ink, () => {});

// the address an artist gave us: only a real one becomes a link
const web = s => { const a = /^@([\w.]+)$/.exec(s = s.trim()); try { const u = new URL(a ? 'https://instagram.com/' + a[1] : /^https?:\/\//i.test(s) ? s : 'https://' + s); if (/\s/.test(s) || !/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return null; const h = u.hostname.replace(/^www\./, ''), i = h === 'instagram.com' && /^\/([\w.]+)/.exec(u.pathname); return { href: u.href, name: i ? '@' + i[1] : h, insta: !!i } } catch { return null } };
const tongue = s => /[\u0600-\u06ff]/.test(s) ? 'lang="fa" dir="rtl"' : 'lang="en" dir="ltr"';
// a work on its own artist's wall: the name of the work comes first there
const caption = w => { const l = [w.year && num(w.year), list([kind(w), measure(w)])].filter(Boolean); return `<h2>${X(title(w))}</h2>${l.map(x => `<p>${esc(x)}</p>`).join('')}` };

// one artist: their name beside a work, a few lines about them, their works, one of them in a room, and the evenings they were part of
function person() {
  const [first1, ...rest] = E.works, hung = E.works.filter(hangs), r = hung.find(x => x !== first1 && x.w && x.h) || hung.find(x => x.w && x.h) || hung[0], shows = took(E), site = web(E.link || ''), bio = T(E.bio).trim();
  const m = /^[^\n]{24,170}?[.!؟?](?=\s|$)/.exec(bio), lead = m ? m[0] : bio.length < 170 && !bio.includes('\n') ? bio : '', more = bio.slice(lead.length).trim(), where = shows.map(e => T(e.name));
  paintOn($('eve'), E);
  $('eve').innerHTML = `<section class="first dim"><a class="hung" id="at-${first1.id}" href="${to(first1)}">${frame(first1)}<small>${esc(list([T(title(first1)), first1.year && num(first1.year)]))}</small></a><div class="tx">${drawn(E.name)}${where.length ? `<p>${en() ? `An artist of ${esc(where.join(' and '))}` : `از هنرمندان ${esc(where.join(' و '))}`}</p>` : ''}<div class="two">${rest.length ? `<button type="button" class="thin" data-go="p-works">${en() ? 'Works' : 'آثار'}</button>` : ''}${r ? `<button type="button" class="thin" data-go="p-live">${en() ? 'The works in a home' : 'آثار در یک خانه'}</button>` : ''}</div></div></section>`
    + (bio || E.gallery || site ? `<section class="words">${bio ? `<div ${tongue(bio)}>${lead ? `<h2 class="mid">${esc(lead)}</h2>` : ''}${more.split(/\n+/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}${E.gallery || site ? `<dl>${E.gallery ? `<div><dt>${en() ? 'Gallery' : 'گالری'}</dt><dd>${esc(E.gallery)}</dd></div>` : ''}${site ? `<div><dt>${site.insta ? (en() ? 'Instagram' : 'اینستاگرام') : en() ? 'Website' : 'وب‌سایت'}</dt><dd><a class="thin" dir="ltr" href="${esc(site.href)}" target="_blank" rel="noopener">${esc(site.name)}</a></dd></div>` : ''}</dl>` : ''}</section>` : '')
    + (rest.length ? `<div class="wall" id="p-works">${rest.map(w => `<a class="hang ${shape(w)}" id="at-${w.id}" href="${to(w)}">${frame(w, 'loading="lazy"')}<div class="label">${caption(w)}</div></a>`).join('')}</div>` : '')
    + (r ? `<section class="live" id="p-live"><a class="room" href="${to(r, E, true)}" aria-label="${en() ? 'See the works in a home' : 'آثار را در یک خانه ببینید'}"></a><div class="label"><div><h2 class="mid">${X(title(r))}</h2><p>${r.w && r.h && broad(r) === r.w ? measure(r) + (en() ? ', to scale' : '، به نسبت اندازهٔ واقعی') : en() ? 'Not to scale' : 'اندازهٔ اثر در این تصویر دقیق نیست'}</p></div>${choice()}<a class="thin" href="${to(r, E, true)}">${hung.length > 1 ? (en() ? 'More works in this home' : 'آثار دیگر در همین خانه') : en() ? 'See it larger' : 'بزرگ‌تر ببینید'}</a></div></section>` : '')
    + shows.map(e => night(e, `<p>${en() ? 'This artist’s work was shown on this evening.' : 'آثار این هنرمند در این شب به نمایش درآمد.'}</p><p>${X(e.date)}</p>`)).join('')
    + `<section class="come"><h2 class="mid">${E.works.length > 1 ? (en() ? 'See these works in person.' : 'این آثار را از نزدیک ببینید.') : en() ? 'See this work in person.' : 'این اثر را از نزدیک ببینید.'}</h2><a class="gold" href="#visit" data-visit>${en() ? 'A private viewing' : 'بازدید خصوصی'}</a>${PEOPLE.length > 1 ? `<a class="thin" href="#people">${en() ? 'All artists' : 'همهٔ هنرمندان'}</a>` : ''}</section>`;
  if (r) enter($('p-live'), r, liked || 'modern'); ink();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) $(b.dataset.go).scrollIntoView({ behavior: still ? 'instant' : 'smooth' }); if (e.target.closest('[data-visit]')) { want = [E, E.works[0]]; viewing(true) } });

// all artists who have a page here, each with one work, in order of family name
function people() {
  const was = E, by2 = p => last(T(p.name)); all('[data-people]').forEach(n => { n.hidden = !PEOPLE.length }); if (!PEOPLE.length) return;
  $('crowd').innerHTML = `<div class="wall" style="${paint(PEOPLE[0])}">${[...PEOPLE].sort((a, b) => by2(a).localeCompare(by2(b), en() ? 'en' : 'fa')).map(p => { E = p; const w = p.works[0], n = took(p).map(e => T(e.name)), k = p.works.length; return `<a class="hang wall" href="${to()}">${frame(w, 'loading="lazy"')}<div class="label"><h2 class="n">${X(p.name)}</h2>${n.length ? `<p>${en() ? `An artist of ${esc(n.join(' and '))}` : `از هنرمندان ${esc(n.join(' و '))}`}</p>` : ''}<p>${en() ? k === 1 ? 'One work' : `${k} works` : k === 1 ? 'یک اثر' : `${digits(k)} اثر`}</p><span class="thin">${en() ? 'See the works' : 'دیدن آثار'}</span></div></a>` }).join('')}</div>`;
  E = was;
}

// an evening as a picture that leads to its page
function night(e, words) { const b = e.photo?.wide || e.photo?.tall; return `<a class="past${b ? '' : ' bare'}" href="${to(0, e)}" style="${paint(e)}">${b ? `<img src="${b.lit}" alt="${X(e.photo.alt)}" loading="lazy">` : ''}<div class="tx"><div>${sign(e)}<h2 class="${sign(e) && !en() ? 'sr' : 'mid'}">${X(e.name)}</h2></div><div>${words}<span class="thin">${en() ? 'See this evening' : 'دیدن این شب'}</span></div></div></a>` }

// every evening so far, newest first, and the one to come
function archive() {
  const was = E;
  $('shelf').innerHTML = [...EVENINGS].sort((a, b) => a.iso < b.iso ? 1 : -1).map(e => {
    E = e; const n = (e.artists || []).length, k = e.works.every(w => KIND[w.category]) ? [...new Set(e.works.map(w => T(KIND[w.category])))] : [];
    const kinds = k.length > 1 ? k.slice(0, -1).join(en() ? ', ' : '، ') + (en() ? ' and ' : ' و ') + k[k.length - 1] : k[0], what = capital((kinds || '').toLowerCase());
    return night(e, `<p>${X(held(e, e.date))}</p><p>${esc(list([what, n && (en() ? `${what ? '' : 'Works by '}${n} artists` : `${what ? '' : 'آثار '}${digits(n)} هنرمند`), e.film && (en() ? 'with film' : 'همراه با فیلم')]))}</p>`);
  }).join('') + `<section class="next-wall wallside dim"><img class="nail" src="/site/i/nail.webp" alt="" width="360" height="660" loading="lazy"><h2 class="mid">${en() ? 'The next&nbsp;evening is&nbsp;coming.' : 'شب بعدی در راه است.'}</h2><p>${en() ? 'We invite each guest by name.' : 'هر مهمان را با نام دعوت می‌کنیم.'}</p><a class="thin" href="#invitation">${X(NEXT_ONE)}</a></section>`;
  E = was;
}

// the pages for artists and for hosts name the latest evening
function others() {
  E = LEAD; const w = E.works.find(x => known(x) && E.scenes?.[x.id]?.framed) || E.works.find(x => known(x) && shape(x) === 'wall') || E.works.find(x => shape(x) === 'wall'), s = E.scenes?.[w.id], sp = E.sponsor;
  $('a-art').innerHTML = (s?.framed ? `<img class="shadow" src="${s.framed}" alt="${told(w)}" loading="lazy" style="aspect-ratio:${s.ratio || w.ratio};background-image:url(${s.framed.replace('/scene/', '/t/')})">` : frame(w, 'loading="lazy"')) + (known(w) ? `<p class="n">${X(by(w))}</p>` : '');
  $('a-peers').textContent = en() ? `The artists of ${E.name.en}` : `هنرمندان ${E.name.fa}`; $('a-peers').href = to(); $('a-peers').hidden = !E.artists?.length;
  $('sponsor').textContent = en() ? `Your name is written on that evening’s page${sp ? `, as ${sp.en}’s is on the page of ${whole(E.name.en)}` : ''}.` : `نام شما در صفحهٔ همان شب نوشته می‌شود${sp ? `، مثل ${sp.fa} در صفحهٔ ${whole(E.name.fa)}` : ''}.`;
  $('h-eve').textContent = en() ? `See ${E.name.en}` : `${E.name.fa} را ببینید`; $('h-eve').href = to();
}

/* ---------- a private viewing: the chosen work hangs beside the sentence ---------- */
let want = null;                    // [evening, work]. Remembered as long as the tab is open: a phone may throw the page away while the guest is on WhatsApp, and keep the name and the number
const chosen = () => { try { const [i, k] = sessionStorage.getItem('hooma-work').split('/'), e = [...EVENINGS, ...PEOPLE].find(x => key(x) === i), w = e.works.find(x => x.id === k); return w && [e, w] } catch {} };
function viewing(quick) {
  want = want || chosen() || [LEAD, LEAD.works.find(w => w.id === LEAD.show?.visit) || LEAD.works[0]]; try { sessionStorage.setItem('hooma-work', key(want[0]) + '/' + want[1].id) } catch {}
  E = want[0]; const w = want[1], box = $('v-art'), set = () => { box.innerHTML = frame(w, 'loading="lazy"') };
  $('v-work').textContent = T(spoken(w)); paintOn(box, E);
  $('pick').innerHTML = E.works.map(x => `<label><input type="radio" name="w" value="${esc(x.id)}" aria-label="${X(spoken(x))}${x.alt ? '. ' + X(x.alt) : ''}"${x === w ? ' checked' : ''}><img src="${tiny(x)}" data-full="${raw(x)}" alt="" loading="lazy" style="aspect-ratio:auto ${x.thumb ? 1 : x.ratio}"></label>`).join('');
  quick ? set() : (box.firstElementChild?.classList.add('swap'), setTimeout(set, still ? 0 : 260));
}
// the chosen work stands in the middle of the row
function inRow(soft) { const p = $('pick'), a = p.querySelector(':checked')?.parentNode.getBoundingClientRect(), b = p.getBoundingClientRect(); if (a) p.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: soft && !still ? 'smooth' : 'auto' }) }
$('pick').addEventListener('change', e => { const at = $('pick').scrollLeft, id = e.target.value; want = [want[0], want[0].works.find(w => w.id === id)]; viewing(); $('pick').scrollLeft = at; $('pick').querySelector(':checked').focus({ preventScroll: true }); inRow(true); if (pg === 'visit') E = want[0] });

/* ---------- films: nothing loads before it is pressed, and one plays at a time ---------- */
function reel(f, main) {
  const n = T(f.name) || (en() ? `${E.name.en} on film` : `فیلم ${E.name.fa}`), about = list([f.silent && (en() ? 'Silent film' : 'فیلم بی‌صدا'), f.length && num(f.length)]);
  return `<figure style="--ar:${f.ratio || 1.778}"><div class="reel" data-film="${f.id}"${f.one ? ' data-one' : ''}><button type="button" aria-label="${en() ? 'Play' : 'پخش'}: ${esc(n)}"><img src="/site/v/${f.id}.jpg" alt="" loading="lazy"><i></i></button></div><figcaption>${main ? `<h2 class="mid">${esc(n)}</h2>` : `<span>${esc(n)}</span>`}${about && `<span>${esc(about)}</span>`}</figcaption></figure>`;
}
const offstage = new IntersectionObserver(l => l.forEach(e => e.isIntersecting || e.target.pause()));
document.addEventListener('click', e => {
  const b = e.target.closest('.reel button'); if (!b) return;
  const r = b.parentNode, g = r.parentNode, v = document.createElement('video'), id = r.dataset.film, o = [`/site/v/${id}.mp4`, `/site/v/${id}-m.mp4`]; if ('one' in r.dataset) o.pop(); if (small.matches || navigator.connection?.saveData) o.reverse();
  const go = () => { v.src = o.shift(); v.play().catch(() => {}) }; v.controls = v.playsInline = true;   // phones allow sound only when play is asked for by the tap itself
  v.poster = b.firstChild.src; v.setAttribute('aria-label', b.getAttribute('aria-label')); v.onplay = () => all('.reel video').forEach(x => x === v || x.pause());
  const back = () => { const had = document.activeElement === v, a = r.getBoundingClientRect(), seen = a.top < innerHeight / 2 && a.bottom > innerHeight / 2; offstage.unobserve(v); r.replaceChildren(b); g.classList.remove('playing'); if (had) b.focus({ preventScroll: true }); if (seen) { scrollTo({ top: scrollY, behavior: 'instant' }); words() } };   // the still picture returns, and the film can be seen again
  const words = () => g.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'instant' });   // the picture stands taller than the film did: its words come back into sight with it
  v.onended = () => { if (!v.webkitDisplayingFullscreen) return back(); v.addEventListener('webkitendfullscreen', back, { once: true }); v.webkitExitFullscreen() };
  v.onerror = () => { if (o.length) return go(); back(); const m = document.createElement('p'); m.className = 'no'; m.setAttribute('role', 'alert'); g.lastElementChild.append(m); m.textContent = en() ? 'This film would not open. Please try again a little later.' : 'این فیلم باز نشد. لطفاً کمی بعد دوباره امتحان کنید.'; words() };
  g.querySelector('.no')?.remove(); r.replaceChildren(v); g.classList.add('playing'); go(); offstage.observe(v); v.focus({ preventScroll: true }); r.scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' });
});

/* ---------- the walk from the garden to the glass ---------- */
let near = null, at = [50, 50], box = [0, 0, 100, 0], ratio = 1.4, q = 0, asked = false;
function placeNear(v, w) {
  near?.remove(); near = null; const walk = !!(v?.near && w); $('walk').classList.toggle('flat', !walk); if (!walk) return; at = v.at; box = v.box; ratio = w.ratio;
  near = document.createElement('a'); near.className = 'near-by'; near.href = to(w); near.tabIndex = -1; near.setAttribute('aria-hidden', 'true');
  near.style.cssText = `left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;transform:rotate(${box[3]}deg);visibility:hidden`;
  const m = new Image; m.alt = ''; near.append(m); $('pic').append(near); near.go = () => { if (!m.src && !navigator.connection?.saveData) { m.src = v.near; m.onload = () => { near.ready = true; ask() } } };
  if (document.readyState === 'complete') later(near.go);
}
const later = f => pg === 'home' && (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 400));
const far = () => pg === 'home' ? Math.max(0, $('walk').offsetHeight - $('court').offsetHeight) : 0;
let shade = null;
function step() {
  if (pg !== 'home') return; const P = $('pic'), W = $('court').offsetWidth, H = $('court').offsetHeight, w = P.offsetWidth, h = P.offsetHeight, f = far();
  if (!shade) { shade = document.createElement('i'); shade.className = 'shade'; $('court').append(shade) }
  const goal = f ? clamp((scrollY - $('walk').offsetTop) / (f * .84)) : 0; if (still) q = goal < .5 ? 0 : 1; else if (small.matches) q = goal; else { q += (goal - q) * .16; if (Math.abs(goal - q) < .0006) q = goal; else ask() }
  const wide = land.matches, pw = w * box[2] / 100, tw = wide ? Math.min(H * .6 * ratio, W * .8) : Math.min(W * .94, H * .52 * ratio), yc = H * (wide ? .43 : .4), z = tw / pw;
  const x0 = P.offsetLeft + w * at[0] / 100, y0 = P.offsetTop + h * at[1] / 100;
  P.style.transformOrigin = `${at[0]}% ${at[1]}%`; P.style.transform = q ? `translate3d(${(q * (W / 2 - x0)).toFixed(2)}px,${(q * (yc - y0)).toFixed(2)}px,0) scale(${(1 + (z - 1) * q).toFixed(4)})` : '';
  $('court').classList.toggle('moving', q > 0 && q < 1); const dark = clamp(q * 3 - 1.6), S = $('court').style; S.setProperty('--sides', clamp(q * 8).toFixed(2)); S.setProperty('--over', (y0 + q * (yc - y0) - pw * (1 + (z - 1) * q) / ratio / 2).toFixed(1) + 'px'); S.setProperty('--clear', 1 - dark);   // see .court::before
  const show = (n, o) => { o = clamp(o); n.style.opacity = o.toFixed(3); n.style.visibility = o ? 'visible' : 'hidden' }, foot = yc + tw / ratio / 2;
  show($('say'), 1 - q * 3); if (near) show(near, near.ready && q > .66 ? 1 : 0);   // the glass clears by itself in a moment (see .near-by): whoever stops half way never sees its posts shine through the painting
  shade.style.cssText = `--head:${(yc - tw / ratio / 2).toFixed(1)}px;--foot:${foot.toFixed(1)}px;opacity:${dark.toFixed(3)}`; const g = clamp(q * 3 - 2); $('glass').style.cssText = `top:${(foot + (wide ? 14 : .05 * W)).toFixed(1)}px;opacity:${g.toFixed(3)};pointer-events:${g > .1 ? 'auto' : 'none'}`;
}
// letters can be larger than ours, a setting of many phones. The large words over the garden and at the glass keep their size then; only where the lines under them still lift
// the first ones onto the painting, they shrink a little. And a room grows with its words
function fit() {
  const s = $('say'), h = s.firstElementChild, P = $('pic'), t = s.appendChild(document.createElement('i')); t.style.cssText = 'position:absolute;font-size:100px'; const z = parseFloat(getComputedStyle(t).fontSize) / 100; t.remove();
  all('#say h1,#glass h2').forEach(n => { n.style.fontSize = ''; if (z > 1.01) n.style.fontSize = parseFloat(getComputedStyle(n).fontSize) / z / z + 'px' });
  const over = near ? P.offsetTop + P.offsetHeight * at[1] / 100 + P.offsetWidth * box[2] / 200 / ratio - s.offsetTop - h.offsetTop : 0; h.style.transform = over > 0 ? `scale(${(1 - over / h.offsetHeight).toFixed(3)})` : '';
  all('.on .face').forEach(f => { const n = f.closest('.on'); n.style.minHeight = ''; const r = n.getBoundingClientRect(), more = f.getBoundingClientRect().bottom + f.offsetWidth * .13 - r.bottom; if (r.height && more > 0) n.style.minHeight = r.height + more + 'px' });
}
if (root.style.getPropertyValue('--h')) { let w = innerWidth; addEventListener('resize', () => { if (w !== innerWidth) { w = innerWidth; root.style.setProperty('--h', innerHeight + 'px') } }) }   // older phones, see the head of index.html. Before everything else that listens here: what stands in the middle is found again only in a page that has its new height
const fits = new ResizeObserver(fit), watch = () => { fits.disconnect(); [$('say'), ...all('.on .face')].forEach(n => fits.observe(n)) }; addEventListener('resize', fit);
// whoever turns the phone stands before the same thing afterwards: the same step of the walk, the same work at the same height, the same line of a text
let stood = null, laid, wide, put, calm, shaken = false; const rooms = () => [...all('[data-p=home]>:not(#walk):not(#latest)'), ...all('#latest>*'), $('foot')];
function stand() {
  if (shaken || pg === 'home' && laid !== land.matches || scrollY === put) return;   // turned a moment ago, and not hung anew yet, or nobody has moved since
  put = null; const y = scrollY - $('walk').offsetTop, f = far(), m = innerHeight / 2; if (y < f || scrollY < 2) return stood = [-1, f && y / f];
  const off = n => { const r = n.getBoundingClientRect(); return r.height < 4 ? 1e6 : Math.max(r.top - m, m - r.bottom, 0) + Math.max(r.left - innerWidth / 2, innerWidth / 2 - r.right, 0) / 1e3 }, next = l => [...l].reduce((a, b) => off(b) < off(a) ? b : a), l = pg === 'home' ? rooms() : [document.querySelector(`[data-p=${pg}]`), $('foot')];
  let n = next(l); while (pg !== 'home' && n.children.length && !n.matches('.hang,.on,.past,figure,p,h1,h2,li,label')) { const c = next(n.matches('.strip') ? all('figure', n) : n.children); if (off(c) > 1e5) break; n = c }
  if (writes() && off(document.activeElement) <= m) n = document.activeElement;   // whoever writes has the field before their eyes
  const r = n.getBoundingClientRect(), p = Math.min(Math.max(m, r.top), r.bottom); stood = [pg === 'home' ? l.indexOf(n) : n, (p - r.top) / r.height, (m - p) / innerHeight];
}
function again(s) {
  const [i, k, g] = s, n = i === -1 ? null : i.nodeType ? i : rooms()[i], r = n?.getBoundingClientRect(); if (n && !r.height) return;
  jump(n ? scrollY + r.top + r.height * k + innerHeight * (g - .5) : $('walk').offsetTop + far() * k); stood = s; put = scrollY;
}
const writes = () => document.activeElement?.matches('input:not([type=radio],[type=file])');
const keep = () => { if (stood && (wide === root.clientWidth ? scrollY === put && !writes() : pg !== 'home' || !shaken)) again(stood) };   // a keyboard on the glass takes from the height only: whoever writes is left alone then. The first page is hung anew first, see the end
addEventListener('resize', () => {
  shaken = true; keep(); requestAnimationFrame(keep); clearTimeout(calm);   // Safari gives the window its new shape before it says how wide it is
  calm = setTimeout(() => { shaken = false; keep(); wide = root.clientWidth; stand() }, 300);
});
const ask = () => { if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; stand(); bar(); step(); if (scrollY + innerHeight > root.scrollHeight - 8) all(`[data-p=${pg}] .dim:not(.lit-up)`).forEach(n => n.classList.add('lit-up')) }) } };
addEventListener('load', () => near && later(near.go));
// the light over the garden comes on once, as soon as its picture is here
let lit = false;
async function dawn() { if (lit) return; lit = true; const m = $('lit'); try { await m.decode() } catch { await new Promise(r => m.complete ? r() : m.onload = m.onerror = r) } $('court').classList.add('lit-up'); try { sessionStorage.setItem('hooma-seen', 1) } catch {} }
const reach = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit-up'); reach.unobserve(e.target) } }), { rootMargin: '-28% 0px -28% 0px' });

/* ---------- the bar: it leaves with the page, and returns on a strip of night on the way back up ---------- */
let lastY = 0, turnY = 0;
function bar() {
  const t = $('top'), y = scrollY, c = t.classList, f = still ? 0 : far(), tall = root.scrollHeight; if (!(Math.abs(tall - bar.tall) < 5)) { bar.tall = tall; lastY = turnY = y }   // the page grew or shrank under the guest (another language): that is not scrolling
  const down = y > lastY; if (down !== bar.down) { bar.down = down; turnY = lastY } lastY = y;
  if (y <= f + 2) { c.remove('back', 'gone'); t.style.cssText = f ? 'position:fixed' : '' }
  else if (!c.contains('back')) { t.style.cssText = f ? `top:${f}px` : ''; if (y > f + t.offsetHeight) { t.style.cssText = 'transition:none'; c.add('back', 'gone'); t.offsetWidth; t.style.cssText = '' } }
  else if (down ? y > turnY + 8 : y < turnY - 24) c.toggle('gone', down || all('.reel video').some(v => !v.paused));   // never over a film that is playing
}

/* ---------- pages ---------- */
function where() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)) } catch {}
  if (h === 'rooms') return { p: 'evening', e: LEAD, k: 'evening-' + LEAD.id, w: LEAD.works.find(hangs), room: true };
  if (!h && window.SEE) h = 'artist-' + SEE;   // a page that is not on the site yet, see artists.js
  const m = h.match(/^((?:evening|artist)-[^/]+)(?:\/([^/]+)(\/room)?)?$/), e = m && [...EVENINGS, ...PEOPLE].find(x => key(x) === m[1]), w = e?.works.find(w => w.id === m[2]);
  return e ? { p: 'evening', e, k: key(e), w, room: !!(m[3] && w && hangs(w)) } : ['evenings', 'artists', 'hosts', 'visit', 'invitation', PEOPLE.length && 'people'].includes(h) ? { p: h, k: h } : { p: 'home', k: 'home' };
}
const NAMES = { home: both('هوما آرت', 'Hooma Art'), evenings: both('شب‌ها', 'Evenings'), artists: both('برای هنرمندان', 'For artists'), people: both('هنرمندان', 'Artists'), hosts: both('میزبانی و حمایت', 'Host or sponsor'), visit: both('بازدید خصوصی', 'A private viewing'), invitation: NEXT_ONE };
const named = r => { const p = r.e ? r.e.name : NAMES[r.k], t = r.w ? spoken(r.w) : p; $('main').setAttribute('aria-label', en() ? capital(p.en) : p.fa); document.title = r.k === 'home' ? 'هوما آرت | Hooma Art' : en() ? `${capital(t.en)} | Hooma Art` : `${t.fa} | هوما آرت` };
let pg = where().p, here = where().k, fwd = false, inside = false, then = null; const been = {}, own = () => { try { history.scrollRestoration = 'manual' } catch {} }; own();   // the page remembers its own place

function show(r) {
  pg = r.p; here = r.k; E = r.e || (pg === 'visit' && want ? want[0] : LEAD); named(r); all('.page').forEach(n => n.hidden = n.dataset.p !== pg); if (pg === 'evening' && $('eve').dataset.id !== here) { $('eve').dataset.id = here; evening(); watch() }
  root.dataset.pg = pg; all('.sent-off').forEach(n => n.classList.remove('sent-off')); all('.done').forEach(n => { n.textContent = ''; delete n.dataset.en });
  const n = pg !== 'evening' ? pg : E.person ? 'people' : 'evenings'; all('nav a[href^="#"]').forEach(a => a.hash === '#' + n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  all(`[data-p=${pg}] .dim:not(.lit-up)`).forEach(x => reach.observe(x));
  if (pg === 'visit') inRow();
  if (pg === 'home') { dawn(); if (near && !near.ready && document.readyState === 'complete') later(near.go) }
}
const settle = () => { wide = root.clientWidth; put = null; lastY = turnY = scrollY; $('top').classList.remove('back', 'gone'); q = still ? q : clamp(far() ? scrollY / (far() * .84) : 0); stand(); bar(); step() }, jump = y => { scrollTo({ top: y, behavior: 'instant' }); settle() };
$('glass').addEventListener('focusin', () => { if (q < 1 && root.classList.contains('keys')) jump($('walk').offsetTop + far() * .84) });   // whoever walks with keys arrives before the glass at once
let busy = false, swept = false, ours = false, opener = null;   // the link a work was opened with; a keyboard user stands on it again afterwards
async function route() {
  own(); const r = where(); if (busy) return; const stands = swept, rest = () => stands && document.getAnimations().forEach(a => a.finish());
  if (r.k === here) { fwd = false; up(M) && lay(M, false); if (!r.w) { inside = false; away() } else if (r.w !== now || r.room !== !!atHome) look(r.w, r.room); named(r); return rest() }
  busy = true; if (!fwd || !r.w) inside = false; been[here] = [scrollY, wide, stood]; const [y, w, s] = !fwd && been[r.k] || [0]; fwd = false;
  if (!still && !stands) { root.classList.add('leaving'); await new Promise(f => setTimeout(f, 200)) }
  show(r); up(M) && lay(M, false); up(N) && away(true); jump(y); if (s && w !== wide) again(s); root.classList.remove('leaving'); rest();   // the menu or the work sinks as a whole: the page under it is not seen again
  (!r.w && opener?.getClientRects().length ? opener : $('main')).focus({ preventScroll: true }); if (r.w) look(r.w, r.room); else opener = null; rest(); then?.(); then = null; busy = false; if (where().k !== here) route();
}
addEventListener('hashchange', route);
// a finger drawn from the edge of the glass slides the last page in, as a picture, before this script hears of it. Then that page simply stands there: nothing sinks or rises a second time.
// An iPhone tells us so from iOS 18 on; on an older one every step back that is not our own counts as such
const tells = 'hasUAVisualTransition' in PopStateEvent.prototype, older = !tells && CSS.supports('-webkit-touch-callout', 'none');
addEventListener('popstate', e => { if (tells ? e.hasUAVisualTransition : older && !fwd && !ours) { swept = true; route(); swept = false } ours = false });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.id === 'skip') return; const k = a.hash.slice(1); fwd = true;
  if (a.id === 'a-peers') then = () => $('who-hung')?.scrollIntoView();
  if (k.includes('/') || k === 'rooms') { inside = true; opener = a } else if (k === here) { e.preventDefault(); fwd = false; up(M) && lay(M, false); scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' }) }
});
$('skip').onclick = e => { e.preventDefault(); $('main').focus() };
$('to-meet').onclick = () => { $('meet').scrollIntoView({ behavior: still ? 'instant' : 'smooth' }) };

/* ---------- the menu, and one work from close by: both lie over the page ---------- */
const up = d => d.hasAttribute('open'), lay = (d, on) => { root.classList.toggle('hold', on); if (on) { d.showModal ? d.showModal() : d.setAttribute('open', ''); d.focus({ preventScroll: true }) } else d.close ? d.close() : d.removeAttribute('open') };
const M = $('menu'), N = $('near'); $('burger').onclick = () => lay(M, true); $('menu-x').onclick = () => lay(M, false); for (const d of [M, N]) d.addEventListener('close', () => root.classList.toggle('hold', M.open || N.open));
let now = null, atHome = '', liked = '', straight = false;   // the room a work hangs in at this moment, the one the guest chose last, and whether the guest came to the room by a link of its own
// three finished rooms, 555 cm of wall from side to side (/site/i/home-<name>-tall.jpg), and with more wall on both sides for windows wider than they are high (home-<name>-wide.jpg):
// a work whose w and h are known hangs at its true size. The others are shown at a likely one, and the label says so. Where a work hangs in each room, how its shadow falls and which colours the words take there stands in style.css
const ROOMS = { old: both('خانهٔ قدیمی', 'Old house'), modern: both('خانهٔ امروز', 'Modern home'), night: both('شب', 'Night') }, WALL = 555, broader = matchMedia('(min-aspect-ratio:11/10)'), low = matchMedia('(max-height:500px)');
const broad = w => w.w && w.h ? Math.min(w.w, 180, 120 * w.ratio) : Math.min(150, 110 * w.ratio);   // in cm; no room has a wall for more
const photo = (k, x = 'tall') => `/site/i/home-${k}-${x}.jpg`, first = w => liked || (ROOMS[w.home] ? w.home : 'night'), ahead = k => { new Image().src = broader.matches ? lite(photo(k, 'wide'), low.matches ? 'm' : 'l') : lite(photo(k), small.matches ? 'm' : 'l') };
const choice = () => `<span class="rooms" role="group" aria-label="${en() ? 'Rooms' : 'اتاق‌ها'}">${Object.keys(ROOMS).map(k => `<button type="button" class="thin" data-room="${k}">${T(ROOMS[k])}</button>`).join('')}</span>`;
// hangs a work in a room. The next room, or the next work, is laid over the last one and comes up slowly once its pictures are here, so the wall is never empty
function enter(box, w, k) {
  const S = box.querySelector('.room'), d = document.createElement('div'); if (box.dataset.home === k && S.dataset.w === w.id && S.firstChild) return;
  box.dataset.home = k; S.dataset.w = w.id; box.querySelectorAll('[data-room]').forEach(b => b.setAttribute('aria-pressed', b.dataset.room === k));
  const wait = box === N ? '' : ' loading="lazy"'; d.className = k; d.innerHTML = `<picture><source media="(min-aspect-ratio:11/10) and (max-height:500px)" srcset="${lite(photo(k, 'wide'), 'm')}"><source media="(min-aspect-ratio:11/10)" srcset="${lite(photo(k, 'wide'), 'l')}"><source media="(max-width:859px)" srcset="${lite(photo(k), 'm')}"><img src="${lite(photo(k), 'l')}" data-full="${photo(k)}" alt=""${wait}></picture><img class="placed"${wait} src="${lite(raw(w), small.matches ? 'm' : 'l')}" data-full="${raw(w)}" alt="${told(w)}" style="width:${(broad(w) / WALL * 100).toFixed(2)}%;aspect-ratio:${w.ratio}">`;
  const over = S.firstChild; S.append(d); if (!over) return;
  d.style.visibility = 'hidden'; Promise.all([...d.querySelectorAll('img')].map(i => i.decode().catch(() => {}))).then(() => { if (!d.isConnected) return; d.style.visibility = ''; const gone = () => { while (d.previousSibling) d.previousSibling.remove() }; still ? gone() : d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: 'ease' }).onfinish = gone });
}
// under a tablet's work stand the name with the longest link, and the kind with the others (form 0). A name too long for that has the shorter ones beside it (1), or the line to itself (2), or everything stands one below the other (3): the first that fits
let form = 0; const share = () => { const l = N.lastElementChild; if (!atHome) form = 0; do N.dataset.form = form; while (form < 3 && l.scrollWidth > l.clientWidth && ++form) }, shared = () => up(N) && share();
addEventListener('resize', shared); new ResizeObserver(() => requestAnimationFrame(shared)).observe($('n-t')); document.fonts?.forEach(f => f.loaded.then(shared, () => {}));   // the letters may come after the work
function look(w, room) {
  const A = $('n-art'), long = shape(w) === 'long', o = room ? E.works.filter(hangs) : E.works; straight = room && (straight || !up(N)); now = w; paintOn(N, E); N.classList.toggle('wide', long); N.classList.toggle('in-room', !!room); $('n-t').textContent = T(heading(w)); $('n-t').className = known(w) ? 'n' : '';
  if (room) {
    if (!atHome) { A.className = 'hung home'; A.innerHTML = '<div class="room"></div>'; $('n-d').innerHTML = choice(); Object.keys(ROOMS).forEach(ahead) }
    $('n-k').textContent = w.w && w.h && broad(w) === w.w ? measure(w) + (en() ? ', to scale' : '، به نسبت اندازهٔ واقعی') : en() ? 'Not to scale' : 'اندازهٔ اثر در این تصویر دقیق نیست'; enter(N, w, atHome = first(w));
  } else {
    atHome = ''; delete N.dataset.home; A.className = 'hung' + (long ? ' cloth' : ''); const l = lines(w, true), story = T(w.story) && capital(T(w.story)); $('n-k').textContent = l.filter(x => x !== story).join(en() ? '. ' : '، '); $('n-d').innerHTML = story ? esc(story) : l.length > 1 ? '' : `<a class="thin" href="${chat(w)}">${en() ? 'Details on request, on WhatsApp' : 'جزئیات اثر را در واتس‌اپ برایتان می‌گوییم'}</a>`; A.innerHTML = frame(w); A.scrollLeft = 0; if (hangs(w)) ahead(first(w));
  }
  $('n-home').hidden = !hangs(w); $('n-home').textContent = room ? (en() ? 'The work up close' : 'اثر از نزدیک') : en() ? 'See it in a home' : 'در یک خانه ببینید'; if (!up(N)) lay(N, true); share(); N.scrollTop = 0;
  $('n-prev').hidden = $('n-next').hidden = o.length < 2;
  for (const d of [1, -1]) { const x = o[(o.indexOf(w) + d + o.length) % o.length]; new Image().src = lite(raw(x), small.matches ? 'm' : 'l') }
}
function away(quick) { if (!up(N)) return; const w = now; now = null; atHome = ''; straight = false; lay(N, false); if (quick || !w) return; const n = opener?.hash === to(w) && opener.getClientRects().length ? opener : $('eve').querySelector('#at-' + w.id), b = n?.closest('.on') || n, r = b?.getBoundingClientRect(); if (pg === 'evening' && r && (r.bottom < innerHeight * .3 || r.top > innerHeight * .7)) b.scrollIntoView({ block: 'center', behavior: 'instant' }); n?.focus({ preventScroll: true }) }
const leave = () => { if (busy) return; if (atHome && !straight) return house(); ours = true; inside ? history.back() : location.replace(to()) };
const turn = d => { const o = atHome ? E.works.filter(hangs) : E.works; if (busy || o.length < 2) return; ours = true; $('n-art').setAttribute('aria-live', 'polite'); location.replace(to(o[(o.indexOf(now) + d + o.length) % o.length], E, atHome)) };
const house = () => { if (busy) return; ours = true; straight = false; $('n-art').setAttribute('aria-live', 'off'); location.replace(to(now, E, !atHome)) };   // the work alone, or in a room
const another = d => { const o = Object.keys(ROOMS); enter(N, now, atHome = liked = o[(o.indexOf(atHome) + d + o.length) % o.length]) };
document.addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (!b) return; liked = b.dataset.room; if (up(N)) enter(N, now, atHome = liked); else { const L = b.closest('.live'); enter(L, L === $('live') ? lived : E.works.find(w => w.id === L.querySelector('.room').dataset.w), liked) } });
$('n-home').onclick = house; $('n-x').onclick = leave; $('n-next').onclick = () => turn(1); $('n-prev').onclick = () => turn(-1); N.addEventListener('cancel', e => { e.preventDefault(); leave() });
N.addEventListener('close', () => { if (now && !N.open) { now = null; atHome = ''; leave() } });   // closed by the phone's own back gesture
$('n-ask').onclick = () => { want = [E, now]; viewing(true); fwd = true; location.hash = 'visit' };
const dir = () => en() ? 1 : -1; addEventListener('keydown', e => { if (up(N) && /^Arrow(Left|Right)$/.test(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey && !(shape(now) === 'long' && e.target === $('n-art'))) { e.preventDefault(); (atHome ? another : turn)((e.key === 'ArrowRight' ? 1 : -1) * dir()) } });
// a finger drawn sideways across the picture turns to the next work, or to the next room
let from = null; $('n-art').addEventListener('touchstart', e => { from = e.touches.length === 1 && shape(now) !== 'long' && (visualViewport?.scale || 1) < 1.05 ? [e.touches[0].clientX, e.touches[0].clientY] : null }, { passive: true });
$('n-art').addEventListener('touchend', e => { if (!from || e.touches.length) return; const t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1]; from = null; if (Math.abs(x) > 56 && Math.abs(x) > 2 * Math.abs(y)) (atHome ? another : turn)((x < 0 ? 1 : -1) * dir()) }, { passive: true });

/* ---------- writing to us. Every form goes to the site's own inbox (/api/submit), which the admin page lists ---------- */
const latin = s => s.replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
const wrong = (i, fa, e) => { const n = $(i.id + '-err'); Object.assign(n.dataset, { fa, en: e }); n.textContent = en() ? e : fa; i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', i.id + '-err') }, right = i => { const n = $(i.id + '-err'); i.removeAttribute('aria-invalid'); n.textContent = ''; delete n.dataset.en };
// an Iranian mobile number has eleven digits: with one missing or one too many, nobody could call the guest back. Words beside the number ("after 5") do not count
function good(name, tel) { let bad = null; const d = (latin(tel.value).split(/\p{L}+/u).find(x => x.replace(/\D/g, '').length > 7) || '').replace(/\D/g, '').replace(/^(00)?980?(?=9)/, '0'); if (d.length < 8 || /^09(\d{0,8}|\d{10})$/.test(d)) { wrong(tel, 'لطفاً شمارهٔ تماس را کامل بنویسید.', 'Please write the full phone number.'); bad = tel } if (!name.value.trim()) { wrong(name, 'لطفاً نامتان را بنویسید.', 'Please write your name.'); bad = name } bad?.focus(); return !bad }
for (const k of ['a', 'v', 'i']) for (const i of ['who', 'tel']) $(`${k}-${i}`).addEventListener('input', e => right(e.target));
async function post(form, data) {
  if (form.busy) return; form.busy = true; const b = form.querySelector('.gold'), out = form.querySelector('.done'), wa = t => `<a class="thin" href="${WA}">${t}</a>`, say = (fa, e) => Object.assign(out.dataset, { fa, en: e });   // in both languages, so that it follows the language button
  b.disabled = true; b.textContent = en() ? 'Sending…' : 'در حال ارسال…'; out.textContent = ''; const stop = new AbortController; let late;
  try {
    const body = JSON.stringify({ ...data(), website: form.website.value, lang: en() ? 'en' : 'fa' }); late = setTimeout(() => stop.abort(), 25e3 + body.length / 8);   // a line that hangs is given up in the end, and the guest is told. A photograph may take longer
    const r = await fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: stop.signal });
    if (r.ok) { form.reset(); form.classList.add('sent-off'); say('سپاسگزاریم.<br>پیام شما رسید.<br>با شما تماس می‌گیریم.', 'Thank you.<br>We have your message.<br>We will call you.'); form.dispatchEvent(new Event('gone')) }
    else if (r.status === 400) say('لطفاً نام و شمارهٔ تماس را کامل بنویسید.', 'Please add your name and phone number.');
    else if (r.status === 429) say(`درخواست‌های زیادی از این‌جا رسیده است. لطفاً کمی بعد دوباره امتحان کنید یا ${wa('در واتس‌اپ پیام بدهید')}.`, `There have been many requests from here. Please try again a little later, or ${wa('message us on WhatsApp')}.`);
    else throw 0;
  } catch { say(`ارسال نشد. لطفاً دوباره امتحان کنید یا ${wa('در واتس‌اپ پیام بدهید')}.`, `It could not be sent. Please try again, or ${wa('message us on WhatsApp')}.`) }
  clearTimeout(late); form.busy = false; b.disabled = false; b.textContent = en() ? b.dataset.en : b.dataset.fa;
  out.innerHTML = en() ? out.dataset.en : out.dataset.fa; out.tabIndex = -1; out.focus({ preventScroll: true }); if (form.id !== 'aform' && form.classList.contains('sent-off')) scrollTo({ top: 0, behavior: 'instant' }); if (form.id === 'aform') $('top').classList.add('gone'); out.scrollIntoView({ block: 'nearest', behavior: 'instant' });   // the answer is always in view, with the letter or the chosen work above it, and a phone's keyboard closes
}
// Enter on the phone's keyboard goes to the next empty line first, and sends after the last one
addEventListener('keydown', e => { const i = e.target; if (e.key !== 'Enter' || e.isComposing || i.tagName !== 'INPUT' || !i.form) return; const L = [...i.form.querySelectorAll('input:not(.hp,[type=radio],[type=file])')], n = L.slice(L.indexOf(i) + 1).find(x => !x.value.trim()); if (n) { e.preventDefault(); n.focus() } });
// in the sentence of a private viewing the line grows with the name or the number written on it
const pen = document.createElement('canvas').getContext('2d'), grow = () => all('.sent input').forEach(i => { pen.font = getComputedStyle(i).font; i.style.width = `calc(${pen.measureText(i.value).width}px + .5em)` });
$('vform').addEventListener('input', grow); addEventListener('resize', grow);
const send = (id, k, data) => $(id).addEventListener('submit', e => { e.preventDefault(); if (good($(k + '-who'), $(k + '-tel'))) post(e.target, () => ({ role: 'viewing', name: $(k + '-who').value, phone: latin($(k + '-tel').value), ...data() })) });
send('iform', 'i', () => ({ message: `درخواست دعوت: ${NEXT.name.fa}${$('i-by').value.trim() ? `، به معرفی ${$('i-by').value.trim()}` : ''}` }));
send('vform', 'v', () => ({ message: `درخواست بازدید: ${spoken(want[1]).fa} (${want[1].id})` })); $('vform').addEventListener('gone', () => { viewing(true); grow() });
send('aform', 'a', () => ({ role: 'artist', link: $('a-link').value, message: mine ? 'هماهنگی دیدار در کارگاه، همراه با عکس اثر' : 'هماهنگی دیدار در کارگاه', ...(mine && { image: copy(mine) }) })); $('aform').addEventListener('gone', () => { mine?.remove(); mine = null; ofPhoto() });
// an artist may add a photo of a work. It is read here and goes nowhere until the form is sent; a smaller copy is sent, a phone photo is far larger than anyone needs
let mine = null; const ofPhoto = () => { const s = $('a-photo').querySelector('span'); s.textContent = mine ? (en() ? 'Choose another photo' : 'انتخاب عکسی دیگر') : (en() ? s.dataset.en : s.dataset.fa); $('a-own').hidden = !mine; const b = $('aform').querySelector('.send'), at = document.activeElement; b[mine ? 'before' : 'after']($('a-photo'), $('a-file-err')); if (at === $('a-file')) at.focus({ preventScroll: true }) };
$('a-file').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader, m = new Image; r.onerror = m.onerror = () => wrong($('a-file'), 'این عکس باز نشد. لطفاً عکس دیگری را امتحان کنید.', 'That photo would not open. Please try another.'); r.onload = () => m.src = r.result; m.onload = () => { mine?.remove(); mine = m; m.alt = ''; right($('a-file')); $('a-photo').prepend(m); ofPhoto() }; r.readAsDataURL(f) };
const copy = (m, max = 1800) => { const k = Math.min(1, max / Math.max(m.naturalWidth, m.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(m.naturalWidth * k)); c.height = Math.max(1, Math.round(m.naturalHeight * k)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .86) };

/* ---------- the ring round a link is for people who use a keyboard; a finger does not need it ---------- */
addEventListener('keydown', () => root.classList.add('keys'), true); addEventListener('pointerdown', () => root.classList.remove('keys'), true);

/* ---------- some guests tap twice: the second tap must neither undo the first nor open what lies under the finger by then ---------- */
let tap = [0, 0, 0];
addEventListener('click', e => {
  if (!e.detail) return;   // a key was pressed, not the glass
  const t = Date.now(), b = e.target.closest('a,button'), again = t - tap[0] < 400 && Math.hypot(e.clientX - tap[1], e.clientY - tap[2]) < 40;
  if (again) { e.preventDefault(); e.stopPropagation() }
  if (again || b && !b.matches('#n-next,#n-prev')) tap = [t, e.clientX, e.clientY];   // next and previous may be tapped as fast as one likes
}, true);

/* ---------- language, and the start ---------- */
function speak() {
  all('[data-en]').forEach(n => { n.dataset.fa ??= n.innerHTML; n.innerHTML = en() ? n.dataset.en : n.dataset.fa }); all('[data-at]').forEach(n => n.setAttribute(n.dataset.at, en() ? n.dataset.atEn : n.dataset.atFa));
  all('.lang').forEach(b => { b.textContent = en() ? 'فا' : 'EN'; b.lang = en() ? 'fa' : 'en'; b.setAttribute('aria-label', en() ? 'فارسی' : 'English') });
  const e = E; home(); others(); archive(); people(); viewing(true); E = e; if (pg === 'evening' && $('eve').dataset.id) evening(); else delete $('eve').dataset.id; watch(); ofPhoto();
}
all('.lang').forEach(b => b.onclick = () => {
  root.lang = en() ? 'fa' : 'en'; root.dir = en() ? 'ltr' : 'rtl'; try { localStorage.setItem('hooma-lang', root.lang) } catch {}
  speak(); all('.dim').forEach(n => n.classList.add('now', 'lit-up')); named(where()); inRow(); grow(); put = null; stand(); step();
});
// whoever has begun to read the first page before this script came is left where they are
// a phone that let the page sleep, or comes back from WhatsApp, loads it again: one stands where one stood
let left = {}; try { if (performance.getEntriesByType('navigation')[0].type !== 'navigate') left = JSON.parse(sessionStorage.getItem('hooma-left')) || {} } catch {}
for (const t of ['pagehide', 'visibilitychange']) addEventListener(t, () => { try { sessionStorage.setItem('hooma-left', JSON.stringify({ [here]: Math.round(scrollY) })) } catch {} });
// whoever looks at a page that is not on the site yet is told so, and has a way back to where they came from: their private page, or the owner's
if (window.SEE) { const n = document.createElement('p'), own2 = location.search === '?owner'; n.className = 'early'; document.body.classList.add('seeing'); n.innerHTML = `<span data-en="A preview. Nobody else can see it.">پیش‌نمایش؛ کسی جز شما آن را نمی‌بیند.</span><a class="thin" href="${own2 ? '/admin#pages' : '/welcome'}" data-en="Back">بازگشت</a>`; document.body.append(n) }
const fresh = pg !== 'home' || !scrollY; speak(); if (fresh) root.classList.add('js'); root.classList.add('here'); show(where()); fresh ? jump(left[here] || 0) : settle(); if (where().w) look(where().w, where().room);
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
document.addEventListener('load', e => { if (e.target.rel === 'stylesheet') { inRow(); step() } }, true);   // a stylesheet that came only at the second asking
land.addEventListener?.('change', () => { const e = E, s = stood; home(); watch(); E = e; all('#latest .dim').forEach(n => n.classList.add('now', 'lit-up')); pg === 'home' && s ? again(s) : step() });
}
