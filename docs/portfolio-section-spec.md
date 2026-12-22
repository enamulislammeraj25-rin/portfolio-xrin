# Portfolio section: handoff

`/portfolio/` shows every kind of work, research or not. It is its own place: own header, own typeface (Mona Sans) and own stylesheet (`src/styles/portfolio.css`). It shares only the background colour `rgb(3,12,13)` and the gold `#e9b86a` with the main site.

## Parts

| Part | File | What it does |
|---|---|---|
| Opening | `src/components/Billboard.astro` | Seven full-screen frames, 6.5 s each. Thumbnails, arrow keys, swipe and a pause button. |
| Living background | `src/components/Light.astro` | One fixed WebGL2 canvas: lit ground with thin contour lines. Its colour follows the section on screen (`tone` in the data). |
| Pictures | `src/components/Pictures.astro`, `src/scripts/pictures.ts` | Current picture in the middle, neighbours behind it. |
| Transition | `src/scripts/passage.ts` and the `pass` / `open` keyframes in both stylesheets | Same movement for pages, in-page jumps, slides and pictures. |
| Home doorway | `.door` in `src/pages/index.astro`, styles at the end of `global.css` | Five works side by side; the one under the pointer opens. |

## Data

Everything is in `src/data/portfolio.ts`. A work with `shots` gets the picture layout. A work without gets a row in the glass panel. A work with `film`, `short`, `tab` and `line` also appears in the opening, in the order of `ORDER`.

To add a frame to the opening, make `film-<name>.webp` (2000 × 1250, subject in the right 65 %) and `film-<name>-s.webp` (960 × 800) in `public/img/portfolio/`. The scripts that made the present ones are kept outside the repo in the project files, `site-build/portfolio-frames/`.

## Rules

- A picture is never shown wider than its file width / 1.25, 640 px, or a height of 440 px, whichever is smallest. This keeps it sharp on a 125 % laptop screen.
- The hand lens works only on model figures and the paper page (`fig: true`), which have the resolution for it.
- Text sits on the dark left side. Lines and light are weaker there on purpose.
- The map in the opening is ground elevation (SRTM), with height exaggerated for the view. It is not a hazard result.
- No co-author emails in the paper picture.

## States

| Case | Behaviour |
|---|---|
| Reduced motion | No autoplay, no transitions, background is a still frame. |
| Tab hidden or opening scrolled away | Autoplay and background stop. |
| Slow graphics | Background drops its resolution and leaves out the contour lines. |
| No WebGL2 | Plain dark green background. |
| No JavaScript | First frame stays, pictures stand in a row that scrolls. |
| Browser without view transitions | Normal jumps and page loads. |
