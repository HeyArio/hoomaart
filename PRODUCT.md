# Hooma Art: product and design context

register: brand

## What it is
Hooma Art sells valuable artworks through private, invitation-only evenings in architect-designed homes, joined by a website where every work has its own page. Persian first (RTL), with English. Market: Tehran.

## Who the site is for, in order
1. Artists deciding whether to consign work. The site's current job is to convince them.
2. Space owners and sponsors.
3. Buyers, once there is a catalog.

## Design direction
The site (`public/site/`) is artistic but grown-up: made for working artists and collectors, not students. The painted scenes stay, in deep, rich colours and at a calm pace. The owner asked for exactly this balance: never flashy, and never bland. A muted version was tried and rejected as basic. Set in Sahel throughout, at the owner’s request: do not change the font.

- The art and its artists come first. Never crop, cover or compete with a work: no shapes cut out of a painting, no pattern behind one. The brush line on the artists page opens into plain paint, never into somebody’s work. The richness comes from the works, large and well lit, on deep plain colour.
- The scenes to keep: the living room at night, the painted eye (one short moment that opens onto a real work), the crown, the velvet curtain, the evening’s wall, the bust, the brush line on the artists page, the blueprint that becomes a hall, the lamp on the visit page, the marbled footer.
- Colours are deep and full: lapis `#1a2f85`, emerald `#056049`, petrol `#07343f`, ink `#06202a`, gold `#d0a857`, cool paper `#f2f8f4`. Gold is for the crown and the main button on dark grounds. No neon.
- The signature material is Persian marbled paper (کاغذ ابری), made by `tools/marble.py` into `i/marble-*.webp`: only the menu and the invitation card under the lamp. Small text never sits straight on it: give it a veil.
- Every evening has one deep wall colour (`wall` in `evenings.js`), used on all its walls and on the landing page.
- After the eye, the landing page is one long wall in that colour, from the first work to the footer. It darkens slowly on the way down; no part has a block of its own colour or a hard edge. Each picture has a brass picture light that comes on as it arrives. The lamp hangs above the work and never over it; a sculpture gets light but no lamp. An evening’s own page keeps to the same wall after its works, down through the names and the details to the footer.
- Headlines are large and heavy. Buttons are plain rectangles and links have a thin line: no brush shapes, torn edges, tilted pictures or decorative frames.
- A work is shown as photographed, with a soft shadow and a small label beside it.
- Pages: evenings (the archive), one page per evening, for artists, host or sponsor, and visit. `#invitation` is the visit page asking for an invitation, without the choice of a work. Each work has its own address, such as `#evening-first/shore`.
- The work of the day: the living room, the pupil and the first picture on the long wall show one work, and it changes at midnight in Tehran. Each artist has a day in turn; an artist with several works shows another one the next time round. A work without a confirmed artist has a day of its own, with the names of all the evening’s artists beside it as a group. Sculptures and long works do not hang there. Nothing else changes by the day: the evening’s own walls stay as they were hung.
- The landing page: the living room, the eye, the work of the day (with its artist’s name at headline size, or with all the artists’ names while it is unconfirmed), the evening’s photograph (beside the names, if they are not already above), the block for artists, the next evening. After a confirmed work, up to two more follow by themselves once they have an `artist`. Keep it short: about seven screens with one work, one more for each further work.
- The works change every month. Everything about an evening is data in `public/site/evenings.js`: add a new evening at the top of that list and the landing page and archive follow it. Its `show` chooses the work in the living room (`home`), the one under the lamp (`visit`) and those in the hall (`hosts`); `curtain` is the photograph behind the curtain. The photographs of an evening are real: never put another work into them.
- An invitation is always one tap away: in the menu, the footer and under the eye. The opening picture of an evening gives its time and place, and once its day is over the site itself says it was held.
- Who is behind Hooma Art is data too (`WHO` in `evenings.js`): the section on the landing page stays hidden until it is filled in with a real person’s own details. Never fill it with an invented one.
- Films belong to their evening: one main film (60 to 90 seconds) right after the opening picture, and three to five short clips after the works. `tools/film.py` makes the files; the evening’s `film` and `clips` show them. They sit on our own server, never on YouTube or Aparat. Nothing plays, sounds or loads before it is pressed. No guest is recognisable without their consent, and artists and music need permission.
- Credit comes first. Every work in `evenings.js` should have its `artist`, and `titled:true` when `title` is the artist’s own title (or `Untitled`). Until then, at the owner’s request, works and artists are shown side by side without matching them: the work has its number and the evening it was shown at, and the artists are named together. Never credit a work by guessing, and never place one name next to one unconfirmed work.
- Motion is calm, and is switched off for reduced-motion users.
- The earlier pages are closed, at the owner’s request: the entrance (`/gate`), the pages for collectors, artists and investors (`/for/…`), and the first gallery with its wall, scan and work pages. Their addresses lead to the new site. The first event page is still open at `/event`, because it has the only film of the room. The files of the closed pages are still in `public/`, and an update never deletes old files from the server, so the server hands out only what `OPEN` in `server.js` lists. Add a new folder in `public/`, or a new file directly in it (a proof file for Google, for example), to that list.

## Rules for copy
- Never invent facts: no made-up statistics, names, prices, dimensions, sales or event history. Unknown details show "on request" or are left out.
- Do not name or imitate other marketplaces. Do not disparage galleries.
- Guest, venue and artist privacy come first.
- Always the polite form (شما). Buttons invite, they never order or demand: «درخواست دعوت», not «مرا دعوت کنید».
- Tone: calm, premium, concrete. Short sentences. Persian reads as written in Persian.
- Be honest about the technology: camera recognition depends on light, the QR marker is the reliable path, uploaded photos stay on the phone unless the visitor sends them.

## Technical shape
Zero-dependency Node server (`server.js`), static frontend in `public/`, JSON data in `DATA_DIR`. No build step.
