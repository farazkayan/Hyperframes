# Production Review — Apothecary & Indie Brand Studio Promo (`apothecary_promo.mp4`)

## 1. Creative Direction & Decisions Made

- **Format & Target:** `1080 × 1920` (9:16 vertical), `30 fps`, `24.0s` (`720` frames), H.264 (`yuv420p`) + AAC 48kHz stereo, framed strictly inside Instagram Reels safe zones.
- **Core Thesis:** Rather than flashing a noisy catalog montage, the piece proves the value of **Apothecary & Indie Brand Studio — Studio Pro Pack** by showing raw, unlabeled vessels transforming into cohesive botanical brands right on screen using the product's actual linework, plaques, badges, and frames.
- **Palette & Typography:** Derived directly from the Studio Pro Pack catalog (`Visual-Asset-Catalog.pdf`) — Warm Cream (`#F5EFE6`), Sunlit Linen (`#EDE4D3`), Botanical Sage (`#4A5A49`), Deep Espresso (`#2A1E17`), and Warm Espresso Ink (`#3F2E21`) — paired with **Cormorant Garamond** (editorial serif), **Inter** (clean UI sans), and **IBM Plex Mono** (catalog specimen codes).
- **Concepts Considered & Rejected:**
  - *Rapid 12-asset flash grid in Scene 2:* Rejected during visual review because 0.6s cuts felt frantic and failed legibility/reading-rate checks; replaced with 3 deliberate ~1.12s botanical specimens (`BOT-001` Lavender, `BOT-002` Chamomile, `BOT-003` Eucalyptus) inside concentric Botanical Sage arches.
  - *Synthetic CSS bottle/jar drawings:* Rejected in favor of 4 bespoke studio photographs of blank vessels (amber serum bottle, matte stoneware candle jar, natural kraft soap box, sunlit linen paper surface) with real product artwork applied via `mix-blend-mode: multiply` and realistic bottle curvature lighting so every packaging shot looks physically printed.
  - *Generic SaaS kinetic text / bouncing pills:* Rejected in favor of tactile letterpress settle physics, paper-texture surfaces, and understated editorial pacing.

## 2. Story Arc, Pacing & Sound Design

| Beat | Time | Scene | Purpose & Tactile Cue |
| :--- | :--- | :--- | :--- |
| 01 Hook | `0.0–3.6s` | `scene-01-hook.html` | Blank amber dropper bottle transforms into *VERDANT CALM SERUM* (`PRO-002` + `BOT-001`); headline morphs *"Blank glass."* → *"Signature brand."* Synchronized paper-snap hit at `1.23s`. |
| 02 Linework | `3.6–7.4s` | `scene-02-botanicals.html` | Botanical Sage arch spotlight cycling 3 hand-drawn flora specimens (`BOT-001`, `BOT-002`, `BOT-003`) with format bar (`SVG · EPS · PDF · Transparent PNG`). Subtle brush groove enters. |
| 03 Modular System | `7.4–11.4s` | `scene-03-system.html` | Sunlit letterpress proof builds *ATELIER SOL* step-by-step (*Frame → Flora → Seals*) using `PRO-003`, botanical flourishes, and `BAD-001`/`005`/`008` with synchronized soft wood-stamp clicks. |
| 04 Applications | `11.4–16.4s` | `scene-04-applications.html` | Two conceptual packaging transformations labeled `CONCEPT`: stoneware candle jar (*SOLSTICE*, `PRO-003` + `BOT-002` + `BAD-003`) wipe-cutting cleanly to kraft soap box (*TERRA*, `LBL-009` + `BOT-009` + `BAD-002` + `BAD-009`). |
| 05 Collection & License | `16.4–20.4s` | `scene-05-collection.html` | Deep Espresso studio spread fanning actual catalog pages around luminous cream `PRO-002` + packaging icons (`PKG-001`, `PKG-009`, `PKG-019`, `BAD-035`) highlighting *"Unlimited client brands. 5 Collections · 123 Editable Assets"*. |
| 06 Brand Close | `20.4–24.0s` | `scene-06-cta.html` | Full-circle return to sunlit cotton paper + Botanical Sage arch + `BOT-001` Lavender: *"Apothecary & Indie Brand Studio — Studio Pro · 123 Assets — Explore Studio Pro Pack"*, resolving on a sustained warm Dmaj9 chord fade. |

