# خطة | Khuta

Site for **خطة (Khuta)**, a brand and marketing agency. Arabic first and RTL, with a
clean English switch. Near-black with a green glow, editorial layout.

Static front end (no build step, no framework, no runtime dependencies) plus an
Express router and Mongoose models in `server/` for the shared Node service.

Depth comes from layered photography: two frames in the hero that tilt to the
pointer on a mouse and drift on scroll, all with CSS transforms. No WebGL, no 3D
engine, nothing to download before the first paint. Reduced-motion and
coarse-pointer devices get the still composition.

Photography is Pexels, self-hosted, in AVIF/WebP/JPEG at two widths, with the
full credits in `IMAGES.md`. Fonts are self-hosted and subset to Arabic plus
basic Latin.

## Run it

```bash
python3 -m http.server 8080     # then open http://localhost:8080
```

## Layout

```
index.html                    markup + Arabic copy
config.js                     API_BASE (empty string = bundled content only)
assets/css/fonts.css          self-hosted woff2 (Tajawal, IBM Plex Sans Arabic, Space Grotesk)
assets/css/style.css          all styling
assets/js/data.js             services, work, process, stats, quotes, budgets + English dictionary
assets/js/api.js              data layer: API reads, contact write, offline queue
assets/js/app.js              rendering, i18n, motion, modal, form
assets/img/                   logo mark, favicon, icons, og image
assets/img/photos/            real photography, two widths x AVIF/WebP/JPEG (see IMAGES.md)
server/khuta.js               Express router + Mongoose models (deliverable for the API)
server/INTEGRATION.md         how to mount it
```

## Content

All copy is in `assets/js/data.js`, Arabic and English side by side, so nothing has to be
translated twice. The English strings for the static markup sit in the `en` object at the
bottom of the same file.

Work cases are placeholder case studies with plausible numbers; replace them with real
projects before the site goes to a client. Contact details (`hello@khuta.agency`,
New Cairo) are placeholders too.

## Back end

`server/khuta.js` exports Mongoose models (`Service`, `Project`, `Message`, `Subscriber`)
and an Express router:

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/services` | active services, ordered |
| GET | `/work` | published projects, `?category=identity\|campaign\|digital\|content` |
| GET | `/work/:slug` | one project |
| GET | `/stats` | counts |
| POST | `/contact` | validated, honeypot, 6 per IP per 10 min, returns `{message:{ref}}` |
| GET | `/contact/:ref` | status by reference |
| POST | `/subscribe` | newsletter |
| admin | `/messages`, `/messages/:id`, `/subscribers`, `/services`, `/work` | JWT roles when mounted through the shared builder, otherwise `x-admin-token` |

The front end expects `https://<service>.onrender.com/api/khuta`; set it in `config.js`.

If the API is asleep or unreachable the site still works: reads fall back to
`assets/js/data.js`, and a contact request is stored on the device, retried when the
connection returns, and the visitor is told that plainly instead of being shown a
fake success.

## Motion

Scroll reveals (IntersectionObserver), a CSS 3D brand cube in the hero with pointer
parallax, a scroll-driven process line, animated counters, marquee, hover spotlights.
Everything is transform/opacity only, no libraries, and `prefers-reduced-motion` turns
it all off.

## Accessibility

Skip link, visible focus rings, keyboard-operable work cards and a native `<dialog>`,
labelled form fields with inline errors, `aria-live` status messages, RTL/LTR handled
with logical CSS properties.

## Deploy

GitHub Pages from the `gh-pages` branch, root folder. `.nojekyll` is included so the
`assets/` folder is served as-is.
