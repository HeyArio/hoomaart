# Hooma Art: product and design context

register: brand

## What it is
Hooma Art sells valuable artworks through private, invitation-only evenings in architect-designed homes, joined by a website where every work has its own page. Persian first (RTL), with English. Market: Tehran.

## Who the site is for, in order
1. Artists deciding whether to consign work. The site's current job is to convince them.
2. Space owners and sponsors.
3. Buyers, once there is a catalog.

## Design direction
The site (`public/site/`) is a quiet exhibition room for collectors, not a painted world. Grey-white walls, near-black evening scenes, deep petrol as the only accent; the works are the only strong colour. Set in Sahel throughout, at the owner’s request: do not change the font. Headlines are bold but modest in size.

- No paint effects, torn edges, drawn lines, badges or decorative frames. A work is shown as photographed, with a soft shadow and a museum label beside it: artist, title, medium, year, size, collection.
- One special moment only: night falls in the living room on the landing page within a few seconds of arriving (never tied to scrolling) and one work stays lit. The room is muted so the work keeps its own colours.
- Actions are plain text links with a thin line. The filled petrol button is kept for sending a form or opening WhatsApp.
- Pages: evenings (the archive), one page per evening, for artists, host or sponsor, and visit. `#invitation` is the visit page asking for an invitation, without the choice of a work. Each work has its own address, such as `#evening-first/shore`.
- Keep the landing page short: about six screens, footer included.
- The works change every month. Everything about an evening is data in `public/site/evenings.js`: add a new evening at the top of that list and the landing page and archive follow it. Its `show` chooses the work in the living room (`home`) and the three below it (`row`). The photographs of an evening are real: never put another work into them.
- Credit comes first. Every work in `evenings.js` should have its `artist`, and `titled:true` when `title` is the artist’s own title (or `Untitled`). Until then the page shows the work’s number and says that its artist and title are being confirmed. Never credit a work by guessing.
- Motion is calm, and is switched off for reduced-motion users.
- The first event page stays at `/event`. The gallery, wall and scan pages keep their earlier dark viewing-room style.

## Rules for copy
- Never invent facts: no made-up statistics, names, prices, dimensions, sales or event history. Unknown details show "on request" or are left out.
- Do not name or imitate other marketplaces. Do not disparage galleries.
- Guest, venue and artist privacy come first.
- Always the polite form (شما). Buttons invite, they never order or demand: «درخواست دعوت», not «مرا دعوت کنید».
- Tone: calm, premium, concrete. Short sentences. Persian reads as written in Persian.
- Be honest about the technology: camera recognition depends on light, the QR marker is the reliable path, uploaded photos stay on the phone unless the visitor sends them.

## Technical shape
Zero-dependency Node server (`server.js`), static frontend in `public/`, JSON data in `DATA_DIR`. No build step.
