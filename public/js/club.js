'use strict';
// Hoomaa Private Club: one page, several views (home, evenings, collection, artists, club, introduction),
// the work page as a sheet, and the camera tools from wall.js and scan.js, which rely on the Hooma API below.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '989123800864';
// The artists of the first evening, as given by the club. Shown until artists are added in the dashboard.
const FIRST_ARTISTS = [
  { fa: 'مریم سالور', en: 'Maryam Salour' }, { fa: 'نسترن صفایی', en: 'Nastaran Safaei' }, { fa: 'احسان گرمسیری', en: 'Ehsan Garmsiri' },
  { fa: 'مهسا عربزاده', en: 'Mahsa Arabzadeh' }, { fa: 'رعنا حیدرزاده', en: 'Rana Heydarzadeh' }, { fa: 'پگاه مشفقی', en: 'Pegah Moshfeghi' },
];

const Hooma = window.Hooma = {
  works: [], artists: [], lang: 'fa',
  T: {
    fa: { cm: 'سانتی‌متر', medium: 'تکنیک', year: 'سال', size: 'ابعاد', edition: 'نسخه', frame: 'قاب', price: 'قیمت', onreq: 'با درخواست', status: 'وضعیت', avail: 'موجود', sold: 'فروخته‌شده',
      collection: 'مجموعهٔ هوما کلاب', askWork: (t) => `درخواست بازدید خصوصی برای اثر «${t}»`, waWork: (t, u) => `سلام، دربارهٔ اثر «${t}» در هوما کلاب سؤال دارم.\n${u}`,
      ref: 'معرف', missing: 'نام و شمارهٔ تماس را بنویسید.', sending: 'در حال فرستادن…', sent: 'درخواست شما رسید. شخصاً با شما تماس می‌گیریم.', failed: 'فرستاده نشد. اتصال را بررسی کنید و دوباره بفرستید.', rate: 'چند درخواست پشت سر هم فرستاده‌اید. کمی بعد دوباره امتحان کنید.', big: 'حجم عکس زیاد است.', attached: 'عکس اثرتان پیوست شد. نام و شمارهٔ تماس را بنویسید و بفرستید.', works: 'اثر' },
    en: { cm: 'cm', medium: 'Medium', year: 'Year', size: 'Size', edition: 'Edition', frame: 'Framing', price: 'Price', onreq: 'On request', status: 'Status', avail: 'Available', sold: 'Sold',
      collection: 'Hoomaa Private Club collection', askWork: (t) => `Private viewing request for "${t}"`, waWork: (t, u) => `Hello, I have a question about "${t}" at Hoomaa Private Club.\n${u}`,
      ref: 'Introduced by', missing: 'Please add your name and phone number.', sending: 'Sending…', sent: 'Your request has arrived. We will call you personally.', failed: "It didn't send. Check your connection and send it again.", rate: 'You sent several requests in a row. Please try again a little later.', big: 'That photo is too large.', attached: 'Your photo is attached. Add your name and phone number and send it.', works: 'works' },
  },
  t(k, ...a) { const v = this.T[this.lang][k]; return typeof v === 'function' ? v(...a) : v; },
  L(o) { return (o && (o[this.lang] || o.fa || o.en)) || ''; },
  num(n) { return this.lang === 'fa' ? String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(n); },
  esc: (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  artistOf(w) { return (w && w.artistId && this.artists.find((a) => a.id === w.artistId)) || null; },
  by(w) { const a = this.artistOf(w); return (a && this.L(a.name)) || this.L(w.artist) || this.t('collection'); },
  find(id) { return this.works.find((w) => w.id === id); },
  track(t, w) { try { const b = JSON.stringify({ t, w: w || '' }); if (!(navigator.sendBeacon && navigator.sendBeacon('/api/event', new Blob([b], { type: 'application/json' })))) fetch('/api/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: b, keepalive: true }).catch(() => {}); } catch {} },
};
const esc = Hooma.esc;

/* ---- language */
function setLang(l, save) {
  Hooma.lang = l === 'en' ? 'en' : 'fa';
  const h = document.documentElement; h.lang = Hooma.lang; h.dir = Hooma.lang === 'fa' ? 'rtl' : 'ltr';
  $('#lang').textContent = Hooma.lang === 'fa' ? 'EN' : 'فا';
  $('#lang').setAttribute('aria-label', Hooma.lang === 'fa' ? 'English' : 'فارسی');
  if (save) try { localStorage.setItem('hooma-lang', Hooma.lang); } catch {}
  document.title = Hooma.lang === 'fa' ? 'هوما کلاب | Hoomaa Private Club' : 'Hoomaa Private Club | هوما کلاب';
  render(); document.dispatchEvent(new CustomEvent('hooma:lang'));
}
$('#lang').addEventListener('click', () => setLang(Hooma.lang === 'fa' ? 'en' : 'fa', true));

/* ---- rendering */
const label = (w) => '<figcaption class="label"><b>' + esc(Hooma.L(w.title)) + '</b><span>' + esc(w.available === false ? Hooma.t('sold') : (Hooma.L(w.medium) || Hooma.by(w))) + '</span></figcaption>';
const tile = (w) => '<button type="button" class="work" data-work="' + esc(w.id) + '"><img loading="lazy" src="' + esc(w.img) + '" width="1000" height="' + Math.round(1000 / (w.ratio || 1.5)) + '" alt="' + esc(Hooma.L(w.title)) + '">' + label(w) + '</button>';
function artistNames() {
  const list = Hooma.artists.length ? Hooma.artists.map((a) => a.name) : FIRST_ARTISTS;
  return list.map((n) => Hooma.L(n)).filter(Boolean);
}
function render() {
  const W = Hooma.works;
  if (W.length) {
    const f = W.find((w) => w.id === 'galaxy') || W[0];
    $('#feature').innerHTML = '<button type="button" data-work="' + esc(f.id) + '"><img src="' + esc(f.img) + '" alt="' + esc(Hooma.L(f.title)) + '"></button>' + label(f);
    $('#homeWorks').innerHTML = W.filter((w) => w.id !== f.id).slice(0, 6).map(tile).join('');
    $('#allWorks').innerHTML = W.map(tile).join('');
  }
  const names = artistNames();
  $('#eveArtists').textContent = names.join(Hooma.lang === 'fa' ? '، ' : ', ');
  const withWorks = (n) => W.filter((w) => Hooma.L(w.artist) === n || (Hooma.artistOf(w) && Hooma.L(Hooma.artistOf(w).name) === n)).length;
  $('#artistList').innerHTML = names.map((n) => { const c = withWorks(n); return '<li><b>' + esc(n) + '</b><span class="mute">' + (c ? esc(Hooma.num(c) + ' ' + Hooma.t('works')) : '') + '</span></li>'; }).join('');
  if (openId) fillWork(Hooma.find(openId));
}

/* ---- views and routing */
const VIEWS = ['/', '/evenings', '/collection', '/artists', '/club', '/introduction'];
const ALIAS = { '/gallery': '/collection', '/join': '/introduction', '/a': '/artists' };
function viewFor(p) { if (VIEWS.includes(p)) return p; const k = Object.keys(ALIAS).find((a) => p === a || p.startsWith(a + '/')); return k ? ALIAS[k] : '/'; }
function showView(v) {
  $$('[data-view]').forEach((el) => { el.hidden = el.dataset.view !== v; });
  $$('#nav a, .ft a').forEach((a) => { if (a.dataset.go === v && v !== '/') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
function go(path, push) {
  if (push && location.pathname !== path) history.pushState({}, '', path);
  route(); scrollTo({ top: 0, behavior: 'instant' });
}
function route() {
  const p = location.pathname.replace(/\/+$/, '') || '/'; let m;
  if ((m = /^\/w\/([a-z0-9-]+)$/.exec(p))) { showView(viewFor(prevView)); return Hooma.openWork(m[1], true); }
  hideAll(false);
  if (p === '/wall') { showView('/collection'); return Hooma.openWall(); }
  if (p === '/scan') { showView('/collection'); return Hooma.openScan(); }
  prevView = viewFor(p); showView(prevView);
}
let prevView = '/';
window.addEventListener('popstate', route);

/* ---- overlays: work page and camera tools */
let openId = null, lastFocus = null;
function show(el) { lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; const x = $('[data-close]', el); if (x) x.focus(); }
function hideAll(push) {
  $$('.sheet,.tool').forEach((e) => { if (!e.hidden) { e.hidden = true; e.dispatchEvent(new CustomEvent('hooma:close')); } });
  document.body.style.overflow = ''; openId = null;
  if (push && /^\/(w\/|wall$|scan$)/.test(location.pathname)) history.pushState({}, '', prevView);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
Hooma.hideAll = hideAll; Hooma.show = show;
function fillWork(w) {
  if (!w) return;
  $('#wImg').src = w.img; $('#wImg').alt = Hooma.L(w.title);
  $('#wTitle').textContent = Hooma.L(w.title); $('#wBy').textContent = Hooma.by(w);
  $('#wStory').textContent = Hooma.L(w.story); $('#wStory').hidden = !Hooma.L(w.story);
  const rows = [];
  if (Hooma.L(w.medium)) rows.push([Hooma.t('medium'), Hooma.L(w.medium)]);
  if (w.year) rows.push([Hooma.t('year'), Hooma.num(w.year)]);
  if (w.w && w.h) rows.push([Hooma.t('size'), `${Hooma.num(w.w)} × ${Hooma.num(w.h)} ${Hooma.t('cm')}`]);
  if (Hooma.L(w.edition)) rows.push([Hooma.t('edition'), Hooma.L(w.edition)]);
  if (Hooma.L(w.frame)) rows.push([Hooma.t('frame'), Hooma.L(w.frame)]);
  rows.push([Hooma.t('price'), Hooma.t('onreq')]);
  rows.push([Hooma.t('status'), w.available === false ? Hooma.t('sold') : Hooma.t('avail')]);
  $('#wMeta').innerHTML = rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('');
  $('#wWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(Hooma.t('waWork', Hooma.L(w.title), location.origin + '/w/' + w.id))}`;
}
Hooma.openWork = (id, noPush) => {
  const w = Hooma.find(id); if (!w) return;
  hideAll(false); openId = id; fillWork(w); show($('#workSheet')); $('#workSheet').scrollTop = 0; Hooma.track('view', id);
  if (!noPush) history.pushState({}, '', '/w/' + id);
};
$('#wWall').addEventListener('click', () => Hooma.openWall(openId));
$('#wAsk').addEventListener('click', () => {
  const w = Hooma.find(openId); hideAll(false); if (!w) return;
  const f = $('#introForm'); f.elements.role.value = 'collector'; f.elements.work.value = w.id;
  if (!f.elements.message.value) f.elements.message.value = Hooma.t('askWork', Hooma.L(w.title));
  go('/introduction', true); f.elements.name.focus({ preventScroll: true });
});
// a photo from the wall tool goes into an artist's request; nothing is uploaded until the visitor sends it
let ownFile = null;
Hooma.sendOwnWork = (file) => { hideAll(false); ownFile = file; const f = $('#introForm'); f.elements.role.value = 'artist'; go('/introduction', true); const m = $('#introMsg'); m.textContent = Hooma.t('attached'); m.className = 'msg'; f.elements.name.focus({ preventScroll: true }); };

document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-close]'); if (c) return hideAll(true);
  const w = e.target.closest('[data-work]'); if (w) return Hooma.openWork(w.dataset.work);
  const o = e.target.closest('[data-open]'); if (o) { if (o.dataset.open === 'wall') Hooma.openWall(null); else Hooma.openScan(); return; }
  const a = e.target.closest('a[data-go]'); if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); setMenu(false); go(a.dataset.go, true); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideAll(true); });

/* ---- header */
const hd = $('#hd'), menu = $('#menu');
function setMenu(o) { hd.classList.toggle('open', o); menu.setAttribute('aria-expanded', String(o)); }
menu.addEventListener('click', () => setMenu(!hd.classList.contains('open')));
const onScroll = () => hd.classList.toggle('solid', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---- introduction form */
const form = $('#introForm');
function shrink(file, max = 1600) {
  return new Promise((ok, bad) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.85)); };
    img.onerror = () => { URL.revokeObjectURL(u); bad(new Error('img')); }; img.src = u;
  });
}
Hooma.shrink = shrink;
form.addEventListener('submit', async (e) => {
  e.preventDefault(); const msg = $('#introMsg'), f = form;
  const say = (k, cls) => { msg.textContent = Hooma.t(k); msg.className = 'msg ' + (cls || ''); };
  const nameOk = f.elements.name.value.trim().length > 1, phoneOk = f.elements.phone.value.replace(/\D/g, '').length >= 7;
  f.elements.name.closest('.f').classList.toggle('bad', !nameOk); f.elements.phone.closest('.f').classList.toggle('bad', !phoneOk);
  if (!nameOk || !phoneOk) { say('missing', 'bad'); (nameOk ? f.elements.phone : f.elements.name).focus(); return; }
  const btn = $('button[type=submit]', f); btn.disabled = true; say('sending');
  try {
    const ref = f.elements.ref.value.trim();
    const data = { role: f.elements.role.value, name: f.elements.name.value, phone: f.elements.phone.value, city: f.elements.city.value, link: f.elements.link.value,
      message: (ref ? Hooma.t('ref') + ': ' + ref + '\n' : '') + f.elements.message.value, work: f.elements.work.value, website: f.elements.website.value, lang: Hooma.lang };
    if (ownFile && f.elements.role.value === 'artist') { try { data.image = await shrink(ownFile); } catch {} }
    const r = await fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (r.ok) { f.reset(); ownFile = null; say('sent', 'ok'); }
    else say(r.status === 429 ? 'rate' : r.status === 413 ? 'big' : r.status === 400 ? 'missing' : 'failed', 'bad');
  } catch { say('failed', 'bad'); }
  btn.disabled = false;
});

/* ---- boot */
const getJson = (u) => fetch(u).then((r) => r.json()).catch(() => []);
Hooma.ready = Promise.all([getJson('/api/works'), getJson('/api/artists')]).then(([w, a]) => { Hooma.works = Array.isArray(w) ? w : []; Hooma.artists = Array.isArray(a) ? a : []; });
document.addEventListener('DOMContentLoaded', async () => {
  let l = 'fa'; try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('hooma-lang') || 'fa'; } catch {}
  await Hooma.ready; setLang(l); route();
  try { const r = new URLSearchParams(location.search).get('role'); const f = $('#introForm'); if (r && f && ['collector', 'artist', 'space', 'sponsor'].includes(r)) f.elements.role.value = r; } catch {}
});
