#!/usr/bin/env node
/**
 * Reusable TTS generator template for FARAZ_STUDIO_SIGNATURE_NARRATOR.
 * Loads locked voice settings directly from:
 *   hyperframes-workspace/assets/audio/narrator-voice-profile.json
 *
 * Usage:
 *   GEMINI_API_KEY=... node hyperframes-workspace/scripts/generate_signature_narrator.mjs \
 *     --text "Your narration script" \
 *     --out path/to/output.wav \
 *     [--notes "Optional per-take delivery note"]
 *
 *   GEMINI_API_KEY=... node hyperframes-workspace/scripts/generate_signature_narrator.mjs \
 *     --script path/to/script.txt \
 *     --out path/to/output.wav
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROFILE_PATH = path.resolve(__dirname, '../assets/audio/narrator-voice-profile.json');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith('--')) {
      args[k.slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

function pcm16ToWav(pcmBuffer, sampleRate = 24000, channels = 1) {
  const byteRate = sampleRate * channels * 2;
  const blockAlign = channels * 2;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const profile = JSON.parse(fs.readFileSync(PROFILE_PATH, 'utf8'));

  if (args.verify === 'true' || process.argv.includes('--verify')) {
    console.log(JSON.stringify({
      ok: true,
      profileId: profile.profileId,
      model: profile.model,
      apiVersion: profile.apiVersion,
      languageCode: profile.languageCode,
      voiceName: profile.voiceConfig?.prebuiltVoiceConfig?.voiceName,
      referenceSampleExists: fs.existsSync(path.resolve(__dirname, '../..', profile.referenceSample)),
    }, null, 2));
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is required.');
  }
  const scriptText = args.script
    ? fs.readFileSync(args.script, 'utf8').trim()
    : (args.text || '').trim();
  if (!scriptText || !args.out) {
    throw new Error('Provide --text "..." (or --script file.txt) and --out output.wav');
  }

  const direction = args.notes
    ? `${profile.baseStyle} ${args.notes}`
    : profile.baseStyle;
  const prompt = `Voice style: ${direction}\n\nSpeak the following script naturally in one seamless take:\n${scriptText}`;

  const url = `https://generativelanguage.googleapis.com/${profile.apiVersion}/models/${profile.model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          languageCode: profile.languageCode,
          voiceConfig: profile.voiceConfig,
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`TTS API failed (${res.status}): ${await res.text()}`);
  }

  const json = await res.json();
  const inlineData = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
  if (!inlineData?.data) {
    throw new Error('No audio inlineData returned from TTS API.');
  }

  const pcm = Buffer.from(inlineData.data, 'base64');
  const wav = pcm16ToWav(pcm, 24000, 1);
  fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
  fs.writeFileSync(args.out, wav);
  console.log(`Generated ${args.out} (${(pcm.length / (24000 * 2)).toFixed(2)}s, ${profile.voiceConfig.prebuiltVoiceConfig.voiceName})`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
