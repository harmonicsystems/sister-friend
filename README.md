# Sister Friend Productions (mock-up)

A design mock-up for a small, family-run theater production company: a landing page and two production pages.

Live at https://harmonicsystems.github.io/sister-friend/

## What is here

- `index.html`: landing page
- `the-sound-of-music.html`, `the-recipe.html`: production pages
- `assets/site.css`: the Spotlight theme in five palettes (Midnight, Evergreen, Aubergine, Garnet, Charcoal), each with a light and a dark side, and the display options
- `assets/site.js`: the Display options panel; choices are saved in the browser
- `assets/share/`: link-preview images (the thumbnail shown when a link is texted), one per page, each an SVG source and its rendered PNG
- `assets/favicon.svg`, `assets/apple-touch-icon.png`: browser-tab and home-screen icons
- `tools/render-share-images.sh`: re-renders the PNGs from the SVGs with headless Chrome

Plain HTML, CSS and JavaScript. No build step, no web fonts, no tracking.

## Comparing the palettes

Open **Display options** at the top of any page, or link straight to a palette and a mode:

- `?palette=midnight` blue and apricot gold (the default)
- `?palette=evergreen` ink green and brass
- `?palette=aubergine` plum and gold
- `?palette=garnet` curtain red and gold
- `?palette=charcoal` black and champagne

Add `&mode=light`, `&mode=dark` or `&mode=auto` (match the device, the default), for example `?palette=evergreen&mode=dark`.

## Display options

Palette; light, dark or match device; text size (four steps); contrast (standard or high), a plain easy-to-read font, underlined links, and reduced motion. The site also follows the device's own light or dark, contrast and motion settings on first visit.

## Link previews

Each page names its own preview image in `og:image`. Those addresses are absolute, so they need updating if the site moves to another domain. Messaging apps cache previews per link; adding something like `?v=2` to the link makes them fetch a fresh one.

## Still to fill in

Dashed boxes on the pages mark details that are placeholders. The pages carry `noindex` so the mock-up stays out of search results until the content is confirmed.

## Preview locally

```bash
python3 -m http.server 4186
```
