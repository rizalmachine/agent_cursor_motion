# Cursor Motion Agent

An Agent Skill and frontend example for replaying several AI agents assembling a page in parallel. The replay measures real UI elements in the browser and reveals each piece when its cursor arrives. The demo runs locally from a scripted sequence and requires no model API.

## Run the demo

From the repository root, run `npx --yes http-server . -p 4173`, then open the [local demo](http://localhost:4173/examples/) and select **Play build**. Choose **Finish** or press Escape to end the replay early. With reduced motion enabled, the finished page appears immediately.

## Install the skill

1. Download this repository with **Code → Download ZIP** and extract it, or run `git clone https://github.com/rizalmachine/agent_cursor_motion.git`.
2. Copy the entire [`skills/cursor-motion-agent`](skills/cursor-motion-agent) folder, including `SKILL.md` and `references/`, into the matching location in your **target frontend project**. Create the parent directory if needed.
3. Open the target project in your coding agent and follow the instructions below. Commit the copied folder to the target project if you want teammates to get the skill when they clone it.

| Agent | Path to `SKILL.md` in the target project | How to use it |
| --- | --- | --- |
| Codex CLI or IDE extension | `.agents/skills/cursor-motion-agent/SKILL.md` | Check `/skills` or type `$` to select the skill. Start your prompt with `$cursor-motion-agent`. [Codex docs](https://learn.chatgpt.com/docs/build-skills) |
| Claude Code | `.claude/skills/cursor-motion-agent/SKILL.md` | Type `/cursor-motion-agent` followed by your task. [Claude Code docs](https://code.claude.com/docs/en/skills) |
| Cursor | `.cursor/skills/cursor-motion-agent/SKILL.md` | Type `/` in Agent chat, select `cursor-motion-agent`, and add your task. [Folder guide](https://github.com/MicrosoftDocs/Agent-Skills/blob/main/README.md) · [Cursor skill menu](https://prod.cursor.com/changelog/2-4) |
| GitHub Copilot in VS Code or Copilot CLI | `.github/skills/cursor-motion-agent/SKILL.md` | In VS Code, type `/` in chat and select the skill. In Copilot CLI, check `/skills list`, then invoke `/cursor-motion-agent`. [VS Code docs](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Copilot CLI docs](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) |
| Gemini CLI | `.gemini/skills/cursor-motion-agent/SKILL.md` | Run `/skills list` in an interactive session. If you just copied the folder, run `/skills reload`. Mention the skill by name in your prompt and confirm activation if asked. [Gemini CLI docs](https://geminicli.com/docs/cli/tutorials/skills-getting-started/) |

If the skill does not appear, check that the path ends in `skills/cursor-motion-agent/SKILL.md`, that the agent session is open in the target project, and that the workspace is trusted if your agent requires it. Start a fresh session if needed.

### Verify installation

Select the skill using the instructions above and try this prompt. Replace `/reports` with a route in your project.

> Use the cursor-motion-agent skill to inspect the /reports page. Propose three cursors that can assemble real UI elements in parallel. Identify their targets, tasks, dependencies, and when each piece should appear. Read the implementation reference before answering. Leave the files untouched for this check.

A successful check produces a plan tied to real elements in your project. Once you implement it, open the page and check cursor placement, outlines, and reveals at desktop and mobile widths. The demo was tested in Chromium. Output quality across coding agents has yet to be compared.

## Documentation

| Document | What it covers |
| --- | --- |
| [Skill](skills/cursor-motion-agent/SKILL.md) | Instructions the agent loads |
| [PRD](docs/PRD.md) | Product goals, requirements, acceptance criteria, and roadmap |
| [Implementation playbook](skills/cursor-motion-agent/references/implementation.md) | Element inventory, timing, geometry, visuals, and integration |
| [QA guide](skills/cursor-motion-agent/references/qa.md) | Frame checks and troubleshooting |
| [RapiApp case study](docs/RAPIAPP-CASE-STUDY.md) | Lessons from the RapiApp homepage and Jelajahi dialog |

The demo covers 2D DOM elements, simple inline SVG, three parallel workstreams, and a final cursor landing at an icon. The implementation playbook covers 3D scenes, dialog top layers, and more complex SVGs.
