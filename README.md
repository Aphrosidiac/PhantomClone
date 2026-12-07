# FF Grid

The FF Dev Studio portfolio as an infinite, draggable WebGL work grid seen through a barrel lens —
FF Dev Studio's own work, words and identity.

- **Stack:** Vite (static SPA) · three.js · GSAP · vanilla JS/CSS — no framework
- **Routes:** `/` work grid (+ list view, filters) · `/projects/:slug` ×17 · `/about` · `/about/approach` · `/pricing` · `/faq` · `/privacy` · `/cookies` · `/contact` (overlay) · 404
- **Brand:** `//FF` mark, Instrument Sans, Ink / Bone / Graphite with Signal Lime as a sparse accent — from the FF brand kit

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3175
npm run build      # → dist/: vite build + per-route prerender, sitemap, robots, llms.txt
npm run preview    # serve dist/ on :3176
```

Requires Node 20+. WebGL2 is required for the grid; browsers without it are sent straight to the list view.

## What's on the site

| Surface | What it does |
|---|---|
| **Work grid** (`/`) | 11×11 wrapping plane of project tiles; drag with inertia, press to zoom out, hover to light a tile, click to open. Arrow keys pan, **Tab** walks tiles centre-out, **Enter** opens. Trackpad / wheel pans. Pointer parallax. Barrel lens + vignette. |
| **List view** | Toggle bottom-left. Every project grouped by year with zone / feature pills and client. |
| **Filter** | Bottom-right. Zone (single), Feature, Stack, Client (multi, AND across groups). Drives grid and list together; state lives in the URL, e.g. `/?zone=study&feature=webgl&view=list`. |
| **Project pages** | Giant title, zone/year, live link, cover, statement, about, facts (client / type / role / reference), screens, features + stack, three related projects. |
| **Cover sticker** | Hai Awan's cover carries a holo //FF sticker: peel it, carry it, throw it, drop it on the page — its back pitches "→ make mine sticky", which opens contact. See [docs/STICKER.md](docs/STICKER.md). |
| **About** | Studio tab (hero, zones, clients strip with each brand's own logo, the studio, the team) and Approach tab (nine-step process, what every build includes). |
| **Pricing** | The three estimating bands as panels, managed-care plans as rows and terms, laid out on About's row system. Transcribed from FF's `SERVICE_ARCHITECTURE.md`, never invented. |
| **Contact** | Overlay from "Let's Talk" or `/contact`. A 7-question brief form; Submit delivers it through `/api/brief` (email to the studio + an FF Ops lead), and falls back to pre-filled **email / WhatsApp** buttons only when delivery fails — see [docs/BRIEF.md](docs/BRIEF.md). |
| **Header** | Mark, sound toggle (currently disabled: hidden, see `SOUND_AVAILABLE` in `src/sound.js`), studio line, Kuala Terengganu clock + the visitor's own time, Let's Talk. |

## Project layout

```
index.html            shell: header, bottom nav, list view, filter panel, contact + loader containers
src/
  main.js             router (History API), list view, filter + URL sync, contact overlay/form, clocks, boot
  grid.js             WorkGrid — the WebGL engine (atlases, shaders, input, lens pass)
  pages.js            HTML templates: project, about, pricing, 404, home SEO block
  seo.js              per-route title, meta, canonical, share cards, JSON-LD (prerender + router)
  data.js             the content model: projects, zones, filters, pricing, FAQ, contact
  analytics.js        PostHog (lazy chunk, consent-aware) + track() — see docs/ANALYTICS.md
  consent.js          the cookie banner and "Cookie settings"
  legal.js            /privacy and /cookies content — must match the code
  sound.js            Web Audio UI sounds (lazy-loaded on first enable; disabled for now by SOUND_AVAILABLE)
  style.css           tokens + every component, desktop and phone
  fx/peel.js          the cover sticker (peel, carry, throw, light) — lazy-loaded only where a .sticker exists
public/
  media/<slug>/       tile.jpg (grid) + s-*.webp (project page, from tools/shots.mjs) per project
  fonts/              Instrument Sans (variable, subset) + DM Mono — both SIL OFL
  sounds/             UI sounds
  ff-*.svg, og.jpg    brand marks, favicon, social image; logo.png + touch icons + site.webmanifest
  brand/              client logos for the About strip (kit files + rendered lockups)
  _headers            Cloudflare Pages cache + security headers
tools/                verification instruments (Playwright captures + in-page GPU probes, sticker-probe.mjs); seo-assets.mjs
                      (share cards, icons) and client-logos.mjs (About strip lockups)
scripts/prerender.mjs static HTML per route + sitemap.xml, robots.txt, llms.txt (runs in npm run build)
scripts/deploy.sh     Cloudflare Pages direct upload
docs/                 architecture, content guide, SEO, sticker, verification, QA log
```

## Documentation

| Doc | For |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the grid engine, router, overlays and styling fit together; every tuned constant and why |
| [docs/CONTENT.md](docs/CONTENT.md) | Adding or editing a project, pricing, copy, filters, sounds |
| [docs/STICKER.md](docs/STICKER.md) | The cover sticker: behaviour, the maths of each phase (peel, pop, carry, throw, land), light model, tuning knobs, traps, probe results |
| [docs/SEO.md](docs/SEO.md) | Prerendered routes, meta and JSON-LD per route, URLs and status codes, sitemap, what to redo when content changes |
| [docs/VERIFICATION.md](docs/VERIFICATION.md) | The instruments in `tools/`, how to run them, and the recorded results |
| [docs/qa-log.md](docs/qa-log.md) | What was checked, how, and what it caught |

## Deploy

**Live at [ffdev.studio](https://ffdev.studio)** (since 2026-09-26). "FF Phantom" / `ff-phantom` is the
site's codename. Static output, one HTML file per route (`about.html` is served at `/about`, and so on);
unknown paths get `404.html` with a 404 status, and the previous site's `/<slug>` project URLs 301 to
`/projects/<slug>`. `www.ffdev.studio` 301s to `ffdev.studio` via `functions/_middleware.js`
(limited to page routes by `public/_routes.json`).

```bash
npm run deploy:live                     # ffdev.studio — Cloudflare Pages project "ffdevstudio", production
FF_BRANCH=preview npm run deploy:live   # preview alias, production untouched
npm run deploy                          # the codename copy at ff-phantom.pages.dev
```

`scripts/deploy.sh` reads `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` from `~/Desktop/dev/ffdevstudio/.env`
(override with `FF_ENV=/path/.env`). Pushing to GitHub deploys nothing — push and deploy are separate acts.
The previous site (Meridian, `ff-portfolio`) deploys to the same Pages project and now refuses production
unless `FF_DEPLOY_OLD_SITE=1`. Rollback: promote an earlier deployment in the Pages dashboard; the last
Meridian production deployment is `c1a36447`.

## Accessibility & motion

- Every project is also a real link: a screen-reader list sits behind the canvas, and the list view is a full alternative.
- The grid is focusable (`role="application"`); Tab moves tile to tile with a live-region announcement.
- `prefers-reduced-motion` removes tweens, inertia animation and entrance animations; content never depends on an animation to become visible.
- Focus is visible everywhere (Signal Lime ring); the contact overlay traps focus and Escape closes it.

## Credits

- **Fonts:** [Instrument Sans](https://github.com/Instrument/instrument-sans) (SIL OFL 1.1, licence in `public/fonts/`), [DM Mono](https://fonts.google.com/specimen/DM+Mono) (SIL OFL 1.1).
- **Work, copy, imagery, brand:** FF Dev Studio — [ffdev.studio](https://ffdev.studio) · hello@ffdev.studio
