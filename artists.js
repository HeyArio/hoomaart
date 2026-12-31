// The artists' own pages. The owner makes a private link for one artist (/admin), the artist or their gallery fills the page in
// behind it (/welcome#key), the owner looks at it, the artist says yes, and only then does it stand on the site (/#artist-name).
// There is no account and no password: the link is the key. It stands behind the # and travels in a header, so it is never in an
// address that a server, a log or a messenger's preview gets to see.
//
// A page is always at one of four stages: open (being written) → sent (the owner is asked) → ready (the artist is asked) → done.
// `draft` is what is being written, `live` is what guests see: a copy, made at the moment of the yes. So whatever is written later
// changes nothing on the site until it has gone the same way. A page that is on the site already needs only the owner for a change,
// because its artist has just sent it themselves. `v` counts every change: a yes is good only for the version that was looked at.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

module.exports = ({ DATA, UP, SECRET, send, nothing, body, str, slug, room, limited, ip, authed, index }) => {
  const FILE = path.join(DATA, 'pages.json'), WORKS = 12, SITE = 'https://hoomaart.ir', FRESH = { 'Cache-Control': 'no-store' };
  // a list that cannot be read is an error, never an empty list: the next change would write it over everything
  const read = () => fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
  const write = (all) => { fs.writeFileSync(FILE + '.tmp', JSON.stringify(all, null, 1), { mode: 0o600, flush: true }); fs.renameSync(FILE + '.tmp', FILE); };
  const now = () => new Date().toISOString();
  // 24 letters and digits that are not mistaken for one another, and none a messenger would leave off at the end of a link
  const key = () => [...crypto.randomBytes(24)].map((b) => 'abcdefghjkmnpqrstuvwxyz23456789-'[b % 32]).join('').replace(/-/g, 'x');
  const id = () => crypto.randomBytes(6).toString('hex');

  // ---- what an artist may write
  const latin = (s) => s.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15), fa = (s) => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک');
  const line = (v, max) => fa(str(v, max)).replace(/\s+/g, ' '), two = (o, max, f = line) => ({ fa: f(o && o.fa, max), en: f(o && o.en, max) });
  const text = (v, max) => fa(str(v, max)).replace(/\r/g, '').replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n');
  const size = (v) => { const n = +latin(String(v == null ? '' : v)).replace(/[٫,،\/]/, '.'); return n > 0 && n <= 1000 ? Math.round(n * 10) / 10 : 0; };
  const OK = ['site', 'news', 'ads'];
  const blank = (name) => ({ name, bio: { fa: '', en: '' }, gallery: '', link: '', works: [], ok: { site: '', news: '', ads: '' } });
  function clean(b, was) {
    const works = [], left = new Map(was.works.map((w) => [w.id, w]));   // only works the server knows, each once, in the order they were sent
    for (const x of Array.isArray(b.works) ? b.works : []) { const w = x && left.get(x.id); if (!w) continue; left.delete(x.id);
      works.push({ id: w.id, img: w.img, ratio: w.ratio, px: w.px, title: two(x.title, 160), medium: two(x.medium, 160), year: latin(line(x.year, 20)), w: size(x.w), h: size(x.h), solid: !!x.solid }); }
    const ok = {}; for (const k of OK) ok[k] = b.ok && b.ok[k] ? was.ok[k] || now() : '';   // when each permission was given
    return { name: two(b.name, 80), bio: two(b.bio, 3000, text), gallery: line(b.gallery, 120), link: str(b.link, 300), works, ok };
  }
  const missing = (d) => !(d.name.fa || d.name.en) ? 'name' : !d.works.length ? 'works' : d.works.some((w) => !w.title.fa && !w.title.en) ? 'title' : !d.ok.site ? 'ok' : '';

  // ---- photographs. The artist's phone sends three sizes: whole, for phones (-m) and a small one that shows first (-t)
  function shape(b) {   // width and height of a JPEG, read from the file itself
    if (b[0] !== 0xff || b[1] !== 0xd8) return null;
    for (let i = 2; i + 9 < b.length;) { if (b[i] !== 0xff) return null; const m = b[i + 1]; if (m === 0xff) { i++; continue; }
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7); return w && h ? [w, h] : null; }
      i += 2 + b.readUInt16BE(i + 2); }
    return null;
  }
  const jpeg = (v, max) => { const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(typeof v === 'string' ? v : ''), b = m && Buffer.from(m[1], 'base64'); return b && b.length <= max && shape(b) ? b : null; };
  const three = (img) => ['', '-m', '-t'].map((k) => path.join(UP, path.basename(img).replace('.jpg', k + '.jpg')));
  function keep(b) {
    const all = [jpeg(b.image, 5e6), jpeg(b.m, 1.5e6), jpeg(b.t, 1e5)]; if (all.includes(null)) return null; const [w, h] = shape(all[0]), ratio = w / h;
    if (ratio < .1 || ratio > 12 || all.some((x) => { const [a, c] = shape(x); return Math.abs(a / c / ratio - 1) > .08; })) return null;
    const img = '/uploads/' + crypto.randomBytes(12).toString('hex') + '.jpg', at = three(img);
    try { at.forEach((f, i) => fs.writeFileSync(f, all[i])); } catch (e) { at.forEach((f) => fs.rmSync(f, { force: true })); throw e; }
    return { img, ratio: Math.round(ratio * 1000) / 1000, px: w };
  }
  const pictures = (p) => new Set([...p.draft.works, ...(p.live ? p.live.works : [])].map((w) => w.img));
  // changes one page and writes the list. A photograph that neither the draft nor the site needs any longer is deleted for good
  function change(all, p, f) {
    const had = pictures(p); f(p); p.v++; p.at = now(); write(all); const has = all.includes(p) ? pictures(p) : new Set();
    for (const img of had) if (!has.has(img)) three(img).forEach((x) => fs.rmSync(x, { force: true }));
  }

  // ---- the site
  const seen = (d, name) => ({ id: name, name: { fa: d.name.fa || d.name.en, en: d.name.en || d.name.fa }, bio: d.bio, gallery: d.gallery, link: d.link,
    works: d.works.map((w) => ({ id: w.id, img: w.img, ratio: w.ratio, px: w.px, title: w.title, medium: w.medium, year: w.year, w: w.w, h: w.h, solid: w.solid })) });
  const script = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
  const shown = () => read().filter((p) => p.live).map((p) => seen(p.live, p.slug));
  // the first yes gives a page its address, and it keeps it: links to it are out in the world by then
  function publish(all, p) { if (!p.slug) { const base = slug(p.draft.name.en) || 'artist'; let s = base, n = 2; while (all.some((x) => x.slug === s)) s = base + '-' + n++; p.slug = s; }
    p.live = { ...JSON.parse(JSON.stringify(p.draft)), at: now() }; delete p.live.ok; p.stage = 'done'; p.note = ''; }
  const down = (p) => { p.live = null; if (p.stage === 'done') p.stage = 'open'; };

  // whoever opened the private link may look at the page as it will be (/see/id). This says so to the browser, for a day
  const pass = (i, t) => crypto.createHmac('sha256', SECRET).update('see ' + i + ' ' + t).digest('hex');
  const may = (req, i) => { if (authed(req)) return true; const m = /(?:^|;\s*)hooma_see=([a-f0-9]+)\.(\d+)\.([a-f0-9]{64})/.exec(req.headers.cookie || '');
    return !!m && m[1] === i && +m[2] > Date.now() && crypto.timingSafeEqual(Buffer.from(m[3]), Buffer.from(pass(i, m[2]))); };
  const mine = (p) => ({ id: p.id, v: p.v, stage: p.stage, note: p.note, live: !!p.live, slug: p.slug, draft: p.draft });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Answers an address of its own and says so; every other one is left to server.js
  return async function (req, res, p) {
    const get = req.method === 'GET', post = req.method === 'POST'; let m;

    if (p.startsWith('/api/mine')) {
      const k = String(req.headers['x-link'] || ''), find = (all) => /^[a-z0-9]{24}$/.test(k) && all.find((x) => x.key === k);
      const no = () => { send(res, limited('k' + ip(req), 40, 900e3) ? 429 : 404, { error: 'link' }, FRESH); return true; };
      if (!find(read())) return no();
      if (get && p === '/api/mine') {
        const all = read(), x = find(all); if (!x.seen && !authed(req)) { x.seen = now(); write(all); } const t = Date.now() + 864e5;
        send(res, 200, { ...mine(x), us: authed(req) }, { ...FRESH, 'Set-Cookie': `hooma_see=${x.id}.${t}.${pass(x.id, t)}; Path=/see; HttpOnly; SameSite=Lax; Max-Age=86400${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}` }); return true;
      }
      const photo = post && p === '/api/mine/photo';
      if (limited('m' + k, 3000, 3600e3) || photo && limited('u' + k, 80, 3600e3)) { send(res, 429, { error: 'rate' }); return true; }
      // first everything that is sent, then the list, so that nothing that arrives in between is lost
      const b = await body(req, photo ? 9.5e6 : 2e5), all = read(), x = find(all), act = post && p.slice('/api/mine/'.length); if (!x) return no();
      const old = (error) => { send(res, 409, { error, ...mine(x) }, FRESH); return true; };
      if (act === 'off') { change(all, x, down); send(res, 200, mine(x), FRESH); return true; }   // leaving the site needs nobody's yes
      if (b.v !== x.v) return old('old');
      if (act === 'edit') { if (x.stage !== 'open') change(all, x, () => { x.stage = 'open'; }); }
      else if (act === 'yes') { if (x.stage !== 'ready') return old('stage'); change(all, x, () => { publish(all, x); x.yes = { at: now(), us: authed(req) }; }); }   // whose browser said it is kept, so that nobody has to remember later
      else if (x.stage !== 'open') return old('stage');
      else if (req.method === 'PUT' && p === '/api/mine') change(all, x, () => { x.draft = clean(b, x.draft); });
      else if (act === 'send') { const what = missing(x.draft); if (what) { send(res, 400, { error: what }, FRESH); return true; } change(all, x, () => { x.stage = 'sent'; x.note = ''; x.us = authed(req); }); }
      else if (photo) {
        const w = x.draft.works.find((w) => w.id === b.work); if (!w && x.draft.works.length >= WORKS) { send(res, 400, { error: 'many' }, FRESH); return true; }
        if (!room()) { send(res, 507, { error: 'full' }, FRESH); return true; } const f = keep(b); if (!f) { send(res, 400, { error: 'photo' }, FRESH); return true; }
        change(all, x, () => { if (w) Object.assign(w, f); else x.draft.works.push({ id: 'w' + id(), ...f, title: { fa: '', en: '' }, medium: { fa: '', en: '' }, year: '', w: 0, h: 0, solid: false }); });
      } else { send(res, 404, { error: 'nf' }); return true; }
      send(res, 200, mine(x), FRESH); return true;
    }

    if (p.startsWith('/api/admin/pages')) {   // server.js has asked for the owner's cookie by now
      if (get && p === '/api/admin/pages') { send(res, 200, read(), FRESH); return true; }
      if (post && p === '/api/admin/pages') {
        const b = await body(req, 5000), name = two(b.name, 80); if (!name.fa && !name.en) { send(res, 400, { error: 'name' }); return true; }
        const all = read(), x = { id: id(), key: key(), made: now(), at: now(), seen: '', v: 1, stage: 'open', note: '', slug: '', draft: blank(name), live: null };
        all.push(x); write(all); send(res, 200, x, FRESH); return true;
      }
      if (!(m = /^\/api\/admin\/pages\/([a-f0-9]{12})(?:\/(ok|back|key|off))?$/.exec(p)) || !(post && m[2] || req.method === 'DELETE' && !m[2])) { send(res, 404, { error: 'nf' }); return true; }
      const b = post ? await body(req, 9000) : {}, all = read(), x = all.find((y) => y.id === m[1]); if (!x) { send(res, 404, { error: 'nf' }); return true; }
      if (!post) change(all, x, () => { all.splice(all.indexOf(x), 1); });
      else if (m[2] === 'key') change(all, x, () => { x.key = key(); x.seen = ''; });
      else if (m[2] === 'off') change(all, x, down);
      else {
        if (b.v !== x.v || !(m[2] === 'ok' ? ['sent'] : ['sent', 'ready']).includes(x.stage)) { send(res, 409, { error: 'old' }, FRESH); return true; }
        change(all, x, () => { if (m[2] === 'back') { x.stage = 'open'; x.note = text(b.note, 2000); } else if (x.live && !x.us) publish(all, x); else x.stage = 'ready'; });   // what we have written for an artist needs their yes each time
      }
      send(res, 200, x, FRESH); return true;
    }

    if (!get && req.method !== 'HEAD') return false;
    if (p === '/site/people.js') { send(res, 200, `window.PEOPLE=${script(shown())}`, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }); return true; }
    // the whole site with one page in it that is not on it yet, for its artist and for the owner
    if ((m = /^\/see\/([a-f0-9]{12})$/.exec(p))) {
      const x = may(req, m[1]) && read().find((y) => y.id === m[1]); if (!x || !x.draft.works.length) { res.writeHead(302, { Location: '/', ...FRESH }); res.end(); return true; }
      const at = x.slug || 'preview', all = [...shown().filter((y) => y.id !== at), seen(x.draft, at)];
      const page = fs.readFileSync(index, 'utf8').replace(/<script src="\/site\/people\.js"[^>]*><\/script>/, () => `<script>window.PEOPLE=${script(all)};window.SEE=${script(at)}</script>`).replace('</title>', '</title>\n<meta name="robots" content="noindex">');
      send(res, 200, page, { 'Content-Type': 'text/html; charset=utf-8', ...FRESH }); return true;
    }
    // the address an artist gives to others. A messenger finds the artist's name and work here, and a guest goes on to the page itself
    if ((m = /^\/artist\/([a-z0-9-]{1,80})\/?$/.exec(p.toLowerCase()))) {
      const x = shown().find((y) => y.id === m[1]); if (!x) { nothing(res); return true; } const w = x.works[0], name = esc(x.name.fa === x.name.en ? x.name.fa : `${x.name.fa} | ${x.name.en}`), to = '/#artist-' + x.id;
      send(res, 200, `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name} | هوما آرت</title><meta property="og:title" content="${name}"><meta property="og:description" content="در هوما آرت"><meta property="og:type" content="profile"><meta property="og:url" content="${SITE}/artist/${x.id}"><meta property="og:image" content="${SITE}${w.img}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#05091a"><style>body{background:#05091a}a{color:#f1efe9}</style><script>location.replace('${to}')</script></head><body><noscript><a href="${to}">${name}</a></noscript></body></html>`, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }); return true;
    }
    return false;
  };
};
