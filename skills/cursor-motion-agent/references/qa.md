# Frame and interaction QA

Record revision, route, viewport, browser, reduced-motion preference and whether the result is from a real device or emulation. Sample a desktop viewport and approximately 390 CSS px.

| Checkpoint | Probe | Expected |
| --- | --- | --- |
| Before playback | Load without JS or with reduced motion | Usable final UI |
| Startup | Open normally, simulate delayed asset | No blank flash, deadline restores UI |
| Parallel work | Compare two distinct actors in one frame | Independent cues overlap |
| Mid-drag | Inspect a little SVG mark plus a wide caption | Outline matches the intended element and cursor hotspot |
| At drop | Compare frame before and at scheduled drop | Target changes once on first due frame |
| Edge labels | Hover at right and bottom, use long label | Rect stays visible, text wraps |
| Dialog | Open, close mid-replay, reopen | No invisible controls or orphaned tooltips |
| Interruptions | Finish, Escape, resize, motion preference change | Clean overlays, restored interaction and stable final UI |
| Handoff | Record last frame before cleanup | All participating cursors reach actual glyph if visible |
| Re-entry | Try two consecutive replays | Clean start with no stale cue ownership or timings |

As a starting tolerance for new projects, compare overlay and target edges within 1 CSS px at rest, accounting for stroke thickness. For a perspective plane compare corners individually, not only the axis-aligned bounds. Record a screenshot with the overlay and target or log both geometries with a timestamp.

## Regression diagnosis

- **Offset equals header height:** verify overlay origin and containing block, then viewport conversion and scroll offsets.
- **Looks right at rest but wrong during pan:** invalidate target geometry with stage movement or freeze the replay camera.
- **Caption outline too narrow:** verify the cue is for the caption component rather than its text range.
- **Outline jumps between adjacent panes:** target the pane explicitly instead of choosing whichever child is largest in view.
- **Small persistent square:** inspect grip decoration, empty labels and initial marker nodes. Remove paint without removing functional geometry.
- **Text clipped at an edge:** measure intrinsic label width, wrap long strings and flip/clamp based on actual rendered cursor position.
- **Cursor vanishes before destination:** separate assembly completion and terminal cleanup; use the glyph bounds, then draw a landing frame.
- **Modal flashes while opening:** capture the first frame and check for simultaneous native/dialog entrance and replay transforms.
- **Smooth locally but different in production:** compare asset hashes or release tokens and retest the browser's device class. HTTP 200 only confirms delivery.
