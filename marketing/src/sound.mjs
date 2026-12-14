// Adds music + sound effects to the rendered (silent) videos.
//
// Sounds are looked up by name: marketing/audio/<name>.(mp3|wav|ogg|m4a) first (e.g. a Pixabay download),
// then marketing/audio/builtin/<name>.wav (original sounds from make_audio.py).
// Optional marketing/audio/settings.json tunes a downloaded track, e.g.
//   { "music-promo": { "start": 12.5, "volume": 0.6 } }   → skip the first 12.5 s of the song
//
// Output is loudness-normalised to -14 LUFS (YouTube / Instagram target) with peaks under -1.5 dBTP.

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EXT = [".mp3", ".wav", ".ogg", ".m4a"];

export function soundFinder(audioDir) {
  const settingsFile = path.join(audioDir, "settings.json");
  const settings = fs.existsSync(settingsFile) ? JSON.parse(fs.readFileSync(settingsFile, "utf8")) : {};
  const used = new Map();
  const find = (name) => {
    for (const e of EXT) {
      const f = path.join(audioDir, name + e);
      if (fs.existsSync(f)) return (used.set(name, "yours: " + path.basename(f)), f);
    }
    const b = path.join(audioDir, "builtin", name + ".wav");
    if (fs.existsSync(b)) return (used.set(name, "built-in"), b);
    throw new Error(`No sound "${name}" in ${audioDir} (run: python marketing/src/make_audio.py)`);
  };
  return { find, settings: (name) => settings[name] ?? {}, used };
}

// ── Cue sheets: [sound, time in seconds, volume]. Times follow the animation timings in render.mjs. ──
const series = (sound, start, step, count, vol) => Array.from({ length: count }, (_, i) => [sound, +(start + i * step).toFixed(2), vol]);

export const CUES = {
  promo: {
    music: "music-promo",
    cues: [
      ["whoosh", 3.6, 0.5], // → sightseeing
      ["pop", 4.2, 0.45], // "Sightseeing tours" tag
      ...series("tick", 5.2, 0.18, 6, 0.28), // the six stops
      ["whoosh", 7.6, 0.5], // → heads up
      ["pop", 8.2, 0.5], // "Heads up"
      ["impact", 11.45, 0.85], // "We can."
      ["carpass", 12.35, 0.65], // cab drives in
      ["whoosh", 15.1, 0.45], // → fleet
      ["pop", 15.7, 0.4],
      ...series("tick", 16.5, 0.25, 6, 0.25), // seat rows
      ["whoosh", 20.1, 0.45], // → services
      ...series("pop", 21.5, 0.22, 4, 0.4), // service icons
      ["whoosh", 24.1, 0.45], // → call to action
      ["ding", 25.6, 0.6], // WhatsApp button
      ["shimmer", 28.1, 0.55], // Thakur Ventures logo
    ],
  },
  short: {
    music: "music-short",
    cues: [
      ["whoosh", 2.75, 0.5], // → heads up
      ["pop", 3.3, 0.5],
      ["impact", 6.45, 0.75], // "Book a local Nandu cab"
      ["carpass", 7.15, 0.6],
      ["pop", 8.4, 0.35], // chips
      ["whoosh", 10.1, 0.45], // → end card
      ["shimmer", 10.8, 0.45], // logo
      ["ding", 12.3, 0.6], // WhatsApp button
    ],
  },
};

/** Mux music + cues onto a silent video. Resolves when ffmpeg finishes. */
export function addSound({ silent, out, duration, sheet, sounds }) {
  const music = sounds.find(sheet.music);
  const ms = sounds.settings(sheet.music);
  const args = ["-y", "-loglevel", "error", "-i", silent, "-i", music];
  const fmt = "aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo";
  const chains = [
    `[1:a]${fmt},atrim=start=${ms.start ?? 0},asetpts=PTS-STARTPTS,volume=${ms.volume ?? 0.55},apad,atrim=0:${duration},afade=t=out:st=${duration - 1.5}:d=1.5[m]`,
  ];
  const labels = ["[m]"];
  sheet.cues.forEach(([name, at, vol], i) => {
    args.push("-i", sounds.find(name));
    const s = sounds.settings(name);
    const delay = Math.round(at * 1000);
    chains.push(`[${i + 2}:a]${fmt},volume=${(vol * (s.volume ?? 1)).toFixed(3)},adelay=${delay}:all=1[c${i}]`);
    labels.push(`[c${i}]`);
  });
  chains.push(
    `${labels.join("")}amix=inputs=${labels.length}:normalize=0:duration=first,alimiter=limit=0.89,loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.79:attack=1:release=60:level=false,aresample=48000[a]`,
  );
  args.push("-filter_complex", chains.join(";"), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
    "-t", String(duration), "-movflags", "+faststart", out);
  return new Promise((resolve, reject) => {
    const ff = spawn("ffmpeg", args, { stdio: ["ignore", "inherit", "inherit"] });
    ff.on("close", (c) => (c ? reject(new Error(`ffmpeg exited ${c} for ${out}`)) : resolve()));
  });
}

/**
 * Light copy for WhatsApp Status / chats: 720×1280, H.264 Main, ~1.3 Mbps, AAC 128k.
 * A 30 s video comes out around 4–5 MB (WhatsApp rejects or heavily re-compresses big files).
 */
export function whatsappVersion(src, dest) {
  const args = ["-y", "-loglevel", "error", "-i", src,
    "-vf", "scale=720:-2:flags=lanczos", "-c:v", "libx264", "-profile:v", "main", "-level", "3.1", "-pix_fmt", "yuv420p",
    "-preset", "slow", "-crf", "24", "-maxrate", "1.3M", "-bufsize", "2.6M", "-r", "30",
    "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-movflags", "+faststart", dest];
  return new Promise((resolve, reject) => {
    const ff = spawn("ffmpeg", args, { stdio: ["ignore", "inherit", "inherit"] });
    ff.on("close", (c) => (c ? reject(new Error(`ffmpeg exited ${c} for ${dest}`)) : resolve()));
  });
}
