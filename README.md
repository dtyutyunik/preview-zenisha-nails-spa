# Zenisha Nails Spa: concept preview site (v3, fix round)

The 2026-12-20 blind A/B review picked GPT's v3 layout. This repo now carries that layout plus the fix list: Claude's traced nail masks and real-highlight painter, an arched services photo, a full-color map with a visible pin, and a burgundy closing footer. Claude's earlier v3 stays in git history.

A free one-page concept preview made by Dmitriy to show the owner of Zenisha Nails Spa (2486 Coney Island Ave, Brooklyn, NY 11223) what their own website could look like. It is not the official site and is not published. The page carries a visible "Concept preview" banner, a `noindex, nofollow` robots meta tag and a `robots.txt` that blocks all crawlers.

## Real facts used

Name, category (nail salon), address, phone (718) 382-8828, area (near Avenue U), hours (every day 10am to 8pm, from Google Maps on 2026-12-20), Google rating 4.6 from 71 reviews, map coordinates. The hero line is phrased as "Ask about acrylic sets, chrome, rhinestones and hand-painted nail art", since these are only the kinds of work seen in the salon's Google Maps photos. Nothing else is claimed as fact.

## Examples the owner must confirm or replace

- **Services**: the list is an example and has no prices or times; it tells visitors to ask in the salon. Replace with the salon's real list.
- **Photos**: every photo is an Unsplash stock placeholder with a visible "Placeholder photo" label. None shows the real salon or its work. Swap in the salon's own photos (same file names in `assets/photos/` keep the layout).
- **Shade names** in the color painter are examples, not the salon's polish list. No brand names are used.
- **Review quotes**: none are shown. The real rating and count link to Google. Add quotes only with the salon's OK.
- **Booking**: every booking button is a `tel:` call link. If the salon uses Square, Setmore or similar, the "Call to book" buttons can point there instead.

## Design

- Palette: ruby `#8E1B3A`, blush, warm white, burgundy `#521426`, champagne gold. Type: Great Vibes wordmark, Cormorant Garamond headings, Manrope text.
- Sections: hero with photo carousel, "Find your style" gallery (example styles), "Try a shade" painter, services (arched photo), Google rating, visit (map + directions + call), burgundy footer. Mobile has a fixed Call / Directions dock.

## "Try a shade" painter

The photo (`assets/hand-white-nails-recolor.jpg`) is an SVG `<image>` with a plain `href`, so it shows with no JS or animation. Nine nail outlines traced on that photo (in `main.js`, 1280 x 1600 space) are filled with the shade in `multiply`; the photo's own highlights are pulled out with a luminance filter and laid back in `screen`, so the gloss is the real reflections. Matte drops the highlights and adds a thin veil; French keeps a sheer base with the shade on the tip. "Save look" redraws the same layers on a canvas (needs http, not file://).

## Motion

Optional Lenis + GSAP from jsDelivr on desktop only, skipped with reduced motion. The page works fully without them.

## Language

An EN / RU switch in the nav changes every visible text, button and label.  **The Russian text was machine-written by AI. A native speaker must check it before this goes live.**

## Preview locally

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy on GitHub Pages (later, only if the owner buys)

1. Replace every placeholder and example with real content, and remove the concept banner.
2. Remove the `robots` meta tag and change `robots.txt` to allow crawling.
3. Push this folder to a GitHub repo, then in Settings > Pages pick the `main` branch and the root folder.
4. Point the salon's domain at GitHub Pages and add a canonical link tag.

## Files

`index.html`, `styles.css`, `main.js`, `assets/*.jpg` (Unsplash placeholders, see `assets/CREDITS.md`), `assets/lotus.svg` (favicon), `robots.txt`.

## Photo credits (all Unsplash License, placeholders only)

| File | Shows | Photographer | Source |
|---|---|---|---|
| hand-white-nails-recolor.jpg | Two hands with white nails | Alazar Kassahun | https://unsplash.com/photos/a-womans-hands-with-white-nail-polish-on-them-GV9_jUGReBo |
| jeweled-stiletto-nails.jpg | Metallic, jeweled stiletto nails | de Aura | https://unsplash.com/photos/womans-hands-with-metallic-and-jeweled-stiletto-nails-4aEkXAhkAVQ |
| ornate-navy-gold-nails.jpg | Navy, gold and white nail art | Ari Kurniawan | https://unsplash.com/photos/womans-hands-with-ornate-navy-gold-and-white-nails-v9agFscJCIE |
| hand-pink-nails-recolor.jpg | Light pink nails on white fur | Chelson Tamares | https://unsplash.com/photos/hand-with-light-pink-manicured-nails-vtQHwU4F13s |
| polish-bottles-shelves.jpg | Polish bottles on gold shelves | H&CO | https://unsplash.com/photos/nail-polish-bottles-on-gold-shelves-OpjlRo-31SI |
| pedicure-toenails.jpg | Painted toenails | Konstantin Shmatov | https://unsplash.com/photos/a-pair-of-feet-with-painted-toenails-WBuwkanEPiM |
| manicure-at-salon.jpg | Nails being done at a salon | Giorgio Trovato | https://unsplash.com/photos/a-woman-getting-her-nails-done-at-a-nail-salon-gb6gtiTZKB8 |
| pedicure-station.jpg (not shown) | Pedicure station | Mayur Roxan | https://unsplash.com/photos/spa-room-with-black-leather-chair-op6jCTFHnuA |
| polish-bottles-row.jpg (not shown) | Seven polish bottles | Annie Spratt | https://unsplash.com/photos/seven-nail-polish-bottles-MUVKrHNMvoQ |
