# A Little Box of Love 💌 — Interactive Pink Scrapbook (REDESIGNED)
A handmade-scrapbook birthday website: HTML + CSS + vanilla JavaScript. No frameworks, no backend, no API keys.

## Run it
- **Easiest:** double-click `index.html`.
- **Local server (optional):** in this folder run `python3 -m http.server 8000` → http://localhost:8000
- **Put it online:** upload the whole folder to any static host (GitHub Pages / Netlify / Cloudflare Pages) and send her the link.

## The experience
Envelope (wax seal breaks → 3D flap → letter slides out) → **PIN lock (1412)** → one continuous scrapbook you scroll through:
Birthday party (bunting, candles, balloons, wish, party mode) → **Polaroid memories** (Photo Wall · Polaroid Stack · Memory Board · Swipe, plus a drawing timeline) →
**Open-When letters** → 10 flip cards → draggable love notes → **Memory Jar** → gift box → scratch card → **Our Little Universe** (tap the stars) → **Photo Booth** → bucket list → typewriter love letter → **final heart explosion**.
A vintage vinyl + cassette music player floats in the corner (it never autoplays before a tap and keeps playing between pages).

## Where everything is
| File | What it controls |
|---|---|
| `js/config.js` | ALL text, name, PIN, photos, letters, notes, music, on/off switches, animation intensity |
| `css/theme.css` | Colors, fonts, corners, shadows |
| `css/animations.css` | Animation speeds + all keyframes + reduced-motion rules |
| `css/style.css`, `css/scrapbook.css`, `css/responsive.css` | Layout, Polaroid/gallery styling, breakpoints |
| `js/main.js` | Engine (scroll reveals, particles, modals, sound effects) — no need to edit |
| `js/scenes.js`, `js/gallery.js`, `js/features.js`, `js/music.js` | The pages |
| `assets/` | Your photos and music (see `assets/README.txt`) |

👉 **Read `CUSTOMIZATION.md` for step-by-step instructions.**

## Notes
- The PIN is a decorative lock (client-side only), not real security.
- Fonts (Mali / Itim / Charmonman) load from Google Fonts when online; offline it falls back to system Thai fonts.
- Photos: JPG / JPEG / PNG / WebP work. A wrong path shows a cute placeholder instead of a broken image.
- Music: MP3 recommended. Browsers block autoplay, so it starts when she unlocks (that tap counts) or taps ▶. A missing file shows a friendly message and never breaks the page.
- Sound effects are tiny synthesized chimes (no files) and stay silent until her first tap; toggle with the 🔔 button in the player or `features.sfx`.
- On low-power phones the site automatically reduces particles. "Reduce motion" on the device switches everything to a calm version.
- Her bucket-list ticks are remembered in her own browser.
