# AI Studio Instructions — Permanent HyperFrames Video Editing Workspace

Read this file at the start of every new video editing session in Google AI Studio.

> **Important Note on Agent Skills in Google AI Studio:**
> The 6 official HyperFrames Core Skills (`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`) are installed in `/.agents/skills/`. Because Google AI Studio's system prompt only auto-discovers built-in platform skills under `/skills/system_skills/`, **future AI Studio sessions will NOT auto-load `/.agents/skills/` unless you read them directly with `view_file`**.
>
> **Action required at the start of every video task:** Read `/.agents/skills/hyperframes/SKILL.md` and `/.agents/skills/hyperframes-cli/SKILL.md` (plus `/.agents/skills/hyperframes-registry/SKILL.md` or `/.agents/skills/media-use/SKILL.md` as needed) using `view_file` before writing or editing any composition.

---

## 1. Environment & Persistence Facts

- **Workspace root (persistent):** `/app/applet/hyperframes-workspace/`
- **Installed skills (persistent):** `/app/applet/.agents/skills/`
- **Ephemeral container caches:** `/root/.cache/hyperframes/` (Chrome Headless Shell) and `/root/.npm/_npx/` live outside `/app/applet`. If a new session starts in a fresh container, re-verify the browser before rendering:
  ```bash
  npx --yes hyperframes@0.10.15 browser ensure
  npx --yes hyperframes@0.10.15 doctor
  ```
- **Pinned CLI version:** `hyperframes@0.10.15` (matches `package.json` scripts inside `hyperframes-workspace/` and `projects/_starter/`). Never silently replace HyperFrames with Remotion, MoviePy, FFmpeg-only editing, or a fake web editor.

---

## 2. Workspace Directory Structure

```text
hyperframes-workspace/
├── projects/
│   ├── _starter/          # Pristine official HyperFrames CLI scaffold — clone, never overwrite
│   └── <project-slug>/    # One isolated HyperFrames project folder per video
├── assets/                # Original source assets — NEVER modify in place
│   ├── footage/
│   ├── images/
│   ├── audio/
│   ├── music/
│   └── fonts/
├── references/            # Storyboards, style frames, scripts, brand guidelines
├── exports/               # Rendered draft and final MP4/WebM deliverables
├── docs/
│   ├── EDITING_CONVENTIONS.md
│   └── WORKFLOW.md
├── scripts/
│   └── setup-windows.ps1  # Safe local Windows environment check & setup script
├── AI_STUDIO_INSTRUCTIONS.md
├── README.md
├── AGENTS.md              # Official HyperFrames CLI-generated agent guide
├── CLAUDE.md              # Official HyperFrames CLI-generated agent guide
├── hyperframes.json
├── index.html
├── meta.json
└── package.json
```

### Isolation Rules
- **One video = one folder:** Create every new video inside `hyperframes-workspace/projects/<project-slug>/` using:
  ```bash
  npx --yes hyperframes@0.10.15 init projects/<project-slug> --non-interactive --skip-skills
  ```
  (Or copy `projects/_starter/` and update `meta.json` and `package.json`.)
- **Keep original assets untouched:** Store raw source footage, audio, music, images, and fonts in `hyperframes-workspace/assets/...` and copy or reference working assets inside `projects/<project-slug>/assets/...` so originals remain clean.
- **Asset path rule:** Inside compositions (including `compositions/*.html` sub-compositions), always use relative paths starting with `assets/...` (no leading `/`).

---

## 3. Official HyperFrames CLI Commands

