# Zenisha Nails Spa: concept preview site

A free one-page concept preview made by Dmitriy to show the owner of Zenisha Nails Spa (2486 Coney Island Ave, Brooklyn, NY 11223) what their own website could look like. It is not the official site and is not published. The page carries a visible "Concept preview" banner, a `noindex, nofollow` robots meta tag and a `robots.txt` that blocks all crawlers.

## Real facts used

Name, category (nail salon), address, phone (718) 382-8828, neighborhood (Sheepshead Bay / Homecrest, near Avenue U), hours (every day 10am to 8pm, from Google Maps on 2026-12-20), Google rating 4.6 from 71 reviews, map coordinates. Nothing else was invented.

## Placeholders the owner must fill

Every dashed box on the page needs real information from the owner:

- **Book online**: the button goes nowhere (`href="#"`). Connect it to Square Appointments, Setmore or the booking app the salon uses, with text reminders.
- **First-visit offer**: the owner decides the offer, or the block is removed.
- **Services and prices**: the rows are labeled examples. Replace with the real service list, times and prices.
- **Gallery**: five photo slots for the salon's own photos of nail work and the salon. Fill a slot by adding an `<img>` inside the `data-slot` box, or call `window.hallmarkSlots({ "work-1": "photos/one.jpg" })`.
- **Instagram strip**: add the salon's handle and link, or an embed of the feed.
- **Review cards**: three placeholder cards. Paste the owner's chosen Google reviews (with permission) or remove them. The "Read all 71 reviews on Google" link is real.
- The six polish strips in the hero are an illustration. Their colors are examples, not the salon's shade list.

## Creative pieces (v2)

- **Try a color (signature piece, hero).** An SVG illustration of a hand with five nails. The polish-strip fan is the swatch set: click or tab to a strip (each is a button named "Example: Rose", "Example: Berry" and so on) and the nails paint in with a brush-stroke reveal. A finish switch changes the look: glossy (highlight streak), matte (soft veil, no shine) or french tip (color only on a smile-line tip). It is labeled "Illustration. Bring your idea and we'll match it." No polish brand names are used. The color names are examples, not the salon's real shade list. With reduced motion the hand shows painted at once, and with scripting off it shows painted in Rose.
- **Number odometer.** The 4.6 rating and the 71 review count in the reviews section roll into place once when they scroll into view (skipped with reduced motion).
- **Carousel depth.** The gallery placeholder tiles are a sideways scroll-snap carousel with Previous and Next buttons. The centered tile stays sharp; side tiles shrink, fade and blur slightly.
- **Checkmark draw.** The placeholder "Book a time" button draws a circle and tick and shows "Example only. Your booking app opens here." instead of going anywhere.

All new labels have Russian versions (switch, finish names, color names, status text, aria labels). They are short and machine-written too.

## Language

An English / Русский switch in the top bar changes the key labels (buttons, section titles, hours, open/closed badge). English shows when scripting is off. The choice is remembered in the browser. **The Russian text was machine-written and must be checked by a native speaker before this goes live.** Placeholder notes stay in English because they are for the owner, not visitors.

## Preview locally

Open `index.html` in a browser, or run a small server in this folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy on GitHub Pages (later, only if the owner buys)

1. Replace every placeholder with real content and remove the concept banner.
2. Remove the `robots` meta tag and change `robots.txt` to allow crawling.
3. Push this folder to a GitHub repo, then in Settings > Pages pick the `main` branch and the root folder.
4. Point the salon's domain at GitHub Pages and add a canonical link tag.

## Files

`index.html`, `styles.css` (page styles), `tokens.css` and `base.css` (design tokens and base rules), `main.js` (language switch, today's hours, open/closed badge, the color painter, odometer, carousel depth, booking checkmark), `robots.txt`. No build step, no frameworks. Fonts: Newsreader and Hanken Grotesk from Google Fonts.
