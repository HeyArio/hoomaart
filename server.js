// Hooma Art — zero-dependency Node server (Node 18+).
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');

const PORT = +process.env.PORT || 3100;
const HOST = process.env.HOST || '127.0.0.1';
const PUB = path.join(__dirname, 'public');
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const UP = path.join(DATA, 'uploads');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
fs.mkdirSync(UP, { recursive: true });

const WORKS = path.join(DATA, 'works.json');
const SUBS = path.join(DATA, 'submissions.jsonl');
const ARTISTS = path.join(DATA, 'artists.json');
const EVENTS = path.join(DATA, 'events.jsonl');
const EVENT_TYPES = ['view', 'scan', 'wall', 'own'];
if (!fs.existsSync(WORKS)) fs.copyFileSync(path.join(__dirname, 'data-seed', 'works.json'), WORKS);
const SECRET_FILE = path.join(DATA, 'secret');
// an empty file, left behind by a full disk, would let anyone sign in
if (!fs.existsSync(SECRET_FILE) || fs.readFileSync(SECRET_FILE, 'utf8').trim().length < 64) fs.writeFileSync(SECRET_FILE, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
const SECRET = fs.readFileSync(SECRET_FILE, 'utf8').trim();

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json', '.mp4': 'video/mp4' };

const readWorks = () => JSON.parse(fs.readFileSync(WORKS, 'utf8'));
const writeWorks = (w) => { fs.writeFileSync(WORKS + '.tmp', JSON.stringify(w, null, 2)); fs.renameSync(WORKS + '.tmp', WORKS); };
const readArtists = () => (fs.existsSync(ARTISTS) ? JSON.parse(fs.readFileSync(ARTISTS, 'utf8')) : []);
const writeArtists = (a) => { fs.writeFileSync(ARTISTS + '.tmp', JSON.stringify(a, null, 2)); fs.renameSync(ARTISTS + '.tmp', ARTISTS); };
// one damaged line (a full disk, a power cut) never hides the other letters
const readSubs = () => fs.existsSync(SUBS) ? fs.readFileSync(SUBS, 'utf8').split('\n').map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean) : [];
const writeSubs = (a) => { fs.writeFileSync(SUBS + '.tmp', a.map((x) => JSON.stringify(x) + '\n').join('')); fs.renameSync(SUBS + '.tmp', SUBS); };

