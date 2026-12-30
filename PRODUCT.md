# Hooma Art: product and design context

register: brand

## What it is
Hooma Art sells valuable artworks through private, invitation-only evenings in architect-designed homes, joined by a website where every work has its own page. Persian first (RTL), with English. Market: Tehran.

## Who the site is for, in order
1. Collectors and connoisseurs, almost all of them on a phone. At first glance they should want to be at the next evening.
2. Well-known artists. They should see that this is not an ordinary event, and want to show their work here.
3. Space owners and sponsors.

## Design direction
The site (`public/site/`) is a night at an exhibition: rich in pictures, quiet in words. It is drawn for a phone 390 wide first; computers follow, and a phone held sideways gets the computer’s layout. The owner asked for exactly this balance: never flashy, and never bland. A muted version was tried and rejected as basic. Set in Sahel throughout, at the owner’s request: do not change the font.

- The art and its artists come first. Never crop, cover or compete with a work, and never put a pattern behind one. Each work hangs alone under its own light, as photographed, with a soft shadow and a label: the artist large, then title and year, then medium and size, then whose collection. A label never describes what one sees; `alt` does that, for guests who cannot.
- A work is cut exactly along its own edge, with nothing left of the wall it was photographed on. A work that stands, like the bust, stands alone on a soft shadow.
- One line for everything: words, works, buttons and cards begin 24 units from the side of a phone (16 when a work is seen close by), and every label hangs at the same distance from its work. The painter’s name belongs to the painting, also on the artists’ page.
- Walls come out of the dark and end in it, never in a hard line. Where words stand under a picture, the dark begins at the work’s lower edge, never on the work. There is one dark everywhere, the night `#05091a`.
- A picture’s place is held before the picture is here, with its small copy from `i/t` in it, so that nothing jumps on a slow line.
- There are only two effects: a light that comes on once when a room is reached, and on the first page the walk from the garden to the glass. At the glass the window clears by itself, in half a second: it does not follow the finger, or a guest who stops half way would see the window’s posts through the painting. From one page to the next, what one sees sinks as a whole, together with the menu or the work that lies over the page, and then the next page rises: the page one leaves is never seen again on the way. Nothing else moves, and all of it is off for reduced-motion users. The painted eye, the crown screen, the moving paint, the drawn lamps, the curtain and the work of the day are gone, with the owner’s yes. Do not bring them back.
- The first page, in this order: a real photograph of the evening seen from the garden, with one lit painting behind the glass; the walk up to that painting; the wall of the artists’ names; two works, each alone on a screen; the person who invites (see `WHO` below); an empty plinth for the next artist; the invitation card. The first screen says that one sees only this much from outside, never how important anyone is.
- Colours are deep and full: night `#05091a`, the evening’s wall, petrol `#052129` for artists, cream paper `#f4f3ee` for cards. Gold `#d0a857` is for the crown and for one button on a page, where a guest writes to us. Every other link is plain words over a thin line. No neon.
- Every evening has one deep wall colour of its own (`wall`, `glow` and `plaster` in `evenings.js`), used on all its walls. Write `wall` with six digits, like `#17256f`: the page mixes the colour of the wall’s dark end from it. How two walls meet without a thin line on any phone stands at the end of `style.css`, under “the joins”.
- Persian marbled paper (کاغذ ابری), made by `tools/marble.py`, is for invitations and letters only. Words never sit straight on it: they stand on a card.
- Large lines are light, not bold. No brush shapes, torn edges, tilted pictures or decorative frames.
- The artists’ names, and an evening’s own name, are drawn from Sahel with long strokes by `tools/names.py`. Without a drawing the page writes the names out, so a new evening never has to wait for one.
- The wall of the evening to come carries only a nail and its light.
- Pages: evenings (the archive), one page per evening, for artists, host or sponsor, a private viewing, and the invitation. Each work has its own address, such as `#evening-first/shore`. A work’s number is its place in the evening’s list of works.
- The artists’ page goes to the artist: we visit, and we speak to their gallery first. Its form asks for a name, a phone number and a gallery or website. Sending a photo of a work is for artists we do not know yet, one quiet line after the button.
- The works change with every evening. Everything about an evening is data in `public/site/evenings.js`; its first lines explain each part. Add a new evening to that list and the archive follows it; `NOW` names the one the first page opens on. The photographs of an evening are real: never put another work into them. Where a wall, a light or a plinth is made digitally, the foot of the page says so.
- An invitation is always one tap away: on the first screen, in the menu and in the footer. An evening’s page gives its time and place, and once its day is over the site itself says it was held.
- Who is behind Hooma Art is data too (`WHO` in `evenings.js`): that part of the first page stays hidden until it is filled in with a real person’s own details. Never fill it with an invented one.
- Films belong to their evening: one main film (60 to 90 seconds) right after its name, and three to five short clips after the works. `tools/film.py` makes the files; the evening’s `film` and `clips` show them. They sit on our own server, never on YouTube or Aparat. Nothing plays, sounds or loads before it is pressed. No guest is recognisable without their consent, and artists and music need permission. The first evening’s film is the quiet walk through the hall that the first event page had, taken before the guests came: one upright file without sound (`one` and `silent` in `evenings.js`).
- Photographs of the room itself (`views` in `evenings.js`) come after the works, whole and uncropped, with nobody recognisable in them, not even in a glass.
- Credit comes first. Every work in `evenings.js` should have its `artist`, and `titled:true` when `title` is the artist’s own title (or `Untitled`). The full list is still to come from the owner. Until then a work has its number and the evening it was shown at, and the artists are named together. Never credit a work by guessing, and never place one name next to one unconfirmed work. Once an artist is filled in, the name appears large beside the work on every page by itself.
- Every work also has a description (`alt` in `evenings.js`) for guests who cannot see the picture: only what one sees, in a sentence or two, naming nobody. A new work needs one too.
- The earlier pages are closed, at the owner’s request: the entrance (`/gate`), the pages for collectors, artists and investors (`/for/…`), the first gallery with its wall, scan and work pages, and the first event page (`/event`), whose film and photographs of the hall now hang on the first evening’s own page. Their addresses lead to the new site. The files of the closed pages are still in `public/`, so a page can come back, and an update never deletes old files from the server, so the server hands out only what `OPEN` in `server.js` lists. Add a new folder in `public/`, or a new file directly in it (a proof file for Google, for example), to that list.
- An address that leads nowhere opens `site/nothing.html`: the evening’s lit wall with only a nail in it, and three ways back.
- The owner’s own page (`/admin`) wears the same clothes. Requests come first, each one a letter: who wrote, what they wish, the number to call, and a marbled edge while it is new. A letter that is marked stays where it is until the page is opened or looked at again, so the next one never slides under a finger. After a call or a WhatsApp message to a guest the letters stay as they were, with that guest still there to be marked, and a quiet line says when a new request has come. Whatever a stranger writes into a request, it is shown as plain words and never hides the others. The first gallery’s works, artists and numbers wait behind «گالری قدیمی». The page uses `site/style.css`, so look at it too after a change there, and give anything new in it a name the stylesheet does not have.

