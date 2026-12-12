# PRD: Cursor Motion Agent

Status: v0.1 skill and runnable example. Product evidence: RapiApp Beranda and Jelajahi. This specification defines a reusable approach. The sample implements a subset of the capabilities below.

## Problem

A finished frontend hides the relationships between page structure, visual assets, typography, interaction and polish. An authored replay can make those relationships visible while leaving the production page useful as soon as the viewer wants to interact.

## Users and jobs

- Frontend developer: turn an existing route into a controlled build replay using the source elements already shipped.
- Product designer: decide what appears, which agent owns it, and which moments need visual emphasis.
- Viewer: understand simultaneous work, see what each cursor delivered, and reach the final page at any point.
- Reviewer: verify geometry and sequencing with frame evidence and reproduce defects.

## Inputs and deliverables

Inputs are a route or renderable codebase, viewport profiles, approved asset sources, motion intent and any evidence for historical attribution. Output is the functioning final UI, an inventory of targets and prerequisites, cue plan, playback integration and QA notes. The repository also provides a portable skill and a demo.

## User flow

1. The viewer loads the page. The normal page is usable on first paint.
2. The viewer starts playback, or an explicitly enabled route starts within its preparation deadline.
3. Cursors arrive at real targets. Actors work concurrently across independent groups. A result appears on each drop.
4. Final polish appears after the dependent layers. An optional handoff lands cursors at an assistant glyph.
5. The finished page is interactive. A finish action, Escape, reduced motion or an initialization failure also resolves to the finished page.

## Functional requirements

| ID | Requirement | Acceptance |
| --- | --- | --- |
| F1 | Inventory and cue ownership | Every staged target has a stable selector, one owner, target scope and dependencies. Missing required targets fail open. |
| F2 | Real concurrency | At least two independent cues overlap in the demo. A lane runs one cue at a time. A child never reveals before its prerequisite. |
| F3 | Accurate reveal | Cursor hotspot and outline share geometry. The real asset becomes visible on the first frame at or after its scheduled drop. |
| F4 | Responsive geometry | Measure in CSS px. Recompute on viewport/font changes or moving stages. Test a narrow viewport and an edge target. |
| F5 | Readable labels | Use meaningful actions, wrap long labels, keep them inside the visible layer and hide empty/idle labels. |
| F6 | Playback lifecycle | Explicit play by default. Replay exits on Finish or Escape. Reduced motion and failures restore a working final page. |
| F7 | Handoff | Optional. If a visible destination exists, move from each actor's last rendered position to the glyph, render arrival, then remove cursor layers. |
| F8 | Honest attribution | Describe authored plans as simulations. A Git-backed reconstruction identifies its source revision and labels inferred work. |
| F9 | Accessibility | Motion overlays stay decorative and pointer-transparent. Hidden interactive controls cannot accept focus. Keep a reachable exit and restore focus on completion. |

### Performance and compatibility

Use a single visual clock and transforms for moving overlays. Move selector discovery, complex measurements and label sizing out of the frame loop where geometry is stable. Use local assets and a bounded preparation phase. Track geometry error, frames over budget and time to interaction on target devices. Budget suggestions for a new project are 16.7 ms/frame at 60 Hz and at most 2 seconds of preparation for any explicitly requested autoplay. Treat these as engineering targets and profile the actual device.

## Scope by milestone

- **v0.1** supplies the skill, PRD, implementation/QA references and an original three-lane demo.
- **Integration profiles** specify how to extend the demo to live SVG parts, CSS perspective, dialogs, recording and accessibility checks in the destination project.
- **Future trace ingestion** could generate draft cues from source diffs and rendered snapshots. Require a stable event schema, provenance and author review before exposing attributed playback. Git timestamps and diffs alone cannot establish concurrent work.

## Release gate

Review one desktop and one narrow viewport. Check concurrency, no early reveal, correct drop, no clipped labels, user-controlled finish, reduced motion and restored controls. Record device/browser, widths, sampled cues, results and unknowns. Keep production deployment separate from shipping this skill.