function send(res, code, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  const buf = isObj ? Buffer.from(JSON.stringify(body)) : Buffer.from(body);
  res.writeHead(code, { 'Content-Type': isObj ? MIME['.json'] : 'text/plain; charset=utf-8', 'Content-Length': buf.length,
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', ...headers });
  res.end(buf);
}
// An address that is not there. A person gets the bare wall (public/site/nothing.html); a picture, a file or a program gets two words.
function nothing(res) {
  if (!/\btext\/html\b/.test(res.req.headers.accept || '')) return send(res, 404, 'Not found', { Vary: 'Accept' });
  fs.readFile(path.join(PUB, 'site', 'nothing.html'), (e, page) => send(res, 404, e ? 'Not found' : page, { Vary: 'Accept', 'Cache-Control': 'no-store', ...(e ? {} : { 'Content-Type': MIME['.html'] }) }));
}
// text files are sent compressed; the compressed copy is kept until the file changes
const zipped = new Map();
function serveFile(res, file, cache) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return nothing(res);
    const ext = path.extname(file).toLowerCase(), h = res.req.headers, text = ['.html', '.css', '.js', '.json', '.svg', '.webmanifest'].includes(ext);
    const tag = `W/"${st.size.toString(36)}-${Math.round(st.mtimeMs).toString(36)}"`;
    const head = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff', 'Permissions-Policy': 'camera=(self)',
      ...(cache === 'no-store' ? {} : { ETag: tag }), ...(text ? { Vary: 'Accept-Encoding' } : {}) };
    if (cache !== 'no-store' && (h['if-none-match'] || '').split(/\s*,\s*/).includes(tag)) { res.writeHead(304, head); return res.end(); }
    if (text && /\bgzip\b/.test(h['accept-encoding'] || '')) {
      const out = (buf) => { res.writeHead(200, { ...head, 'Content-Encoding': 'gzip', 'Content-Length': buf.length }); res.end(buf); };
      const was = zipped.get(file);
      if (was && was.tag === tag) return out(was.buf);
      return fs.readFile(file, (e, raw) => e ? send(res, 404, 'Not found') : zlib.gzip(raw, { level: 9 }, (z, buf) => {
        if (z) return send(res, 500, { error: 'server' });
        zipped.set(file, { tag, buf }); out(buf);
      }));
    }
    res.writeHead(200, { ...head, 'Content-Length': st.size });
    pour(file, res);
  });
}
// a guest who leaves in the middle of a picture leaves no open file behind
function pour(file, res, part) { const s = fs.createReadStream(file, part); s.on('error', () => res.destroy()); res.on('close', () => s.destroy()); s.pipe(res); }
function serveVideo(req, res, file) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return nothing(res);
    const h = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=2592000', 'X-Content-Type-Options': 'nosniff' };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (!m || (m[1] === '' && m[2] === '')) { res.writeHead(200, { ...h, 'Content-Length': st.size }); return req.method === 'HEAD' ? res.end() : pour(file, res); }
    let a = m[1] === '' ? st.size - Number(m[2]) : Number(m[1]);
    let b = m[1] === '' || m[2] === '' ? st.size - 1 : Math.min(Number(m[2]), st.size - 1);
    if (a < 0) a = 0;
    if (a > b || a >= st.size) { res.writeHead(416, { ...h, 'Content-Range': `bytes */${st.size}` }); return res.end(); }
    res.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Content-Length': b - a + 1 });
    return req.method === 'HEAD' ? res.end() : pour(file, res, { start: a, end: b });
  });
}
// What is still arriving is held in memory. All of it together stays small, so a flood of large files cannot stop the service. Words always get through.
let held = 0;
function body(req, limit) {
  return new Promise((ok, bad) => {
    let n = 0, parts = [];
    const free = () => { held -= n; n = 0; parts = null; };
    const no = (code, why) => { free(); bad(Object.assign(new Error(why), { code })); };
    req.on('data', (c) => { if (!parts) return; n += c.length; held += c.length;
      if (n > limit) { no(413, 'too large'); req.destroy(); } else if (held > 24e6 && n > 3e4) no(503, 'busy'); else parts.push(c); });
    req.on('end', () => { if (!parts) return; const all = Buffer.concat(parts); free();
      try { ok(JSON.parse(all.toString('utf8') || '{}')); } catch { bad(Object.assign(new Error('bad json'), { code: 400 })); } });
    const left = () => { if (parts) no(400, 'left'); };
    req.on('error', left); req.on('close', left);
  });
}
// A home line with IPv6 has more addresses than anyone can count, so only their first half, which is the line itself, is looked at.
const ip = (req) => {
  const a = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || ''; if (!a.includes(':') || a.includes('.')) return a;
  const [h, t] = a.split('::'), g = h.split(':'), r = t ? t.split(':') : []; while (t !== undefined && g.length + r.length < 8) g.push('0');
  return [...g, ...r].slice(0, 4).join(':');
};
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now(); const a = (hits.get(key) || []).filter((t) => now - t < windowMs);
  a.push(now); hits.set(key, a); return a.length > max;
}
setInterval(() => hits.clear(), 3600e3).unref();