Run inside `projects/<project-slug>/` (using `npx --yes hyperframes@0.10.15` or the project's `npm run ...` scripts):

| Task | Command |
| :--- | :--- |
| Environment diagnostics | `npx --yes hyperframes@0.10.15 doctor` |
| Ensure Chrome Headless Shell | `npx --yes hyperframes@0.10.15 browser ensure` |
| Scaffold new project | `npx --yes hyperframes@0.10.15 init <dir> --non-interactive --skip-skills` |
| Browse/install registry blocks | `npx --yes hyperframes@0.10.15 catalog` / `npx --yes hyperframes@0.10.15 add <block>` |
| Inspect project timeline | `npx --yes hyperframes@0.10.15 timeline --json` |
| Lint markup & timeline rules | `npx --yes hyperframes@0.10.15 lint` |
| Full quality gate (lint + runtime + layout + contrast) | `npx --yes hyperframes@0.10.15 check --json` |
| Capture keyframe PNGs for visual inspection | `npx --yes hyperframes@0.10.15 snapshot --at 0,1,3,5` |
| Start persistent preview Studio (agent-safe) | `npx --yes hyperframes@0.10.15 preview --background` |
| Check / stop persistent preview | `npx --yes hyperframes@0.10.15 preview --status` / `preview --stop` |
| Render fast single-worker draft MP4 | `npx --yes hyperframes@0.10.15 render --quality draft --workers 1 -o ../../exports/<name>-draft.mp4` |
| Render final delivery MP4 | `npx --yes hyperframes@0.10.15 render --quality delivery -o ../../exports/<name>.mp4` |
| Apply deterministic media look/grade | `npx --yes hyperframes@0.10.15 media-treatment` / `grade-compare` |
| Audio analysis & beat detection | `npx --yes hyperframes@0.10.15 beats` / `audio` / `normalize-audio` |
| Transcribe speech for captions | `npx --yes hyperframes@0.10.15 transcribe` |
| Offline CLI reference docs | `npx --yes hyperframes@0.10.15 docs <topic>` (`data-attributes`, `gsap`, `compositions`, `rendering`, `audio`, `transcribe`, `motion-blur`, `examples`, `troubleshooting`) |
| Check/update installed skills | `npx --yes hyperframes@0.10.15 skills check --json` / `skills update` |

---

## 4. Core HyperFrames Render Contract (Non-Negotiable)

1. **Declarative timing:** Every timed element has `class="clip"`, `data-start="<sec>"`, and `data-duration="<sec>"`. Root `data-duration` defines total video length.
2. **Paused root timeline registration:** Register one paused GSAP timeline per composition after defining all tweens:
   ```js
   window.__timelines = window.__timelines || {};
   const tl = gsap.timeline({ paused: true });
   // tweens...
   window.__timelines["main"] = tl;
   tl.seek(0);
   ```
   Never pause child timelines added to a registered root timeline.
3. **100% deterministic & seekable:** No `Date.now()`, no unseeded `Math.random()`, no `setInterval`/`setTimeout`, no runtime network fetches, and no `repeat: -1`. Every frame must be a pure function of timeline time.
4. **Clip visibility & transforms:**
   - Never tween `display`, `visibility`, or `autoAlpha` on a `.clip` element itself — animate a child wrapper.
   - Never apply CSS `transform` on an element that GSAP transforms. Animate GPU transforms (`x`, `y`, `scale`, `rotation`) instead of `left`/`top`/`width`/`height`.
5. **Media & audio contract:**
   - Never call `.play()`, `.pause()`, or seek `<video>`/`<audio>` from JS.
   - Time `<video>` elements directly (never only a wrapper). Keep audio on `<video>` via `data-has-audio="true"` (no `muted`); mark silent footage/B-roll as `muted`.
   - Give every `<audio>` element a unique `id` or it will be omitted from the audio mix. Never add `crossorigin` on local media.
6. **Sub-compositions & editability:**
   - Mount each scene in `index.html` using `data-composition-src="compositions/<scene>.html"` with `<template>` inside the scene file and `#root` styling.
   - Expose swappable copy, brand colors, and media with `data-var-text`, `data-var-src`, and CSS custom properties (`var(--token)`).
   - Separate track kinds (`data-track-kind="graphics"` vs `data-track-kind="captions"`). Paint order is controlled by CSS `z-index`, not `data-track-index`.
7. **Media treatments & fonts:**
   - Apply color grades, film grain, blur, and vignettes on footage through `npx hyperframes media-treatment` (never improvised CSS/SVG filters).
   - Custom fonts must be loaded via `@font-face` pointing to `assets/fonts/...`.

---

## 5. Permanent 9-Step Video Workflow

Follow `docs/WORKFLOW.md` for every video project without skipping steps:

1. **Brief:** Clarify purpose, audience, platform, and target aspect ratio (`9:16`, `16:9`, or `1:1`).
2. **Asset Audit:** Inspect all provided footage, audio, references, and brand files (`ffprobe`, `hyperframes audio`/`beats`/`transcribe`). Never overwrite originals in `assets/`.
3. **Storyboard & Direction:** Propose scene-by-scene structure, pacing, typography, color direction, and audio plan. Confirm direction before building.
4. **Build Editable Composition:** Create an isolated project under `projects/<slug>/` with modular `compositions/*.html` scenes and variables. Search `hyperframes catalog` before hand-building common effects.
5. **Preview & Visual Inspection:** Run `npx hyperframes snapshot` and inspect PNG frames with `view_file`; start `npx hyperframes preview --background` for interactive review.
6. **Surgical Iteration:** Apply requested edits cleanly while preserving untouched scenes (`hyperframes timeline`, `hyperframes history`).
7. **Lint & Check Gate:** Run `npx hyperframes lint` and `npx hyperframes check --json`. Resolve all errors and review every warning.
8. **Render Final MP4:** Render to `hyperframes-workspace/exports/<project-slug>.mp4` (`--quality draft --workers 1` for quick checks; `--quality delivery` for final output).
9. **Post-Render QA:** Run `ffprobe` on the exported MP4 (verify codec, dimensions, fps, duration, audio streams) and extract/inspect decoded frames with `ffmpeg` + `view_file` to catch timing, visual, audio, or missing-asset issues.

---

## 6. Official Documentation Links

- GitHub Repository & Skills: https://github.com/heygen-com/hyperframes
- Installation Guide: https://hyper-frames.com/install
- Full Docs & Machine-Readable Index: https://hyperframes.heygen.com/llms.txt
- Local Offline Docs: `npx --yes hyperframes@0.10.15 docs <topic>`
- Local Project Guides: `docs/EDITING_CONVENTIONS.md` and `docs/WORKFLOW.md`