- **Original Soundtrack (`assets/audio/apothecary-score.wav`):** Synthesized and mastered locally in Python + FFmpeg (100% original, royalty-free) featuring warm felt-piano/Rhodes Dmaj9 voicings, mellow upright bass, soft brushed pulse, and tactile paper-snap / wood-stamp / linen-whoosh accents aligned `+33ms` (1 frame) after key visual landings.

## 3. Measured QA & Verification Results

- **HyperFrames Check (`--safe-zone reels`, headless Chrome active):**
  - `lint`: **0 errors, 0 warnings**
  - `runtime`: **0 errors, 0 warnings**
  - `layout`: **0 errors, 0 warnings**
  - `contrast`: **0 errors, 0 warnings**
  - `craft`: **0 errors, 0 warnings**
  - `audio`: **0 errors, 0 warnings**
- **Encoded Video Stream (`ffprobe` on `apothecary_promo.mp4`):**
  - File size: `9.8 MB` (`10,253,906 bytes`)
  - Resolution & FPS: `1080 × 1920`, `30.00 fps` (`720` frames), `24.000s`
  - Video codec: `H.264` (`yuv420p`, `~3.42 Mbps`)
  - Audio codec: `AAC-LC`, `48,000 Hz`, stereo (`1,126` frames)
- **Encoded Audio Loudness (`ffmpeg ebur128` on `apothecary_promo.mp4`):**
  - Integrated loudness: **`-14.8 LUFS`** (within `-14` to `-16 LUFS` social video target)
  - Loudness range (LRA): **`3.4 LU`**
  - True peak: **`-1.4 dBFS`** (zero clipping, clean headroom below `-1.0 dBTP`)
- **Decoded MP4 Visual Inspection:** Extracted 6 frames directly from the rendered MP4 (`0.0s`, `1.8s`, `5.3s`, `9.9s`, `15.3s`, `22.2s`) and inspected the composite sheet — verified zero black frames, crisp typography, accurate brand ink tones, intact safe margins, and zero overlap.

## 4. Visual Review Iterations Fixed Prior to Render

1. **GSAP Timeline Hygiene:** Moved initial hidden states to standalone `gsap.set(...)` outside timelines and replaced repeated `fromTo` animations with baseline `to` settles to satisfy strict scrub-determinism rules.
2. **Scene 1 & Scene 3 Inner Clearances:** Repositioned *VERDANT* typography inside `PRO-002` and *ATELIER SOL* flora/seals inside `PRO-003` so artwork sits with generous breathing room inside the filigree borders.
3. **Scene 2 Safe Zone & Pacing:** Raised the Sage arch and specimen metadata bar by `46px` so the bottom metadata rests cleanly inside the Instagram Reels UI safe zone (`y < 1248`), and slowed specimen cadence to 3 unhurried botanical reveals.
4. **Scene 4B Shield Alignment:** Centered `BOT-009` olive branch cleanly inside the `LBL-009` laurel shield on the kraft soap box.

## 5. Honest Limitations & Future Upgrade Opportunities

- **Audio Was Measured, Not Heard:** Because this environment has no audio playback device, audio presence, loudness (`-14.8 LUFS`), headroom (`-1.4 dBFS`), and onset timing were verified programmatically via `hyperframes audio` and `ffmpeg ebur128`, not listened to by human ears. Do a quick headphone pass before paid media distribution (or swap `assets/audio/apothecary-score.wav` with any licensed acoustic track if desired).
- **Source Product Folder Contents:** `/product_folders/` contained an already-extracted subset of `Studio Pro Pack` (2 native `2048 × 2048` Warm Espresso PNGs: `PRO-002`, `PRO-003`; the 11-page `Visual-Asset-Catalog.pdf`; and `Studio-Pro-Commercial-License.txt/.pdf`) rather than a ZIP archive of individual SVG/EPS files. All original files in `/product_folders/` were left completely untouched, and the individual botanical, packaging, badge, and frame PNGs used in the promo were extracted cleanly at 300 DPI from the official `Visual-Asset-Catalog.pdf`. If you drop the native vector `.svg` files into `assets/product/` later, you can swap any `<img>` directly for lossless vector scaling.
- **Conceptual Mockup Labeling:** Because the source pack includes digital illustration/frame assets rather than pre-rendered 3D packaging photos, every packaging application in Scenes 1, 3, and 4 is subtly and honestly labeled `CONCEPT`.
- **Weakest Remaining Opportunity:** Scene 4's candle jar and soap box are 2D photographic composites with cylindrical lighting overlays rather than true 3D curved-mesh wraps; if you later want subtle 3D bottle rotation, exporting a short WebGL/Blender vessel turntable and dropping it into `assets/studio/` is a clean drop-in upgrade.