// ---- auth
const sign = (exp) => exp + '.' + crypto.createHmac('sha256', SECRET).update(String(exp)).digest('hex');
function authed(req) {
  const m = /(?:^|;\s*)hooma_admin=([^;]+)/.exec(req.headers.cookie || ''); if (!m) return false;
  const [exp, sig] = m[1].split('.'); if (!exp || !sig || +exp < Date.now()) return false;
  const good = sign(exp).split('.')[1];
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
const safeEq = (a, b) => { const x = crypto.createHash('sha256').update(a).digest(), y = crypto.createHash('sha256').update(b).digest(); return crypto.timingSafeEqual(x, y); };

// ---- helpers
const str = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u202a-\u202e\u2066-\u2069]/g, '').replace(/(\p{M}{3})\p{M}+/gu, '$1').trim().slice(0, max).replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, '');
// the last of the disk is kept for words. Older versions of Node cannot tell how much is free
const room = () => { try { const d = fs.statfsSync(UP); return d.bavail * d.bsize > 2e8; } catch { return true; } };
function saveImage(dataUrl, maxBytes) {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || ''); if (!m) return null;
  const buf = Buffer.from(m[2], 'base64'); if (!buf.length || buf.length > maxBytes) return null;
  const name = crypto.randomBytes(9).toString('hex') + '.' + (m[1] === 'jpeg' ? 'jpg' : m[1]);
  const at = path.join(UP, name); try { fs.writeFileSync(at, buf); } catch (e) { fs.rmSync(at, { force: true }); throw e; }   // on a full disk, half a photograph would stay for good
  return '/uploads/' + name;
}
const slug = (s) => str(s, 60).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ROLES = ['artist', 'space', 'sponsor', 'collector', 'viewing', 'other'];
const CATS = ['painting', 'photography', 'print', 'sculpture', 'calligraphy', 'other'];
const catOf = (w) => (CATS.includes(w.category) ? w.category : /photo/i.test((w.medium && w.medium.en) || '') ? 'photography' : 'other');
const full = (w) => ({ ...w, category: catOf(w), artistId: w.artistId || '' });
// Prices are private: the public catalogue never carries them.
const pub = (w) => { const { price, ...rest } = full(w); return rest; };
const two = (o, max) => ({ fa: str(o && o.fa, max), en: str(o && o.en, max) });
function cleanArtist(b, prev) {
  const a = { id: prev ? prev.id : '', name: two(b.name, 120), city: two(b.city, 80), bio: two(b.bio, 3000), link: str(b.link, 300), img: prev ? prev.img : '' };
  if (b.image) { const p = saveImage(b.image, 6e6); if (p) a.img = p; }
  return a;
}

function cleanWork(b, prev) {
  const w = { id: prev ? prev.id : '', title: two(b.title, 120), artist: two(b.artist, 120), medium: two(b.medium, 160), story: two(b.story, 2000),
    year: str(b.year, 12), w: Math.max(0, Math.min(1000, +b.w || 0)), h: Math.max(0, Math.min(1000, +b.h || 0)), price: two(b.price, 80),
    available: b.available !== false, img: prev ? prev.img : '', ratio: prev ? prev.ratio : 1.5,
    category: CATS.includes(b.category) ? b.category : 'other', artistId: str(b.artistId, 60), edition: two(b.edition, 120), frame: two(b.frame, 160) };
  if (b.image) { const p = saveImage(b.image, 6e6); if (p) w.img = p; }
  if (+b.ratio > 0.2 && +b.ratio < 5) w.ratio = +b.ratio;
  return w;
}