## Rules for copy
- Never invent facts: no made-up statistics, names, prices, dimensions, sales or event history. Unknown details show "on request" or are left out.
- Do not name or imitate other marketplaces. Do not disparage galleries.
- Guest, venue and artist privacy come first.
- Always the polite form (شما). Buttons invite, they never order or demand: «دعوت به شب بعدی», not «مرا دعوت کنید». The same thing has the same words everywhere: «گفت‌وگو در واتس‌اپ», «بازدید خصوصی», «دعوت به شب بعدی».
- Tone: calm, premium, concrete. Short sentences. Persian reads as written in Persian.
- Be honest about the technology: camera recognition depends on light, the QR marker is the reliable path, uploaded photos stay on the phone unless the visitor sends them.

## Technical shape
Zero-dependency Node server (`server.js`), static frontend in `public/`, JSON data in `DATA_DIR`. No build step. The site itself is `index.html`, `style.css`, `main.js` and `evenings.js` in `public/site/`, without libraries. Everything under `/site/i/`, `/site/v/` and `/site/lib/` is kept by browsers for a month, so a changed picture needs a new name. After adding pictures run `python3 tools/pictures.py public/site/i`, which makes the light copies and prints each picture’s shape and width for `evenings.js`.

“Close” stands where the menu’s button is, so a guest opens and closes at one place. The three layouts are the upright phone, the upright tablet (600 to 1199 wide) and the wide one, which a phone held sideways gets too; look at all three, in both languages, after a change to `style.css`. In a window under 360 wide, which is also what a guest gets who enlarges the page on a phone, the parts one reads grow and the pictures keep their composition.

The site has to work on phones that are a few years old: iPhones from iOS 15.4 and Chrome from version 101 were tested. `'use strict'` at the top of `main.js` must stay: without it Safari up to early 2024 stops at the first function, and the guest sees a page without its script.

Some guests tap twice. A second tap at the same place within 0.4 seconds is ignored, except on Next and Previous (`tap` in `main.js`, and the same in `admin.html`), so an automatic test has to wait that long between two taps at one place.

Most guests let the phone write their name and number. A field filled in that way keeps our colours (`:-webkit-autofill` in `style.css`), without the browser’s yellow or pale blue box. Enter on the phone’s keyboard goes to the next empty line first, and sends after the last one.
