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

`index.html`, `styles.css` (page styles), `tokens.css` and `base.css` (design tokens and base rules), `main.js` (language switch, today's hours, open/closed badge), `robots.txt`. No build step, no frameworks. Fonts: Newsreader and Hanken Grotesk from Google Fonts.