// ---- closed pages
// The first entrance, the pages for collectors, artists and investors, the first gallery, and the first evening's old page are
// closed: an old address leads to the new site. Keep the no-cache on that answer: browsers remember a plain 301, and a page opened
// again would stay shut for them.
const CLOSED = /^\/(gate|gallery|wall|scan|join|overview|present|event|for\/(artists|collectors|investors)|[wa](\/.*)?|(index|gate|audience|present|event|admin)\.html)$/;
// Every other closed address leads to the first page. The first evening's page has the film and the pictures of the hall now.
const NOW_AT = { '/for/artists': '/#artists', '/join': '/#invitation', '/join?role=artist': '/#artists', '/join?role=collector': '/#visit', '/event': '/#evening-first', '/event.html': '/#evening-first', '/admin.html': '/admin' };
// Their files are still in public/, and on the server too, because an update never deletes a file there. So a file is sent
// only if it is listed here. A new folder in public/, or a new file directly in it, has to be added.
// Only /admin needs img/works and qrcode.js. A certificate renewal may leave its file in .well-known.
const OPEN = /^\/(site|icons|img\/works|\.well-known)\/|^\/(favicon\.ico|robots\.txt|vendor\/qrcode\.js)$/;

// the artists' own pages, and the private links behind which they are written: artists.js
const pages = require('./artists.js')({ DATA, UP, SECRET, send, nothing, body, str, slug, room, limited, ip, authed, index: path.join(PUB, 'site', 'index.html') });

