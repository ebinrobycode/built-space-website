# Built Space — studio website

Marketing site for **Built Space**, an architecture and interior design studio.
Single page, no build step, no dependencies: open `index.html` and it runs.

**Live:** https://ebinrobycode.github.io/built-space-website/

---

## What's here

```
index.html      the whole page — nav, hero, studio, services, work, process, contact
css/style.css   all styling, including the responsive and reduced-motion rules
js/main.js      scroll, cursor, marquee, parallax and the horizontal work rail
assets/         favicon, logo, OG cover
assets/web/     hero and section photography (webp)
assets/photos/  project photography (webp)
```

## The page

A dark, cinematic scroll. Sections in order:

| Anchor | Section |
| --- | --- |
| `#top` | Full-screen photographic hero |
| `#studio` | Studio statement |
| `#services` | What the studio does |
| `#work` | Projects, on a rail that scrolls sideways as you scroll down |
| `#process` | How a project runs |
| `#contact` | Enquiry form and details |

Built on a preloader, a custom cursor, a film-grain overlay and a scroll-progress
bar, with Space Grotesk from Google Fonts over an oversized Didone headline.

## Running it

Any static host, or locally:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` straight off disk works
too — nothing here needs a server.

## Notes

- **The contact form doesn't send anything.** It's handled in
  `js/main.js` (section 14): it cancels the submit and shows a confirmation
  message. Wiring it to Formspree, Netlify Forms or a mail endpoint is a
  one-function change.
- **Motion is heavy by design.** The horizontal work rail is disabled below
  860px, where the projects stack vertically instead.
- Photography and the Built Space name and mark belong to the studio; the code
  is here as a portfolio piece, not as a template to reuse.
