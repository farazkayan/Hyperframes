# VOICE PROFILE — FARAZ_STUDIO_SIGNATURE_NARRATOR

Permanent, locked short-form AI narrator voice profile for Faraz Studio organic Reels and social content.

## Locked TTS Configuration

- **Profile ID:** `FARAZ_STUDIO_SIGNATURE_NARRATOR`
- **Config File:** `hyperframes-workspace/assets/audio/narrator-voice-profile.json`
- **Model:** `gemini-3.8-flash-tts`
- **API Version:** `v1beta`
- **Language Code:** `en-US`
- **Prebuilt Voice:** `Zephyr`
- **Output Format:** 24 kHz mono 16-bit PCM WAV (resample to 48 kHz stereo when mixing into HyperFrames timelines)

## Approved Reference Audio

- **Primary Reference WAV:** `hyperframes-workspace/assets/audio/FARAZ_STUDIO_SIGNATURE_NARRATOR_reference.wav`
- **Original Audition File:** `hyperframes-workspace/assets/audio/voice-audition/candidate_01_bright_cheeky.wav`
- **Selection Notes:** Chosen over `candidate_02_sarcastic_witty` (`Kore`) and `candidate_03_energetic_playful` (`Aoede`) for its bright, forward, medium-high youthful American female short-form narrator tone.

## Original Voice Design Prompt (`baseStyle`)

> Bright, cheeky, conversational young adult American female social-media narrator. Medium-high pitch, crisp consonants, naturally quick expressive delivery, playful pitch swings, slight sarcastic undertone on jokes, telling a friend a funny relatable story. Never deep, corporate, or robotic.

## How to Reproduce in Any Future Production

Use the reusable TTS template script:

```bash
GEMINI_API_KEY="$GEMINI_API_KEY" node hyperframes-workspace/scripts/generate_signature_narrator.mjs \
  --text "Your narration script here." \
  --out hyperframes-workspace/projects/<slug>/assets/audio/voiceover.wav
```

Or pass `--script path/to/script.txt` and optional `--notes "Slightly faster hook, dry comedic pause before punchline."`.
