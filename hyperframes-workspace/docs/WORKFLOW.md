# Permanent 9-Step Video Production Workflow

Follow this workflow for every video project in `hyperframes-workspace/`. Never skip preview, lint/check, or post-render verification.

---

## Step 1: Understand Purpose, Audience & Platform
- Clarify the video's objective, target audience, tone, duration target, and delivery platform(s).
- Confirm format preset: Vertical (`1080×1920`), Landscape (`1920×1080`), or Square (`1080×1080`), plus frame rate (`30` or `60` fps).
- Check saved standing preferences:
  ```bash
  npx --yes hyperframes@0.10.15 memory --json
  ```

## Step 2: Analyze Source Footage, References & Assets
- Keep all user-provided originals untouched inside `hyperframes-workspace/assets/` and `hyperframes-workspace/references/`.
- Inspect media specs before writing code:
  ```bash
  ffprobe -v error -show_format -show_streams <media-file>
  ```
- When applicable, extract timing/audio metadata:
  - Speech timestamps: `npx --yes hyperframes@0.10.15 transcribe`
  - Music beat grid: `npx --yes hyperframes@0.10.15 beats`
  - Audio onsets & loudness: `npx --yes hyperframes@0.10.15 audio`

## Step 3: Propose Storyboard & Editing Direction
- Present a concise shot-by-shot storyboard covering:
  - Scene list, timestamps, and total duration.
  - Visual direction (palette, typography, motion feel, transitions, footage treatments).
  - Audio & caption plan (music, SFX hits, voiceover/dialogue, subtitle style).
- Wait for user confirmation before building compositions (unless the user explicitly asks to proceed without stops).

## Step 4: Create Isolated HyperFrames Composition
- Create a dedicated project folder:
  ```bash
  cd hyperframes-workspace
  npx --yes hyperframes@0.10.15 init projects/<project-slug> --non-interactive --skip-skills
  ```
- Copy needed working assets into `projects/<project-slug>/assets/`.
- Keep everything editable:
  - One scene per file in `compositions/<scene>.html`, mounted from `index.html` via `data-composition-src`.
  - Expose editable copy, colors, and media with `data-var-text`, `data-var-src`, and CSS custom properties.
  - Use deterministic, paused GSAP timelines registered on `window.__timelines`.
  - Search `npx --yes hyperframes@0.10.15 catalog` before building standard effects or transitions from scratch.

## Step 5: Preview & Visual Inspection
- Capture keyframe PNGs across every scene and inspect them directly:
  ```bash
  npx --yes hyperframes@0.10.15 snapshot --at <t1,t2,t3,...>
  ```
- Start the persistent Studio preview for review:
  ```bash
  npx --yes hyperframes@0.10.15 preview --background
  npx --yes hyperframes@0.10.15 preview --status
  ```
- Stop the background preview when review ends (`npx --yes hyperframes@0.10.15 preview --stop`).

## Step 6: Iterate While Preserving Untouched Edits
- Inspect timeline clips before surgical edits (`npx --yes hyperframes@0.10.15 timeline --json`).
- Modify only the requested scenes, timings, or styles without breaking approved sections.
- Re-snapshot the modified timestamps and inspect the updated frames.

## Step 7: Run HyperFrames Lint & Full Check Gate
- Run both lint and the full automated check suite:
  ```bash
  npx --yes hyperframes@0.10.15 lint
  npx --yes hyperframes@0.10.15 check --json
  ```
- Fix **all** errors before rendering. Review and justify or resolve every warning (layout overflow, contrast, static sweep, missing assets, audio mix).

## Step 8: Render Final MP4
- Draft check (fast, low-memory, single worker):
  ```bash
  npx --yes hyperframes@0.10.15 render --quality draft --workers 1 -o ../../exports/<project-slug>-draft.mp4
  ```
- Final delivery render:
  ```bash
  npx --yes hyperframes@0.10.15 render --quality delivery -o ../../exports/<project-slug>.mp4
  ```

## Step 9: Post-Render Quality Inspection
- Verify container, video stream, resolution, frame rate, duration, and audio stream with `ffprobe`:
  ```bash
  ffprobe -v error -show_format -show_streams ../../exports/<project-slug>.mp4
  ```
- Extract key frames from the rendered MP4 with `ffmpeg` and visually inspect them to confirm:
  - Exact target dimensions and duration match `index.html`.
  - Text, fonts, footage, and graphics rendered with no blank frames or missing assets.
  - Timing, transitions, captions, and audio tracks align cleanly with zero clipping or unintended silence.
