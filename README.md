# Scenic Stroll — Central demo

A static, phone-first web app for the Techathon+ 2027 pitch: **open the app for the route, stay for the stories.**
Walkers collect knowledge pins in Central Hong Kong by walking past them, read each story later at their own level,
answer a quick check to earn a badge and points, and redeem points for offers at museums near the pins.

This replaces the earlier hackathon code in this repository (the team's original code is in
Scenic-Stroll/scenic-stroll and in this repository's history).

## What's in it

| Screen | What it shows |
|---|---|
| Join | Reading as primary / secondary / university / public; under-18 safety mode; location consent |
| Map | Search a place (Lands Department Location Search API) and get a walking route (Lands Department 3D Pedestrian Route Search: shortest or step-free, direct or via nearby pins) that lists the knowledge pins on the way; OpenStreetMap (Photon, OSRM) is the fallback if the Lands Department services do not answer; Lands Department map of Central, 26 pins, category filters, GPS collection within each pin's radius (30–50 m), **Demo walk** and "Demo: I'm here" for judges who are not in Central |
| Collection | To finish / Finished / All pins |
| Story | Child, teen and adult versions, sources, labels (expert summary / AI-written for review / sample) |
| Quick check | 1–2 questions; pass → badge + points; retry with no penalty |
| Rewards | Points (badges + estimated steps, capped per day), badges, museum offers (examples, not agreed) with a single-use QR code |
| More | How it works (AI in the system), add a pin as a researcher (live OpenAlex search), review queue, course-mode pin trails with a share QR, settings |

Everything runs in the browser. Progress is kept on the phone (localStorage); there is no server or account.

## Content

- `src/data/pins.ts` — titles, places, expert summaries (= adult version) and sources for 26 pins, from
  *Scenic Stroll — Central Hong Kong Knowledge Pins (review copy)* (5 Dec 2026). Points are approximate
  (OpenStreetMap search). Sources marked "exact page to be added" link to the organisation's home page.
- `src/data/versions-a.ts`, `versions-b.ts` — child and teen versions and quick-check questions,
  **AI-written drafts for review**, using only facts from each summary.
- All pins are shown as **sample content**: the texts have not had a final fact check.
- `src/lib/rules.ts` — points and collection rules (**example values**).

## Run and publish

```bash
npm install
npm run dev        # local preview
npm run build      # static site in dist/
```

GitHub Pages: `.github/workflows/pages.yml` builds and publishes on every push to `main` once
**Settings → Pages → Source: GitHub Actions** is set. On a free GitHub plan the repository must be public.
Any static host works too (Netlify, Vercel, Cloudflare Pages): publish the `dist/` folder.

## Map credit

Map from Lands Department (LandsD Map API via CSDI, domain `mapapi.hkmapservice.gov.hk`). The terms also ask
for the Lands Department logo on the map face — still to add.
