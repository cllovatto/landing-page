# Clayton Lovatto — landing page

A static, bilingual (EN/PT) personal page. No build step and no dependencies: open `index.html` or serve the folder.

```sh
python3 -m http.server 8080   # then http://localhost:8080
```

The header's two round buttons switch language and theme (after PRS: the code or sun/moon turns into the other). Both choices are remembered; until the theme button is pressed the page follows the system setting. Useful URL parameters: `?lang=en|pt` and `?theme=light|dark`.

## Editing

| What | Where |
| --- | --- |
| Email, phone (WhatsApp), photo path, LinkedIn, CV files | `config.js` (shared by the site and the CV) |
| Interface copy (both languages), stats tiles | `UI` in `app.js` |
| CV content (summary, experience, education) | `data/cv-en.json`, `data/cv-pt.json`, then run the scripts below |
| Skills matrix (areas, levels 1–2 = surface knowledge / working knowledge); also the CV's skills section | `skills.js` |
| Headshot | a square image at `assets/photo.jpg`, metadata stripped (the initials show if it is missing) |
| Background line art | `LINE_ART` in `app.js` |

Regenerate `content.js` after changing the CV JSON:

```sh
python3 scripts/build-content.py
```

The CV never names the client; keep it that way in any copy added to the page.

## CV PDFs

`assets/cv/Clayton-Lovatto-Resume.pdf` (English) and `assets/cv/Clayton-Lovatto-CV.pdf` (Portuguese) are printed from `cv.html` (same data, A4, no company template). The CV's skills section is built from `skills.js`, so it always matches the page's skills matrix. After changing the CV JSON, `skills.js` or `config.js`:

```sh
python3 scripts/build-content.py   # if data/*.json changed
node scripts/build-cv.mjs          # needs Chrome; set CHROME=/path/to/chrome if it is elsewhere
```

You don't have to run these before pushing: the **Build CV** GitHub Action (`.github/workflows/build-cv.yml`) runs both whenever `data/`, `cv.*`, `config.js`, `skills.js` or `scripts/` change on `main`, fails if a CV grows past two pages, and commits the rebuilt `content.js` and PDFs back to `main`. Pull after it runs. It can also be started by hand from the Actions tab. The runner has no San Francisco, so its PDFs are set in Inter; local Mac builds stay in San Francisco. The site itself has no build step: Cloudflare Pages only needs to serve the repo as is.

Preview the source at `cv.html?lang=en` or `cv.html?lang=pt`. The PDFs are tagged with a document outline, and the text layer reads in order for ATS parsers. Keep `position` off anything in the CV's flow: Chrome writes positioned elements to the PDF after the rest, which scrambles the reading order.

## Design notes

Built against [emilkowalski/skills](https://github.com/emilkowalski/skills) and a single accent colour, selected separately for light and dark:

- **Motion:** one choreographed hero entrance per visit (name leads, support follows with shrinking delays, decoration only fades). No count-ups. Skill cards arrive like the PRS summary (fade up 8px, 300ms, staggered 70ms per column), once on first view and again on each depth-filter change (one depth at a time). The skills search (accent-insensitive, both languages, area titles too; Esc clears) narrows without replaying motion, since typing is too frequent for it. Experience cards swipe in from the right as each scrolls into view, once. The floating back-to-top button appears as soon as the page leaves the top. A language switch fades the content out (140ms) and brings the new text in with the PRS area entrance (from 5px above, 380ms); reduced motion swaps in place.
- **Line art** (after psi-site): thin accent lines draw in once per section, then sway; scrolling adds a little wind; a mask keeps them out from under text. Reduced motion shows them still; print and forced colours hide them.
- **Feedback:** `scale(0.97)` on press, custom `ease-out` curves, hover gated behind `(hover: hover) and (pointer: fine)`.
- **Mobile:** `viewport-fit=cover` + safe areas, per-scheme `theme-color`, no tap highlight, `touch-action: manipulation`, no long-press selection on controls.
- **Accessibility:** reduced motion collapses the entrance to a fade, reduced transparency makes the header solid, `prefers-contrast` and `forced-colors` are handled.
