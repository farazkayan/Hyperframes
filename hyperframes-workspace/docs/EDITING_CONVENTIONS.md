# HyperFrames Editing Conventions

Reusable technical and creative conventions grounded strictly in verified HyperFrames (`v0.10.15`) capabilities.

---

## 1. Standard Aspect Ratios & Canvas Presets

Every composition sets matching `<meta name="viewport">`, `html, body` pixel dimensions, and root `#root` attributes (`data-width`, `data-height`, `data-fps`, `data-duration`).

| Preset | Aspect Ratio | Dimensions | Default FPS | Typical Use |
| :--- | :--- | :--- | :--- | :--- |
| **Vertical** | `9:16` | `1080 × 1920` | `30` (or `60`) | Shorts, Reels, TikTok, mobile stories |
| **Landscape** | `16:9` | `1920 × 1080` | `30` (or `60`) | YouTube, demos, explainers, widescreen launches |
| **Square** | `1:1` | `1080 × 1080` | `30` | Social feeds, LinkedIn, square promos |

### Canvas Boilerplate Snippet

```html
<!-- Vertical (9:16): 1080x1920 | Landscape (16:9): 1920x1080 | Square (1:1): 1080x1080 -->
<meta name="viewport" content="width=1080, height=1920" />
<div
  id="root"
  data-composition-id="main"
  data-start="0"
  data-duration="15"
  data-width="1080"
  data-height="1920"
  data-fps="30"
></div>
```

### Safe Margins
- Keep primary visual action inside the **90% action-safe box**.
- Keep captions, lower thirds, and headline copy inside the **80% title-safe box**.
- For **Vertical (9:16)** social platforms, leave extra breathing room at the bottom (~20%) and right edge (~12%) so platform UI buttons and captions never obscure key titles or subtitles.
- Never draw fake guide lines into the composition (HyperFrames Studio renders safe guides automatically).

---

## 2. Expressive Editing Standards (Using Real HyperFrames Features)

### Dynamic & Kinetic Typography
- Build intentional typographic hierarchy with custom CSS tokens (`--ground`, `--ink`, `--accent`, `--font-display`, `--font-body`) and expose copy via `data-var-text` so titles stay editable in Studio.
- Load custom fonts via `@font-face` referencing files in `assets/fonts/...` (only HyperFrames bundled fonts resolve by bare family name).
- Choreograph word/line entrances, mask reveals (`clip-path` / overflow masks), scale punches, and tracking shifts on a paused GSAP timeline (`gsap.timeline({ paused: true })`).
- Check the HyperFrames registry (`npx hyperframes catalog`) for reusable kinetic title blocks before writing from scratch.

### Smooth, Intentional Transitions
- Structure videos into modular scene sub-compositions (`compositions/scene-01.html`, `compositions/scene-02.html`) mounted in `index.html` with `data-composition-src`.
- Overlap adjacent scene windows intentionally for wipe, push, scale-through, or cross-dissolve transitions; control visual stacking with CSS `z-index`.
- Search `npx hyperframes catalog` for tested transition components (`npx hyperframes add <name>`).

### Motion Graphics, Animated Diagrams & Visual Storytelling
- Use semantic HTML, crisp inline SVG paths, CSS Grid/Flexbox layouts, and GSAP timeline tweens (including SVG `strokeDashoffset` line draws, stepped data callouts, and layered cards).
- Design the final resting layout in CSS first, then animate into and out of it with GSAP so layout checks (`npx hyperframes check`) validate cleanly.
- Use `data-layout-allow-overflow` or `data-layout-allow-overlap` only when visual overlap/bleed is deliberate.

### Video Footage Editing
- Keep raw originals untouched in `hyperframes-workspace/assets/footage/`.
- Place `<video>` tags directly with `class="clip"`, `data-start`, `data-duration`, and `data-media-start` (trim offset in seconds).
- Keep `media.autoProxy: true` in `hyperframes.json` so high-bitrate or unusual codecs decode reliably.
- Never call `.play()`, `.pause()`, or `.currentTime = ...` from JS.
- For footage with spoken audio or nat sound, add `data-has-audio="true"` and omit `muted`. For silent B-roll, include `muted`.

### Animated Captions & Subtitles
- Generate word-level timestamps (`transcript.json`) via `npx hyperframes transcribe` (or import an existing transcript).
- Place caption groups inside a single dedicated host marked with `data-track-kind="captions"` so Studio organizes captions cleanly on one track.
- Highlight active words deterministically using GSAP timeline callbacks/tweens anchored to transcript timestamps; read `/.agents/skills/hyperframes/references/captions.md` before building captions.

### Sound Effects & Audio Synchronization
- Use dedicated `<audio>` elements for music, voiceover, SFX hits, and J/L cuts. **Every `<audio>` must have a unique `id`** or HyperFrames excludes it from the mix.
- Supported audio attributes: `data-start`, `data-duration`, `data-media-start`, `data-volume` (`0` silence, `1` = 0 dB, up to `3.98` = +12 dB), `data-fade-in`, `data-fade-out`, and `data-automation` volume lanes for ducking music under speech.
- Use `npx hyperframes beats` to map music beats (`beats/<audio>.json`), `npx hyperframes audio` to inspect onsets/loudness, and `npx hyperframes normalize-audio` to match loudness across clips.

### Layered Compositions
- Root `index.html` acts as the master timeline holding only scene sub-composition hosts (`data-composition-src`), top-level media, overlays, captions, and audio tracks.
- Use `data-track-kind="graphics"` for scene/overlay hosts and `data-track-kind="captions"` for captions. Use `data-track-index` only for Studio lane organization (non-overlapping clips share a lane); use CSS `z-index` for actual render layering.

### Cinematic Color Treatment
- Apply color grades, film grain, vignettes, and stylized footage looks using `npx hyperframes media-treatment` and compare candidates with `npx hyperframes grade-compare`.
- Read `/.agents/skills/media-use/references/media-treatments.md` before grading or stylizing real footage. Do not improvise ad-hoc CSS/SVG filter chains on footage.

### Creative Camera Movements & Simulated Motion
- Animate camera push-ins, whip pans, subtle handheld drift, parallax depth layers, and 3D perspective using GSAP transforms (`x`, `y`, `scale`, `rotation`, `rotationX`, `rotationY`) on child containers inside `.clip` elements.
- Never animate `left`/`top`/`width`/`height` for camera motion, and never mix static CSS `transform` with GSAP-animated transforms on the same element.
- For fast motion requiring shutter blur, check `npx hyperframes docs motion-blur` for supported motion-blur attributes and tiers.

### Complex HTML/CSS, Canvas, WebGL & Seekable Runtimes
- GSAP, Web Animations API (WAAPI), Lottie, Canvas 2D, and Three.js are supported as long as rendering is 100% deterministic and driven by the composition timeline (`window.__timelines["<id>"]`) rather than `requestAnimationFrame` wall-clock time.
- Forbidden in all compositions: `Date.now()`, unseeded `Math.random()`, `setTimeout`/`setInterval`, `repeat: -1`, and runtime `fetch()` calls.

### AI-Assisted Visual Assets
- Use `npx hyperframes media-use`, `remove-background`, or local/external media tools only when genuinely helpful to the story, and store generated assets inside the project's `assets/` folder separate from original user footage.
- Never silently spend paid API or HeyGen credits without explicit user confirmation.
