import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const narration = JSON.parse(
  readFileSync(path.join(root, "src/episodes/ep01/narration.json"), "utf8")
);

const beats = {};
for (const [id, entry] of Object.entries(narration)) {
  const tokens = entry.text.trim().split(/\s+/).filter(Boolean);
  const speed = entry.speed ?? 1;
  const dur = Number(Math.max(2.6, tokens.length / 2.35 / speed + 0.45).toFixed(2));
  const speechSpan = Math.max(1.2, dur - 0.35);
  const perWord = speechSpan / Math.max(1, tokens.length);
  const words = tokens.map((w, idx) => ({
    w,
    s: Number((0.12 + idx * perWord).toFixed(3)),
    e: Number((0.12 + (idx + 1) * perWord).toFixed(3)),
  }));
  beats[id] = { dur, hasAudio: false, words };
}

const outDir = path.join(root, "public/audio");
mkdirSync(outDir, { recursive: true });
writeFileSync(
  path.join(outDir, "timing.json"),
  JSON.stringify({ hasBgm: false, hasSfx: false, beats }, null, 2) + "\n",
  "utf8"
);
const totalSec = Object.entries(beats)
  .filter(([id]) => id !== "cta")
  .reduce((acc, [, b]) => acc + b.dur, 0);
console.log(`Generated timing.json for ${Object.keys(beats).length} beats (~${(totalSec / 60).toFixed(2)} min speech).`);
