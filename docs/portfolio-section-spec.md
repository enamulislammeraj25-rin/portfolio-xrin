# Portfolio section: handoff

Route `/portfolio/`. Every kind of work, research or not. Built 22 Dec 2026.

## Who it is for
No user interviews or tests were run. The choices below come from the project brief (busy professors, academic recruiters) and from the owner's feedback so far.

| Reader need | What the page does |
|---|---|
| Decide in seconds whether to look further | Opening lists seven works by name; each name is a link |
| See evidence, not claims | Every pictured work shows its real photos or model outputs, with PDFs where they exist |
| Not mistake practice for research | Models section says so in its first lines; in-progress work says so |
| Get back quickly | "Main site" is always top left |

`/research/` explains questions, methods and status. `/portfolio/` shows the pieces themselves and links back to the project pages.

## Files
| File | Role |
|---|---|
| `src/data/portfolio.ts` | All text and pictures. Add a work here |
| `src/components/GrainStage.astro` | The sand opening (raw WebGL, no library) |
| `src/layouts/Portfolio.astro`, `src/styles/portfolio.css` | Own header, type and styles; `global.css` is not loaded |
| `tools/portfolio-grains.py` | Builds `grains.webp` from the real pictures |
| `tools/portfolio-stills.cjs` | Renders `still.webp` (fallback) and `door.webp` (home) from the built page |

## Tokens
Background `rgb(3,12,13)`, ink `#f6efe2`, text `#d9d6cc`, quiet `#aeb2ab`, gold `#e9b86a`. Type: Mona Sans, width 125 % for the title and section names, 100 % for the rest.

## Opening
| Moment | Behaviour |
|---|---|
| Arrival | Old page scales up and fades (.55 s), then sand falls and builds the first work (3 s) |
| Idle | Each work holds 6.2 s, then flies to the next (2.3 s). Pause button |
| Point at, or tab to, a name | Sand builds that work; if grains are in the air they land first |
| Pointer over the sand | Pushes grains aside and turns the picture slightly |
| Scroll | Picture collapses into the sand bed |
| Per scene | Classroom shakes, current runs along the ERT cables, soil layers part, pressure bulb swells, map turns, paper curls |

Slow machines draw fewer, larger grains (down to about a third). Drawing stops off screen and in hidden tabs. Reduced motion: still pictures, changed only by the list. No WebGL or JavaScript: `still.webp`.

The Dhaka map scene is ground elevation (SRTM), not a hazard result. Keep that wording.

## Works
Large picture has a hand lens on hover (2.2x). Thumbnails swap the picture; without JavaScript they open the file. Works without pictures are rows whose names widen on hover. Below 860 px everything is one column.

## Adding a work
Add it to its kind in `portfolio.ts`. With `shots` it gets the picture layout, without them a row. To put it in the sand, add a scene in `portfolio-grains.py`, give the work its `scene` number, and add a line to `LOOK` in `GrainStage.astro`; then run both tools and build again.
