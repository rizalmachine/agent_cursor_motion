---
name: cursor-motion-agent
description: Build or debug frontend replays where multiple simulated agent cursors assemble a real page in parallel. Use for DOM and SVG targeting, staged reveals, drag geometry, readable cursor labels, accessible playback, or a final cursor handoff.
---

# Cursor Motion Agent

Build the final UI first. Treat the replay as a temporary presentation of that same UI. The page should work when JavaScript fails, motion is reduced, or playback is interrupted.

1. **Inventory one real route.** Read the page source, inspect rendered desktop and mobile layouts, and identify stable selectors. Record each target's actual role, owner, layer, and prerequisites. Identify scroll regions, transforms, clipping and modal stacking before selecting a coordinate system.
2. **Assign one owner per cue.** Split shells, icons, shapes, text and finish effects. Set dependencies only where visually or functionally required. Build unrelated branches in parallel. Use a short action label that names the visible result. Keep enough time for a viewer to understand the drop.
3. **Measure and animate.** Measure the correct painted element or text range on the rendered page. Use one coordinate space for the cursor hotspot and outline. For CSS perspective or inline SVG, project the actual geometry. Record when and why geometry is refreshed.
4. **Reveal on arrival.** Run a shared monotonic clock for the scene. On each cue completion, make the real element visible and mark the cue applied exactly once. Keep offscreen or unavailable targets out of cursor travel and restore their final state.
5. **Finish cleanly.** Use explicit start by default. For authorized autoplay, bound preparation time and fail open. Honor reduced motion and finish controls. When requested, land the final cursors at the rendered assistant glyph, hold a painted arrival frame, then remove overlays and restore input/focus.
6. **Check the built experience.** Measure a small SVG cue, a caption or text cue, concurrent activity and the final frame. Inspect desktop and narrow mobile. Report which routes and states you actually validated.

Use staged or simulated attribution unless verified records support historical claims. The runtime animates a cue plan locally. It needs neither a model call nor access to credentials.

- Use [implementation](references/implementation.md) for cue design, projection, timing, accessibility, and integration.
- Use [QA](references/qa.md) for acceptance and regression checks.
