# RapiApp case study

The reusable approach grew from two public experiences on [RapiApp](https://rapiapp.id/). Beranda uses animated cursors to stage the scene. Jelajahi applies a shorter replay to the actual dialog. Both use authored cues based on source and the rendered interface. The cursors represent work categories and do not claim to show autonomous agents live.

## What was implemented

| Piece | Source module in the RapiApp frontend | Behavior |
| --- | --- | --- |
| Beranda scheduling | home-build-replay.js | 12 cursors, center dispatch, parallel cover/chrome assembly, delayed title glow, separate handoff |
| Beranda presentation | home-curiosity.css | Stage visibility, projected outline, SVG reveal, cursor labels, reduced motion |
| Jelajahi | explore-build-replay.js and CSS | Real dialog targets, reveal per cue, scroll-visible rows, cancellation and restored focusability |
| Shared pointer and assistant | si-rapi.js, si-rapi.css and rapiapp-cursor.svg | Shared silhouette, hover label above page/dialog content, assistant greeting, final arrival acknowledgment |
| Release | versioned frontend asset references and Pages manifest | browser fetches matching CSS/JS; tag identifies deployed source |

Beranda derives tasks from pane order, DOM elements and accepted visual dependencies. Covers start with their substrate, followed by visible shapes and lettering, then the caption strip. Header/footer and lower-row cover work run in parallel when actors are free. World lighting comes late, with sampled cover colors concentrated behind the headline. The finish moves actors into the rendered Si Rapi glyph. Jelajahi targets the close control, title/search, directory rows and utility actions within its own visibility rules.

## Iterations worth carrying forward

1. A rectangular glow and flash appeared at initial paint. Control reveal readiness explicitly and avoid stacked entrances on the same element.
2. SVG targets drifted when outlines used mismatched viewport positions. Measure transformed geometry, take fitted image offsets into account, and keep the outline on the original plane when possible.
3. A caption outline matched its text but missed the dark strip. Treat the caption surface as the cue and target the main pane explicitly. Live pan initially invalidated the cached box, so caption geometry was refreshed while active.
4. A small grip rectangle survived as visual clutter and compact labels could be clipped. Remove the redundant handle, hide empty labels and fit labels using measured dimensions.
5. Immediate cleanup made it hard to see the final arrival. Separate assembly and handoff. Use live glyph bounds, frozen approach origins, staggered easing and a rendered arrival frame.
6. An icon is a shared component decision. Keep the same cursor silhouette wherever the assistant appears rather than editing each route.

## Verified and open

Release 11a4ef2d incorporated cursor polish and handoff. Local Chromium checks observed all 12 actors entering the landing phase before the pulse on desktop and a 393 CSS px viewport. Representative pages rendered the same assistant SVG. Production HTTP checks confirmed that the new replay and shared assets were served. This evidence does not establish behavior on every browser or a physical phone. A separate local desktop check measured the caption's axis-aligned extents after drop; it did not measure all projected corners on all devices.
