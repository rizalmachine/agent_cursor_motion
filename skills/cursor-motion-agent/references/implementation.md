# Implementation playbook

## Inventory by reading source and rendered UI

Enumerate layout surfaces, controls, SVG graphics, text, and overlays. Use selector hooks or stable data attributes rather than mutable text, nth-child selectors, or pixels from a screenshot. Include the actual paint box when the cue is for a whole strip, and a Range when its label says it typesets text. Keep wrappers stable for layout and restore any temporary DOM changes on exit. Inspect the asset after fonts load.

A cue minimally needs an ID, target, actor, start and drop time. Use optional prerequisites for parent shells or narrative order, label and geometry type for presentation, and a reveal policy for offscreen elements. In a fixture, validate unique IDs, known owners, existing prerequisites, positive intervals, no per-actor overlap, dependencies ending before start, and acyclic edges. Validate selectors against the actual render.

| Cue | Owner | Depends on | Target |
| --- | --- | --- | --- |
| workspace | Shell | none | frame paint and border |
| nav controls | Shell | workspace | each button panel, glyph and label |
| cover base | Cover A | workspace | transformed cover pane |
| cover mark | Cover A | cover base | one meaningful SVG shape |
| cover caption | Cover A | cover base | full caption strip including arrow |
| chart grid | Analytics | workspace | chart grid group |
| chart series | Analytics | chart grid | SVG path |
| title | Type | workspace | rendered headline text |
| light | Compositor | title and visible artwork | title vicinity only |

Concurrent lanes can overlap in time. Put related work under the same actor when transitions benefit from spatial proximity. Reassign idle actors to remaining assets when prerequisites allow. Keep a finishing cue distinct from the journey to the assistant.

## Schedule and render

Use requestAnimationFrame with an elapsed time from performance.now or the callback timestamp. Convert wall time to timeline time centrally. Derive position and applied state from time; a dropped frame should catch up on every due reveal once. Keep start, pickup, drop and optional hold explicit. Sample the actor's previous endpoint and ease from it to the next target. Use the same translation for cursor hotspot and drag outline. Prefer a stationary outline after landing. Pure decoration can draw its boundary in its own SVG plane.

For desktop detail, split visible SVG artwork by meaningful painted shape. Text can be split by grapheme with Intl.Segmenter or by words when more natural. Keep a usable accessible text equivalent and avoid breaking ligatures for purely decorative reveals. For mobile, prioritize the visible targets, shorten idle gaps and avoid hiding offscreen content behind animation. Example RapiApp playback used 1.5x desktop and 1.7x mobile for the assembly timeline with a separate real-time finishing phase. Treat those as case-study settings.

## Measure actual geometry

| Target | Geometry | Failure mode |
| --- | --- | --- |
| Untransformed panel/control | getBoundingClientRect, minus overlay origin | local and viewport coordinates mixed |
| Text | Range.getClientRects for wrapped fragments | wrapper padding draws a larger box |
| Cover caption | full caption border box for strip cues, projected corners | animated stage shifts after initial measurement |
| Inline SVG | getBBox plus local CTM; project corners into screen space | object-fit offset, transforms or viewBox ignored |
| Modal | bounds in the visible dialog or top layer | fixed descendants clipped by a transformed parent |

For SVG, include viewBox, object positioning and clipping. In a 2D scene getScreenCTM may suffice. With CSS 3D perspective, verify actual screen-space points and use probes in the same plane where needed. Clip polygons to the pane and viewport. If projection fails, reveal the affected part without drawing a misleading box. A projected axis-aligned rectangle is useful for visibility, while quad corners describe a rotated strip. Re-measure active targets during temporary stage movement or after pan settles. Cache layout between invalidations. Avoid interleaving expensive DOM writes with geometry reads for every actor.

Use known local SVG assets for isolated inline reveals. Keep inlined artwork inert, allowlist element/attribute types, namespace IDs and rewrite internal references when importing it. Reject scripts, event handlers, foreignObject and unknown external URLs. Avoid feeding remote SVG markup to innerHTML. Where the actual SVG cannot be safely decomposed, reveal its host asset as one cue.

## Labels and handoff

Use a recognizable cursor silhouette with a fixed tip/hotspot. Keep labels distinct from content with a compact dark plate and an accent matching the actor. Place based on the actual cursor position and measured label size; flip or clamp at all viewport edges. Allow wrapping. Cache based on text and viewport. Hide empty and idle labels, and remove redundant handle squares if a cursor already marks pickup. Hover tooltips should work above dialogs where supported, wrap, and close on pointer leave, focus exit or dialog dismissal. Skip touch hover and keep controls usable by touch and keyboard.

For the final handoff, freeze each actor's last rendered coordinate as its starting point. Observe the destination glyph's live rectangle and convert to layer coordinates, then subtract the cursor hotspot. Use staggered easing, render arrival for at least one paint, then clear overlays and give the destination a short acknowledgment if desired. A direct finish should restore UI immediately.

## Lifecycle and release

A finite state flow is idle, preparing, playing, handing off, completed. Reduced motion, timeout, errors or an explicit finish can jump to completed from any running state. Store original inert and ARIA states before changing them. Restore them and cancel prefetched work, RAF, timeouts and observers. Keep a single playback generation so an old dialog close cannot write into a new replay. If a dialog runs its own entrance transition, do not stack another transform unless the measurement model accounts for it. On production, version replay scripts/styles together, publish source and assets as a unit, and verify the deployed HTML references the intended versions.
