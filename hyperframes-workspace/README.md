# HyperFrames Video Editing Workspace

A permanent, reusable AI-assisted video editing environment built on [HyperFrames by HeyGen](https://github.com/heygen-com/hyperframes) (`hyperframes@0.10.15`).

## Workspace Structure

```text
hyperframes-workspace/
├── projects/
│   ├── _starter/               # Clean official HyperFrames CLI scaffold (template)
│   ├── _smoke-test/            # Setup verification project (draft MP4 rendered & verified)
│   └── <your-video-slug>/      # Each new video lives in its own isolated folder
├── assets/                     # Original untouched source media
│   ├── footage/                # Raw camera clips, screen recordings, B-roll
│   ├── images/                 # Logos, photos, illustrations, textures
│   ├── audio/                  # Voiceovers, dialogue, sound effects (SFX)
│   ├── music/                  # Background music tracks
│   └── fonts/                  # Local .woff2 / .ttf / .otf font files
├── references/                 # Style frames, briefs, scripts, moodboards
├── exports/                    # Rendered draft and final MP4 / WebM files
├── docs/
│   ├── EDITING_CONVENTIONS.md  # Format presets (9:16, 16:9, 1:1) & creative standards
│   └── WORKFLOW.md             # Permanent 9-step production & QA loop
├── scripts/
│   └── setup-windows.ps1       # Safe Windows PowerShell check & setup script for local PC use
├── AI_STUDIO_INSTRUCTIONS.md   # Session handoff guide for Google AI Studio agents
└── README.md
```

## Quick Commands

Run these from inside any project folder (e.g., `cd hyperframes-workspace/projects/<slug>`):

```bash
# Check environment, FFmpeg, FFprobe, and Chrome Headless Shell
npx --yes hyperframes@0.10.15 doctor

# Ensure Chrome Headless Shell is installed
npx --yes hyperframes@0.10.15 browser ensure

# Create a new isolated video project
cd hyperframes-workspace
npx --yes hyperframes@0.10.15 init projects/my-next-video --non-interactive --skip-skills

# Live browser preview (interactive foreground)
npm run dev

# Agent-safe background Studio preview
npx --yes hyperframes@0.10.15 preview --background
npx --yes hyperframes@0.10.15 preview --status
npx --yes hyperframes@0.10.15 preview --stop

# Lint and full verification gate (lint + runtime + layout + contrast)
npx --yes hyperframes@0.10.15 lint
npm run check

# Visual frame snapshots before rendering
npx --yes hyperframes@0.10.15 snapshot --at 0,1,3,5

# Render fast single-worker draft MP4
npx --yes hyperframes@0.10.15 render --quality draft --workers 1 -o ../../exports/my-next-video-draft.mp4

# Render final delivery MP4
npx --yes hyperframes@0.10.15 render --quality delivery -o ../../exports/my-next-video.mp4
```

## Resuming in a New Google AI Studio Session

When you return with a video idea, script, or footage:

1. Upload or place raw media in `hyperframes-workspace/assets/` (never edit raw originals directly).
2. Start your prompt with:
   > *"Read `hyperframes-workspace/AI_STUDIO_INSTRUCTIONS.md` and `/.agents/skills/hyperframes/SKILL.md`. I want to start a new video project called `<name>`..."*
3. The agent will follow the 9-step workflow in `docs/WORKFLOW.md` (brief → asset audit → storyboard → editable composition → preview & snapshots → revisions → lint/check → render → FFprobe & frame QA).

## Running Locally on Windows (Optional / Portability)

This entire workspace can be exported as a ZIP or synced via GitHub to your local Windows computer. Run the included verification and setup script in PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\hyperframes-workspace\scripts\setup-windows.ps1
```

## Official Resources

- GitHub: https://github.com/heygen-com/hyperframes
- Install docs: https://hyper-frames.com/install
- Full documentation index: https://hyperframes.heygen.com/llms.txt
