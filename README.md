# Sister Friend Productions (mock-up)

A design mock-up for a small, family-run theatre production company: a landing page and two production pages.

Live at https://harmonicsystems.github.io/sister-friend/

## What is here

- `index.html`: landing page
- `the-sound-of-music.html`, `the-recipe.html`: production pages
- `assets/site.css`: three looks (Marquee, Playbill, Matinee) and the display options
- `assets/site.js`: the Display options panel; choices are saved in the browser

Plain HTML, CSS and JavaScript. No build step, no web fonts, no tracking.

## Comparing the looks

Open **Display options** at the top of any page, or link straight to a look:

- `?style=marquee`
- `?style=playbill`
- `?style=matinee`

## Display options

Text size (four steps), contrast (standard or high), a plain easy-to-read font, underlined links, and reduced motion. The site also follows the device's own contrast and motion settings on first visit.

## Still to fill in

Dashed boxes on the pages mark details that are placeholders. The pages carry `noindex` so the mock-up stays out of search results until the content is confirmed.

## Preview locally

```bash
python3 -m http.server 4186
```
