import { readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const glossary = JSON.parse(readFileSync(path.join(root, "scripts/glossary.json"), "utf8"));
const timing = JSON.parse(readFileSync(path.join(root, "public/audio/timing.json"), "utf8"));
const narration = JSON.parse(readFileSync(path.join(root, "src/episodes/ep01/narration.json"), "utf8"));
const scriptSrc = readFileSync(path.join(root, "src/episodes/ep01/script.ts"), "utf8");

const errors = [];
const warnings = [];

// 1. Check all narration entries for typos & broken years
const COMMA_YEAR_RE = /\b[12],\d{3}\b/;
const YEAR_3DIGIT_RE = /\b(18|19|20)\d\b(?![\d])/;
for (const [id, item] of Object.entries(narration)) {
  const lower = item.text.toLowerCase();
  for (const [typo, fix] of Object.entries(glossary.common_typos)) {
    if (new RegExp(`\\b${typo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower)) {
      errors.push(`[${id}] Typo '${typo}' -> '${fix}'`);
    }
  }
  const mComma = item.text.match(COMMA_YEAR_RE);
  if (mComma) errors.push(`[${id}] Year formatted with comma: '${mComma[0]}'`);
  const m3 = item.text.match(YEAR_3DIGIT_RE);
  if (m3) errors.push(`[${id}] Possible truncated 3-digit year: '${m3[0]}'`);
}

// 2. Parse each B("id", { ... }, [false]) reliably via paren depth
const falseBeats = new Set();
const camByBeat = {};
let pos = 0;
while (true) {
  const idx = scriptSrc.indexOf("B(", pos);
  if (idx === -1) break;
  // Make sure it's the function call B(, not part of an identifier
  if (idx > 0 && /[A-Za-z0-9_]/.test(scriptSrc[idx - 1])) {
    pos = idx + 2;
    continue;
  }
  let depth = 0;
  let end = idx + 1;
  let inStr = false;
  let strCh = "";
  for (; end < scriptSrc.length; end++) {
    const ch = scriptSrc[end];
    if (inStr) {
      if (ch === "\\" && end + 1 < scriptSrc.length) {
        end++;
        continue;
      }
      if (ch === strCh) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = true;
      strCh = ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") {
      depth--;
      if (depth === 0) break;
    }
  }
  const callText = scriptSrc.slice(idx, end + 1);
  const idMatch = callText.match(/^B\(\s*"([^"]+)"/);
  if (idMatch) {
    const id = idMatch[1];
    if (/,\s*false\s*\)$/.test(callText)) falseBeats.add(id);
    const cm = callText.match(/cam:\s*"([^"]+)"/);
    camByBeat[id] = cm ? cm[1] : "in";
  }
  pos = end + 1;
}

const SHORT_NAMES = [
  { label: "Short01 (POST-IT)", prefix: "c1", invention: "post-it" },
  { label: "Short02 (MICROWAVE)", prefix: "c2", invention: "microwave" },
  { label: "Short03 (CHIPS)", prefix: "c3", invention: "potato chip" },
  { label: "Short04 (VELCRO)", prefix: "c4", invention: "velcro" },
  { label: "Short05 (PENICILLIN)", prefix: "c5", invention: "penicillin" },
  { label: "Short06 (POPSICLE)", prefix: "c6", invention: "popsicle" },
];

const fps = glossary.rules.target_fps || 30;
const getLongFrames = (id) => Math.max(30, Math.round((timing.beats[id]?.dur ?? 4) * fps));
const getShortFrames = (id) => {
  const bt = timing.beats[id];
  if (!bt) return 120;
  const lastEnd = bt.words?.length ? bt.words[bt.words.length - 1].e : bt.dur - 0.3;
  const trimmed = Math.max(Math.min(bt.dur, lastEnd + 0.14), bt.dur - 0.28);
  return Math.max(30, Math.round(trimmed * fps));
};

console.log("=".repeat(78));
console.log("GLARYS PRE-RENDER QA GATE v3.5");
console.log("=".repeat(78));

for (const sh of SHORT_NAMES) {
  const allIds = Object.keys(timing.beats).filter((k) => k.startsWith(`${sh.prefix}_`));
  const shortIds = allIds.filter((id) => !falseBeats.has(id));
  const totalF = shortIds.reduce((a, id) => a + getShortFrames(id), 0);
  const totalSec = totalF / fps;
  const joined = shortIds.map((id) => narration[id]?.text ?? "").join(" ");
  const wordCount = joined.split(/\s+/).filter(Boolean).length;
  const wpm = Math.round((wordCount / totalSec) * 600) / 10;

  const hookText = (narration[shortIds[0]]?.text ?? "").toLowerCase();
  if (hookText.includes(sh.invention)) {
    errors.push(`[${sh.label}] Spoiler in hook beat: '${sh.invention}' mentioned too early`);
  }

  const joinedLow = joined.toLowerCase();
  for (const phrase of glossary.forbidden_short_cta_phrases) {
    if (joinedLow.includes(phrase.toLowerCase())) {
      errors.push(`[${sh.label}] Forbidden verbal CTA in Short: '${phrase}'`);
    }
  }

  let prevCam = null;
  for (const id of shortIds) {
    const cam = camByBeat[id] ?? "in";
    if (glossary.rules.disallow_consecutive_same_cam && cam === prevCam) {
      errors.push(`[${sh.label}/${id}] Consecutive identical cam '${cam}' (preceded by '${prevCam}')`);
    }
    prevCam = cam;
  }

  if (totalSec < glossary.rules.min_short_seconds || totalSec > glossary.rules.max_short_seconds) {
    errors.push(`[${sh.label}] Duration ${totalSec.toFixed(2)}s out of ${glossary.rules.min_short_seconds}-${glossary.rules.max_short_seconds}s`);
  }
  if (wpm < glossary.rules.min_wpm || wpm > glossary.rules.max_wpm) {
    warnings.push(`[${sh.label}] WPM ${wpm} outside ${glossary.rules.min_wpm}-${glossary.rules.max_wpm}`);
  }

  const badge = totalSec >= glossary.rules.min_short_seconds && totalSec <= glossary.rules.max_short_seconds ? "OK" : "OUT";
  console.log(`  * ${sh.label.padEnd(20)} | ${String(shortIds.length).padStart(2)} beats | ${totalSec.toFixed(2).padStart(5)}s (${String(totalF).padStart(4)}f) | ${String(wordCount).padStart(3)} words | ~${wpm.toFixed(1).padStart(5)} WPM | [${badge}]`);
}

let longF = ["i1", "i2", "i3", "i4", "o1", "o2", "o3", "o4"].reduce((a, id) => a + getLongFrames(id), 0);
longF += 6 * 66;
for (const sh of SHORT_NAMES) {
  longF += Object.keys(timing.beats)
    .filter((k) => k.startsWith(`${sh.prefix}_`))
    .reduce((a, id) => a + getLongFrames(id), 0);
}
const longSec = longF / fps;
if (longSec < glossary.rules.min_long_seconds) {
  errors.push(`[LongEpisode] Duration ${longSec.toFixed(2)}s < ${glossary.rules.min_long_seconds}s`);
}
console.log("-".repeat(78));
console.log(`  * LongEpisode (720p)   | 75 beats + 6 cards | ${longSec.toFixed(2)}s (${longF}f) [OK >= 480s]`);
console.log(`  Errors: ${errors.length} | Warnings: ${warnings.length}`);

for (const w of warnings) console.log(`  [WARN] ${w}`);
for (const e of errors) console.log(`  [ERR ] ${e}`);

if (errors.length > 0) process.exit(1);
console.log("QA PASSED!");
