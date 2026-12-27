# Hooma Art: product and design context

register: brand

## What it is
Hooma Art sells valuable artworks through private, invitation-only evenings in architect-designed homes, joined by a website where every work has its own page. Persian first (RTL), with English. Market: Tehran.

## Who the site is for, in order
1. Artists deciding whether to consign work. The site's current job is to convince them.
2. Space owners and sponsors.
3. Buyers, once there is a catalog.

## Design direction
The front page (`public/site/`) is a painted world in teal, green and blue, set in Sahel.

- Landing page: a living room where night falls by itself within a few seconds of arriving (never tied to scrolling), with what Hooma Art is, the headline and a button on the first screen; then an eye that paints itself in colours mixed from the evening's works and looks at the cursor, then the latest evening. It impresses; the detail lives on the other pages. Keep it short: about six screens, footer included.
- Pages: evenings (the archive), one page per evening, for artists, host or sponsor, visit.
- Host or sponsor (`public/site/hosts.js`): a hall drawn by hand is painted into the real room, and the latest evening’s works light up in it. An evening’s `sponsor` in `evenings.js` fills the sponsor box.
- For artists (`public/site/line.js`): one brush line runs down the page, opens into the latest evening’s works, frames the artist’s own photo and becomes the line they sign on. Visitors can draw the first stroke themselves.
- The works change every month. Everything about an evening is data in `public/site/evenings.js`: add a new evening at the top of that list and the landing page, colours, eye and archive follow it. Its `show` and `curtain` choose which work suits each part of the site, so one painting is not repeated everywhere. The photographs of an evening are real: never put another work into them.
- Credit comes first. Every work in `evenings.js` should have its `artist`, and `titled:true` when `title` is the artist’s own title (or `Untitled`). Until then the page shows the work’s number and says that its artist and title are being confirmed. Never credit a work by guessing.
- Motion is calm, and is switched off for reduced-motion users. Without WebGL a still painting of the eye is shown.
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