const server = http.createServer(async (req, res) => {
  try {
    let url, p; try { url = new URL(req.url, 'http://x'); p = decodeURIComponent(url.pathname); } catch { return nothing(res); }   // letters that are no address at all

    if (!p.startsWith('/api/admin/') && await pages(req, res, p)) return;
    if (p.startsWith('/api/')) {
      // The first gallery is closed, so its lists are for the signed-in owner only. Anyone else gets an empty list, not
      // an error, because deploy/install.sh asks /api/works whether the site is up.
      if (req.method === 'GET' && p === '/api/works') return send(res, 200, authed(req) ? readWorks().map(pub) : [], { 'Cache-Control': 'no-store' });
      if (req.method === 'GET' && p === '/api/artists') return send(res, 200, authed(req) ? readArtists() : [], { 'Cache-Control': 'no-store' });

      // Interest signals. Nothing personal is stored: only the kind of event, the work and the day.
      if (req.method === 'POST' && p === '/api/event') {
        if (limited('e' + ip(req), 240, 3600e3)) return send(res, 204, '');
        const b = await body(req, 500);
        if (!EVENT_TYPES.includes(b.t)) return send(res, 204, '');
        const work = /^[a-z0-9-]{1,80}$/.test(b.w || '') ? b.w : '';
        fs.appendFileSync(EVENTS, JSON.stringify({ d: new Date().toISOString().slice(0, 10), t: b.t, w: work }) + '\n');
        return send(res, 204, '');
      }

      if (req.method === 'POST' && p === '/api/submit') {
        // On the evening all guests share the house's Wi-Fi, and a mobile network hides many people behind one address.
        // So the limit is wide for words, and narrow only for photographs, which are large: they are counted before they are read.
        if (limited('s' + ip(req), 60, 3600e3) || (!(+req.headers['content-length'] <= 3e4) && limited('p' + ip(req), 12, 3600e3))) return send(res, 429, { error: 'rate' });
        const b = await body(req, 6e6);
        if (b.website) return send(res, 200, { ok: true }); // honeypot
        const rec = { id: crypto.randomBytes(6).toString('hex'), at: new Date().toISOString(), role: ROLES.includes(b.role) ? b.role : 'other',
          name: str(b.name, 120), phone: str(b.phone, 40), email: str(b.email, 160), city: str(b.city, 80), link: str(b.link, 300),
          message: str(b.message, 3000), work: str(b.work, 80), lang: b.lang === 'en' ? 'en' : 'fa', status: 'new' };
        if (!rec.name || !(rec.phone || rec.email)) return send(res, 400, { error: 'missing' });
        if (b.image && !room()) rec.message += '\n(عکسی هم فرستاده شد، اما روی سرور جا نبود و نگه داشته نشد.)';
        else if (b.image) rec.image = saveImage(b.image, 4e6) || undefined;
        fs.appendFileSync(SUBS, '\n' + JSON.stringify(rec) + '\n', { flush: true }); // on a line of its own, even after one that was cut off, and on the disk before the guest is thanked
        return send(res, 200, { ok: true });
      }

      if (req.method === 'POST' && p === '/api/admin/login') {
        if (limited('l' + ip(req), 8, 900e3)) return send(res, 429, { error: 'rate' });
        const b = await body(req, 2000);
        if (!ADMIN_PASSWORD || !safeEq(String(b.password || ''), ADMIN_PASSWORD)) return send(res, 401, { error: 'wrong' });
        return send(res, 200, { ok: true }, { 'Set-Cookie': `hooma_admin=${sign(Date.now() + 12 * 3600e3)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}` });
      }
      if (p.startsWith('/api/admin/')) {
        if (!authed(req)) return send(res, 401, { error: 'auth' });
        if (await pages(req, res, p)) return;
        if (req.method === 'POST' && p === '/api/admin/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': 'hooma_admin=; Path=/; Max-Age=0' });
        if (req.method === 'GET' && p === '/api/admin/submissions') return send(res, 200, readSubs().reverse(), { 'Cache-Control': 'no-store' });
        if (req.method === 'GET' && p === '/api/admin/stats') {
          const days = []; for (let i = 29; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
          const since = days[0], blank = () => ({ view: 0, scan: 0, wall: 0, own: 0, requests: 0 });
          const total = blank(), all = blank(), byWork = {}, byDay = Object.fromEntries(days.map((d) => [d, blank()])), byRole = {};
          const lines = fs.existsSync(EVENTS) ? fs.readFileSync(EVENTS, 'utf8').split('\n') : [];
          let first = '';
          for (const l of lines) { if (!l) continue; let e; try { e = JSON.parse(l); } catch { continue; }
            if (!EVENT_TYPES.includes(e.t)) continue; if (!first || e.d < first) first = e.d; all[e.t]++;
            if (e.d < since) continue; total[e.t]++; if (byDay[e.d]) byDay[e.d][e.t]++;
            if (e.w) { byWork[e.w] = byWork[e.w] || blank(); byWork[e.w][e.t]++; } }
          for (const r of readSubs()) { const d = String(r.at || '').slice(0, 10); all.requests++;
            if (d < since) continue; total.requests++; if (byDay[d]) byDay[d].requests++; byRole[r.role] = (byRole[r.role] || 0) + 1;
            if (r.work) { byWork[r.work] = byWork[r.work] || blank(); byWork[r.work].requests++; } }
          return send(res, 200, { since, first, total, all, byWork, byRole, days: days.map((d) => ({ d, ...byDay[d] })) }, { 'Cache-Control': 'no-store' });
        }
        if (req.method === 'GET' && p === '/api/admin/works') return send(res, 200, readWorks().map(full), { 'Cache-Control': 'no-store' });
        let m;
        if (req.method === 'POST' && p === '/api/admin/artists') {
          const b = await body(req, 9e6); const all = readArtists(); const a = cleanArtist(b);
          if (!a.name.fa && !a.name.en) return send(res, 400, { error: 'name' });
          let id = slug(a.name.en) || 'artist'; let n = 2; const base = id; while (all.some((x) => x.id === id)) id = base + '-' + n++;
          a.id = id; all.push(a); writeArtists(all); return send(res, 200, a);
        }
        if ((m = /^\/api\/admin\/artists\/([a-z0-9-]+)$/.exec(p))) {
          const b = req.method === 'PUT' && await body(req, 9e6);   // here and below: first everything that is sent, then the list, so nothing that arrives in between is lost
          const all = readArtists(); const i = all.findIndex((x) => x.id === m[1]); if (i < 0) return send(res, 404, { error: 'nf' });
          if (req.method === 'DELETE') all.splice(i, 1);
          else if (b) all[i] = cleanArtist(b, all[i]);
          else return send(res, 405, { error: 'method' });
          writeArtists(all); return send(res, 200, { ok: true });
        }
        if ((m = /^\/api\/admin\/submissions\/([a-f0-9]+)$/.exec(p))) {
          const b = req.method === 'PUT' && await body(req, 2000);
          const all = readSubs(); const i = all.findIndex((x) => x.id === m[1]); if (i < 0) return send(res, 404, { error: 'nf' });
          let photo;
          if (req.method === 'DELETE') photo = all.splice(i, 1)[0].image;
          else if (b) { all[i].status = ['new', 'contacted', 'done'].includes(b.status) ? b.status : all[i].status; all[i].note = str(b.note, 1000); }
          else return send(res, 405, { error: 'method' });
          if (photo) fs.rmSync(path.join(UP, path.basename(photo)), { force: true });   // "for ever" means the photograph too. It goes first: on a full disk that makes the room for writing
          writeSubs(all);
          return send(res, 200, { ok: true });
        }
        if (req.method === 'POST' && p === '/api/admin/works') {
          const b = await body(req, 9e6); const works = readWorks(); const w = cleanWork(b);
          if (!w.img) return send(res, 400, { error: 'image' });
          let id = slug(b.title && b.title.en) || 'work'; let n = 2; const base = id; while (works.some((x) => x.id === id)) id = base + '-' + n++;
          w.id = id; works.push(w); writeWorks(works); return send(res, 200, w);
        }
        if ((m = /^\/api\/admin\/works\/([a-z0-9-]+)$/.exec(p))) {
          const b = req.method === 'PUT' && await body(req, 9e6);
          const works = readWorks(); const i = works.findIndex((x) => x.id === m[1]); if (i < 0) return send(res, 404, { error: 'nf' });
          if (req.method === 'DELETE') works.splice(i, 1);
          else if (b) works[i] = cleanWork(b, works[i]);
          else return send(res, 405, { error: 'method' });
          writeWorks(works); return send(res, 200, { ok: true });
        }
      }
      return send(res, 404, { error: 'nf' });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
    if (p.startsWith('/uploads/')) {
      const f = path.join(UP, path.basename(p)); return serveFile(res, f, 'public, max-age=31536000, immutable');
    }
    const page = p.toLowerCase().replace(/(?!^)\/+$/, '');   // /Admin and /event/ are the same pages to a person
    if (page === '/admin') return serveFile(res, path.join(PUB, 'admin.html'), 'no-store');
    if (page === '/welcome') return serveFile(res, path.join(PUB, 'site', 'welcome.html'), 'no-store');   // the artist's private link
    if (page === '/') return serveFile(res, path.join(PUB, 'site', 'index.html'), 'no-cache');
    if (page === '/artists') { res.writeHead(302, { Location: '/#artists' }); return res.end(); }
    if (CLOSED.test(page)) { res.writeHead(301, { Location: NOW_AT[page + '?role=' + url.searchParams.get('role')] || NOW_AT[page] || '/', 'Cache-Control': 'no-cache' }); return res.end(); }
    const f = path.normalize(path.join(PUB, p));
    if (!f.startsWith(PUB + path.sep) || !OPEN.test(f.slice(PUB.length))) return nothing(res);
    if (/^\/site\/v\/[\w-]+\.mp4$/.test(p)) return serveVideo(req, res, f);
    return serveFile(res, f, /\/(fonts|img|vendor)\/|^\/site\/(i|v|lib)\//.test(p) ? 'public, max-age=2592000' : 'no-cache');
  } catch (e) {
    const own = [400, 413, 503].includes(e.code);   // what this file itself refuses. Anything else, a full disk for example, is told to the log and not to a stranger
    if (!res.headersSent) send(res, own ? e.code : 500, { error: own ? e.message : 'server' });
    if (!own) console.error(e);
  }
});
server.listen(PORT, HOST, () => console.log(`Hooma Art on http://${HOST}:${PORT}${ADMIN_PASSWORD ? '' : '  (admin disabled: set ADMIN_PASSWORD)'}`));
