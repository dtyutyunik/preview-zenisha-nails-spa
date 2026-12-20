# Zenisha Nails Spa: concept preview site (v3)

A free one-page concept preview made by Dmitriy to show the owner of Zenisha Nails Spa (2486 Coney Island Ave, Brooklyn, NY 11223) what their own website could look like. It is not the official site and is not published. The page carries a visible "Concept preview" banner, a `noindex, nofollow` robots meta tag and a `robots.txt` that blocks all crawlers.

## Real facts used

Name, category (nail salon), address, phone (718) 382-8828, area (near Avenue U), hours (every day 10am to 8pm, from Google Maps on 2026-12-20), Google rating 4.6 from 71 reviews, map coordinates. The hero line ("long acrylic sets, French tips, gems and hand-painted nail art") comes from the kinds of work seen in the salon's own Google Maps photos. Nothing else is claimed as fact.

## Examples the owner must confirm or replace

- **Menu and prices**: every service and price in "The menu" is an example, and the section says so. Replace with the salon's real list.
- **Photos**: every photo is an Unsplash stock placeholder with a visible "Placeholder photo" label. None shows the real salon or its work. Swap in the salon's own photos (same file names in `assets/photos/` keep the layout).
- **Shade names** in the color painter are examples, not the salon's polish list. No brand names are used.
- **Review quotes**: none are shown. The real rating and count link to Google. Add quotes only with the salon's OK.
- **Booking**: every booking button is a `tel:` call link. If the salon uses Square, Setmore or similar, the "Call to book" buttons can point there instead.

## Design (v3)

- Palette from the salon's watermark and work photos: porcelain, powder and blush pinks, ruby `#8E1B3A`, cherry `#521426`, champagne gold accents.
- Type: Great Vibes for the script wordmark (like the salon's watermark), Cormorant Garamond for headings, Manrope for text. All have Cyrillic.
- Motif: every photo frame is an almond nail shape (round top, soft square bottom). The gold line lotus echoes the watermark logo.
- Sections: hero with Call and Directions, "Find your style" gallery, "Try your next set" painter, example menu, Google rating, visit (full-color Google map), closing footer. Mobile has a fixed Call / Directions bar.

## Signature piece: "Try your next set"

A real photo (`assets/photos/painter-hand.webp`, 1280 x 1600) of two hands with white nails. Each of the nine visible nails is an SVG path in the photo's own pixel space (`js/nails-data.js`). The outlines were traced by thresholding the light polish against skin and background, then smoothed, and the two thumbs were traced by hand on zoomed crops. The alignment was checked on 2x and 4x crops.

- **Color**: each nail path is filled with the chosen shade in `mix-blend-mode: multiply`, so the photo's own shading and the two glitter accent nails show through.
- **Glossy**: the photo's real highlights are pulled out with an SVG luminance filter and laid back on top in `screen` blend, plus one light sweep after each change.
- **Matte**: no highlights, and a thin flat veil of the color softens the texture.
- **French tip**: a sheer pink base, with the chosen shade on the tip. The tip is the nail minus an ellipse toward the cuticle, so the smile line dips at the sides.
- Swatches are a keyboard-friendly radio group (arrow keys). The photo loads only when the section is near. With reduced motion the colors switch with no sweep.

## Motion and libraries

- Lenis (smooth scroll) and GSAP with ScrollTrigger from jsDelivr, loaded lazily, only on desktop with a mouse, never with `prefers-reduced-motion`. They drive the gallery's nail-shaped mask reveals and a slow drift on the polish photo. The page works fully without them.
- The hero headline rises once on load. Gallery photos open in a `<dialog>` through a nail-shaped `clip-path`.
- No trackers, no forms, no analytics.

## Language

An EN / RU switch in the nav changes every visible text, button and label, and is remembered in the browser. **The Russian text was machine-written by Claude. A native speaker must check it before this goes live.**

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

`index.html`, `css/styles.css`, `js/main.js` (language, open now badge, painter, lightbox, lazy motion), `js/nails-data.js` (traced nail outlines), `assets/photos/*.webp` (compressed placeholders, about 420 KB in all), `assets/lotus.svg` (favicon), `robots.txt`.

## Photo credits (all Unsplash License, placeholders only)

| File | Shows | Photographer | Source |
|---|---|---|---|
| painter-hand.webp | Two hands with white nails | Alazar Kassahun | https://unsplash.com/photos/a-womans-hands-with-white-nail-polish-on-them-GV9_jUGReBo |
| hero-stiletto.webp, hero-stiletto-sm.webp | Metallic, jeweled stiletto nails | de Aura | https://unsplash.com/photos/womans-hands-with-metallic-and-jeweled-stiletto-nails-4aEkXAhkAVQ |
| navy-gold.webp | Navy, gold and white nail art | Ari Kurniawan | https://unsplash.com/photos/womans-hands-with-ornate-navy-gold-and-white-nails-v9agFscJCIE |
| nude-fur.webp | Light pink nails on white fur | Chelson Tamares | https://unsplash.com/photos/hand-with-light-pink-manicured-nails-vtQHwU4F13s |
| shelves.webp | Polish bottles on gold shelves | H&CO | https://unsplash.com/photos/nail-polish-bottles-on-gold-shelves-OpjlRo-31SI |
| pedicure.webp | Painted toenails | Konstantin Shmatov | https://unsplash.com/photos/a-pair-of-feet-with-painted-toenails-WBuwkanEPiM |
| at-the-desk.webp | Nails being done at a salon | Giorgio Trovato | https://unsplash.com/photos/a-woman-getting-her-nails-done-at-a-nail-salon-gb6gtiTZKB8 |
| pedicure-chair.webp | Pedicure station | Mayur Roxan | https://unsplash.com/photos/spa-room-with-black-leather-chair-op6jCTFHnuA |
| bottles-row.webp | Seven polish bottles | Annie Spratt | https://unsplash.com/photos/seven-nail-polish-bottles-MUVKrHNMvoQ |
