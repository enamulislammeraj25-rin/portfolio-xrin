# About section: handoff spec

Home page, directly after the hero (`#about`). Data in `src/data/site.ts` (`about`, `path`, `statement`, `now`).

## Structure
| Row | Desktop (4-col grid, 8vw gutters) | Phone (<860px) |
|---|---|---|
| 1 | Label "About" (col 1), statement (cols 2–4), Inter 300, clamp(28px, 3.1vw, 46px) | Stacked |
| 2 | Portrait point cloud (cols 1–2, max 620px, sticky top 40px). Bio + Now line + facts list (cols 3–4) | Portrait, then text |
| 3 | "Path so far" ground profile (cols 1–4) | Vertical list with node line |

## Components
**PortraitContour.astro** (rounds 5–6, REMOVED 7 Dec: user chose the point cloud)
- Art (round 6): `public/img/portrait-contours.webp` (1266x1280, 220 KB; 633 px version 80 KB), made by `portrait-contours.py` (copy in project files, site-build/). The settings match the landing page exactly: closed contours of a terrain field (60 levels), thin lines at 33% opacity, every 5th line an index contour at 60%, and one amber contour, which is the longest line at that level and traces the silhouette. The field is landing-page fbm terrain plus a person-shaped rise (GrabCut mask, blurred) plus light face detail from the photo. Underneath sits a faint brightness tint of the photo (30%), like hypsometric tint on a map.
- Reveal: clip-path wipe from bottom to top, 1.8 s, once. Lens: the photo under the pointer through an 84 px CSS radial mask with a 1 px amber ring. "Show photo" button (aria-pressed) shows the whole photo. Frame edges fade by mask.
- About content now: "Questions behind the work" (3, each linked to evidence), "How the work is done" (4 habits with evidence), Now line, facts. "Path so far" is its own section (#path).

**PortraitCloud.astro** (CURRENT, round 10, user's pick): canvas halftone point cloud, sharpened (unsharp mask, finer grid step max(2.7px, W/175), low jitter). Round 11: each dot takes the photo's own colour (saturation x1.35, brightness set by the stretched tone, quantised to 12-step RGB for batched drawing), and an amber rgb(237,158,77) dotted line along the figure outline (220-point outline traced offline from a GrabCut mask, embedded in the component). Scan reveal, photo lens and Show photo button as before.

**PortraitGrain.astro** (round 9, removed): transparent `portrait-grain.webp` (1000 px, 221 KB; 633 px, 98 KB). The person's grains and the contact background's ground point cloud are rendered into ONE point field; the body dissolves into the ground layers from about 66% height. Alpha holds only grain light, so no box shows on the page. Made by `portrait-grain.py` with the same method as the contact background: random points sampled by photo brightness, warm/neutral/cool tones, depth-scaled intensity, 0.6 px blur, soft shoulder so specks stay separate. Same lens, button and upward reveal as the contour version.

**PortraitCloud.astro** (round 4/7 halftone canvas, removed in round 8)
- No JS: the plain photo `<img>`, which holds the alt text.
- With JS: the photo is sampled to a halftone point cloud on a canvas.
  - Contrast stretch: 36th–99.5th percentile, gamma 0.8.
  - Dot radius is proportional to √L.
  - Dots are drawn in 7 alpha buckets, with one fill per bucket.
- Reveal: a single amber scan line, 1.5 s, triggered when the section enters view. It plays once.
- Pointer: a lens of radius max(46px, 13% of width) shows the real photo, with a 1px amber ring and a few amber dots around it.
- "Show photo" button cross-fades to the photo in 0.5 s.
- Reduced motion: no scan; the dots are drawn once. The lens still follows the pointer because it is direct manipulation.

**PathProfile.astro** (inline JS, under 1 KB)
- Steps are evenly spaced, not to time scale. There are n + 1 columns, so the line continues past "Next".
- The line is a deterministic sum of sines in an SVG with `preserveAspectRatio="none"` and a non-scaling stroke.
- Nodes are HTML elements positioned in %, so they stay circular.
- The line is solid up to Now and dashed after it. Future nodes are dashed.
- The Now marker is an amber dot with a glow.
- Labels alternate above and below the line. Each label starts at its node, with a hairline leader to the node (length from `--y`).
- Hover or focus on a label scales its node and turns it amber.
- Reveal: a clip-path wipe, 2 s, played once. Nodes fade in with the wipe. Skipped under reduced motion.

## Tokens used
- Colours: `--ink #f2f1ec`, `--soft #dedcd5`, `--mute #b4b2ab`, `--line rgba(242,241,236,.13)`, `--amber #f2a65a`, background `rgb(var(--bg-rgb))`.
- Type: labels JetBrains Mono 11–12px uppercase. Body Inter 300, 17px with line-height 1.7. Lead paragraph 20px.

## Checks (7 Dec 2026)
- Contrast: minimum 9.27:1 on desktop, 9.38:1 on phone and tablet.
- No horizontal overflow and no console errors.
- Internal links: 25 checked, 0 broken.
- Tested with reduced motion, with no JS, and with the keyboard (labels are links with visible focus).


## Round 12 (7 Dec 2026)
- Dots back to black and white (contour palette, as in round 10). Photo-colour dots removed.
- Amber outline retraced from a new person cut-out (seg2.py: GrabCut seeded with a torso/face/neck foreground and a background band beside the head). The old cut-out lost the dark suit shoulders against the dark background, so the line cut into the body. It now follows head, neck and both shoulders.

## Round 13 (7 Dec 2026): three questions preview
- About = statement + "Questions behind the work": three native `<details name="about-q">` rows (exclusive accordion, no JS, first open by default).
- Each question opens to three columns: Evidence (links to project pages), Methods (tools from the CV only), Next question (amber label; draft open questions, not a fixed PhD topic, awaiting Meraj's OK).
- Closing row: "Open to PhD opportunities." + Download CV + Contact.
- Cut from home: portrait (for now), habits, facts, Now line, Directions section (FitMap stays on /research/).
- Motion: height via `::details-content` + `interpolate-size` where supported, instant elsewhere and under reduced motion. Plus turns to minus.
- Phone: one column; question 22px; buttons in a row.

## Round 14 (7 Dec 2026): About Me = photo + typed text (replaces rounds 4-13)
- Photo: IMG_20240304_230520_085 (user's pick from his uploads). Cut out with rembg BiRefNet-portrait; only semi-transparent edge pixels are colour-cleaned (pymatting). Fully opaque pixels are byte-identical to the resized source (checked: max diff 0). Suit unchanged. Files: public/img/about-1400.webp, about-760.webp. Script: tools/p3/portrait.py (copy in /mnt/project-files/site-build/).
- Contour lines (src/data/about-lines.json, inline SVG): iso-lines of distance-from-body + terrain noise that fades to zero at the outline, so lines hug the body and never enter it (body pixels forced below the lowest level). First line amber, every 5th brighter, landing colours. Reveal: lines spread outward from the body (registered --r mask), photo fades in.
- Text A, Newsreader Variable (opsz), justified with text-align-last:left and manual soft hyphens. Typed per character (~6 s) with an amber caret; layout is final from the start so justification never jumps. Click or any key finishes it. Screen readers get a plain .sr copy; reduced motion and no-JS show full text at once.
- Site bg is now #17181B (--bg-rgb 23,24,27). Hero and contact backgrounds re-rendered on that exact face (tools/charcoal.py); hero scrim ends on var(--bg) and the hero column rules fade out, so there is no seam (measured identical RGB above and below the join at 1440, 1024 and 390 px).

## Round 15 (7 Dec 2026): landing contours react to the mouse
- src/components/HeroField.astro: on desktop with a fine pointer, the hero's still contour image is replaced by a canvas that redraws the same terrain (public/img/bg/terrain-240x135.u16, 65 KB, same fbm/seed as bg-contours.webp) with marching squares.
- Cursor: a lens that parts the lines around it (samples pulled toward the centre, radius 270 image px), plus a soft light (nearby lines brighten, warm amber at the centre). Moving fast leaves ripple rings that travel outward and fade within 1.2 s.
- Only the rectangle around the cursor and live ripples is recomputed and repainted. The loop stops when the cursor rests or leaves; it pauses when the hero is off screen.
- Phones, touch screens, reduced motion and no-JS keep the still image (checked).
- Also fixed: nav labels ran together at 1280 px (nav now spans columns 2-4, no wrapping).

## Round 16 (7 Dec 2026)
- Background: user-supplied amber-contour rock image, graded to #17181B (tools rockbg.py), edges faded, top-left glow removed. Served as about-bg-{900,1600,2400}.webp. Source and licence still to be confirmed by the user before going live.
- Portrait: photo no. 3 as warm sand grain (copper, amber, ivory by brightness) with amber outline grains (grain3.py). Flattened on charcoal, `mix-blend-mode: lighten` + edge masks so no box shows.
- Text: one near-opaque panel (.88 desktop, .97 phone) with amber corner brackets. Only the lead sentence types (~3 s); the body fades in; typing runs once per session; reduced motion shows everything at once.
