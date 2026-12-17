import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CharSpec, Mood, Pose } from "./types";
import { PropShape } from "./Props";
import { OUTLINE, easeInOut, useLayout } from "./theme";
import { getIdleFloat, getSpringProgress } from "./motionPresets";

const SW = 7;
const ink = { stroke: OUTLINE, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const POSES: Record<Pose, { l: [number, number]; r: [number, number] }> = {
  down: { l: [46, 262], r: [154, 262] },
  up: { l: [28, 92], r: [172, 92] },
  point: { l: [50, 262], r: [198, 168] },
  hold: { l: [76, 238], r: [124, 238] },
  shrug: { l: [30, 204], r: [170, 204] },
  wave: { l: [50, 262], r: [176, 104] },
  think: { l: [50, 262], r: [122, 152] },
  head: { l: [46, 110], r: [154, 110] },
};

const Face: React.FC<{ mood: Mood; blink: boolean; talkOpen: boolean }> = ({ mood, blink, talkOpen }) => {
  const eye = (cx: number, cy: number) => {
    if (mood === "happy" || mood === "excited") {
      return <path key={cx} d={`M${cx - 10} ${cy + 3} Q${cx} ${cy - 10} ${cx + 10} ${cy + 3}`} fill="none" {...ink} strokeWidth={6} />;
    }
    if (blink) return <line key={cx} x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} {...ink} strokeWidth={5} />;
    if (mood === "shock") {
      return (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={12} fill="#fff" {...ink} strokeWidth={5} />
          <circle cx={cx} cy={cy} r={4} fill={OUTLINE} />
        </g>
      );
    }
    if (mood === "smug") {
      return (
        <g key={cx}>
          <circle cx={cx} cy={cy + 1} r={7} fill={OUTLINE} />
          <path d={`M${cx - 11} ${cy - 3} L${cx + 11} ${cy - 3}`} {...ink} strokeWidth={6} />
        </g>
      );
    }
    return <circle key={cx} cx={cx} cy={cy} r={mood === "sad" ? 6 : 6.5} fill={OUTLINE} />;
  };

  const brows: Record<Mood, string[]> = {
    neutral: [],
    happy: [],
    excited: ["M62 66 Q76 56 90 64", "M110 64 Q124 56 138 66"],
    sad: ["M62 76 L88 64", "M138 76 L112 64"],
    angry: ["M60 62 L90 76", "M140 62 L110 76"],
    think: ["M64 66 L88 66", "M112 60 L138 52"],
    shock: ["M64 60 Q76 50 90 60", "M110 60 Q124 50 136 60"],
    smug: ["M62 68 L88 72", "M112 62 L138 58"],
  };

  const mouth = (() => {
    if (talkOpen && mood !== "shock" && mood !== "sad") {
      return <ellipse cx="100" cy="126" rx="11" ry="9" fill="#8B1E2D" {...ink} strokeWidth={5} />;
    }
    switch (mood) {
      case "happy":
        return <path d="M78 116 Q100 142 122 116" fill="none" {...ink} />;
      case "excited":
        return <path d="M76 114 Q100 156 124 114 Z" fill="#8B1E2D" {...ink} />;
      case "shock":
        return <ellipse cx="100" cy="128" rx={talkOpen ? 12 : 9} ry={talkOpen ? 16 : 12} fill="#8B1E2D" {...ink} strokeWidth={5} />;
      case "sad":
        return <path d={talkOpen ? "M84 134 Q100 120 116 134 Z" : "M82 134 Q100 114 118 134"} fill={talkOpen ? "#8B1E2D" : "none"} {...ink} />;
      case "angry":
        return <path d="M82 130 Q100 118 118 130" fill="none" {...ink} />;
      case "think":
        return <path d="M86 126 L114 120" fill="none" {...ink} />;
      case "smug":
        return <path d="M80 122 Q102 136 126 116" fill="none" {...ink} />;
      default:
        return <path d="M86 124 L114 124" fill="none" {...ink} />;
    }
  })();

  return (
    <g>
      <circle cx="62" cy="112" r="9" fill="#FF9FB0" opacity={mood === "happy" || mood === "excited" ? 0.8 : 0.35} />
      <circle cx="138" cy="112" r="9" fill="#FF9FB0" opacity={mood === "happy" || mood === "excited" ? 0.8 : 0.35} />
      {eye(78, 92)}
      {eye(122, 92)}
      {brows[mood].map((d, i) => (
        <path key={i} d={d} fill="none" {...ink} strokeWidth={6} />
      ))}
      {mouth}
    </g>
  );
};

export const Capsule: React.FC<{
  spec: CharSpec;
  index: number;
  dur: number;
  speaking?: boolean;
}> = ({ spec, index, dur, speaking = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLayout();

  const mood = spec.mood ?? "neutral";
  const pose = spec.pose ?? "down";
  const seed = (index * 53 + Math.round(spec.x * 7)) % 97;
  const startY = spec.y ?? 84;

  const prog = spec.to ? easeInOut(frame / Math.max(1, dur - 8)) : 0;
  const x = spec.to ? spec.x + (spec.to[0] - spec.x) * prog : spec.x;
  const y = spec.to ? startY + (spec.to[1] - startY) * prog : startY;
  const walking = !!spec.to && prog > 0 && prog < 1;
  const swing = walking ? Math.sin(frame * 0.55) * 15 : 0;

  const heightPx = L.unit * 0.46 * (spec.scale ?? 1) * L.cs;
  const widthPx = heightPx / 2;

  // Squash-and-stretch entrance + organic idle float
  const enter = getSpringProgress(frame, fps, "CHARACTER_BOUNCE", index * 3);
  const scaleX = interpolate(enter, [0, 0.5, 1], [0.85, 1.07, 1.0]);
  const scaleY = interpolate(enter, [0, 0.5, 1], [1.14, 0.94, 1.0]);
  const enterY = interpolate(enter, [0, 1], [48, 0]);
  const idle = getIdleFloat(frame, fps, heightPx * 0.006, 0.65, seed);
  const jump = mood === "excited" ? Math.abs(Math.sin(frame * 0.28 + seed)) * heightPx * 0.05 : 0;

  const blink = (frame + seed * 11) % 100 < 4;
  const talkOpen = speaking && index === 0 && (Math.floor(frame / 4) + seed) % 2 === 0;
  const flipX = spec.flip ? -1 : 1;

  const wob = (k: number) => Math.sin(frame * 0.1 + seed + k) * 3.5;
  const p = POSES[pose];
  const waveAmp = pose === "wave" ? Math.sin(frame * 0.45) * 14 : 0;
  const lh: [number, number] = [p.l[0] + wob(1), p.l[1] + wob(2)];
  const rh: [number, number] = [p.r[0] + wob(3) + waveAmp, p.r[1] + wob(4)];

  const skin = spec.skin;
  const acc = spec.acc ?? [];
  const hair = spec.hair ?? "none";
  const hairColor = spec.hairColor ?? "#3a2a1e";
  const hat = spec.hat ?? "none";
  const hatColor = spec.hatColor ?? "#E74C3C";

  const arm = (sx: number, sy: number, hx: number, hy: number) => {
    const cx = (sx + hx) / 2 + (sx < 100 ? -10 : 10);
    const cy = (sy + hy) / 2 + 14;
    return <path d={`M${sx} ${sy} Q${cx} ${cy} ${hx} ${hy}`} fill="none" {...ink} strokeWidth={8} />;
  };

  const holdPose = pose === "hold";
  const heldX = holdPose ? 100 : rh[0];
  const heldY = holdPose ? 226 : rh[1] - 24;
  const heldS = holdPose ? 0.66 : 0.52;
  const uid = `c-${index}-${seed}`;

  return (
    <svg
      viewBox="0 0 200 400"
      width={widthPx}
      height={heightPx}
      style={{
        position: "absolute",
        left: L.px(x) - widthPx / 2,
        top: L.py(y) - heightPx * 0.945 - jump + enterY + idle.translateY,
        overflow: "visible",
        transform: `scale(${scaleX * flipX}, ${scaleY}) rotate(${idle.rotateDeg * flipX}deg)`,
        transformOrigin: "50% 94.5%",
        opacity: Math.min(1, enter * 2.5),
      }}
    >
      <defs>
        <radialGradient id={`${uid}-face`} cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="70%" stopColor={skin} stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="100" cy="380" rx="64" ry="10" fill="#000" opacity={0.18} />
      {/* legs */}
      <line x1="82" y1="296" x2={82 + swing} y2="366" {...ink} strokeWidth={8} />
      <line x1="118" y1="296" x2={118 - swing} y2="366" {...ink} strokeWidth={8} />
      <ellipse cx={78 + swing} cy="374" rx="17" ry="8" fill={OUTLINE} />
      <ellipse cx={122 - swing} cy="374" rx="17" ry="8" fill={OUTLINE} />
      {/* body capsule + subtle shading */}
      <rect x="54" y="148" width="92" height="156" rx="44" fill={spec.body} {...ink} />
      <rect x="54" y="148" width="92" height="156" rx="44" fill={`url(#${uid}-body)`} />
      {acc.includes("coat") && (
        <g>
          <rect x="54" y="148" width="92" height="156" rx="44" fill="#FFFFFF" {...ink} />
          <path d="M84 150 L100 204 L116 150 Z" fill={spec.body} {...ink} strokeWidth={5} />
          <line x1="100" y1="204" x2="100" y2="300" {...ink} strokeWidth={4} />
          <rect x="112" y="238" width="22" height="20" rx="3" fill="none" {...ink} strokeWidth={4} />
        </g>
      )}
      {acc.includes("robe") && (
        <g>
          <line x1="84" y1="152" x2="84" y2="302" stroke="#F4C430" strokeWidth={9} />
          <line x1="116" y1="152" x2="116" y2="302" stroke="#F4C430" strokeWidth={9} />
        </g>
      )}
      {acc.includes("tie") && <path d="M94 154 L106 154 L110 210 L100 224 L90 210 Z" fill="#E74C3C" {...ink} strokeWidth={5} />}
      {/* arms */}
      {arm(62, 180, lh[0], lh[1])}
      {arm(138, 180, rh[0], rh[1])}
      {/* held prop */}
      {spec.holding && (
        <g transform={`translate(${heldX - 50 * heldS} ${heldY - 50 * heldS}) scale(${heldS})`}>
          <PropShape name={spec.holding} />
        </g>
      )}
      <circle cx={lh[0]} cy={lh[1]} r="10" fill={skin} {...ink} strokeWidth={5} />
      <circle cx={rh[0]} cy={rh[1]} r="10" fill={skin} {...ink} strokeWidth={5} />
      {/* head + soft face shading */}
      <circle cx="100" cy="95" r="58" fill={skin} {...ink} />
      <circle cx="100" cy="95" r="55" fill={`url(#${uid}-face)`} />
      {hair === "short" && <path d="M42 92 Q40 36 100 34 Q160 36 158 92 Q146 60 100 58 Q54 60 42 92 Z" fill={hairColor} {...ink} strokeWidth={5} />}
      {hair === "long" && (
        <g>
          <path d="M42 92 Q40 36 100 34 Q160 36 158 92 Q146 60 100 58 Q54 60 42 92 Z" fill={hairColor} {...ink} strokeWidth={5} />
          <rect x="38" y="80" width="16" height="74" rx="8" fill={hairColor} {...ink} strokeWidth={5} />
          <rect x="146" y="80" width="16" height="74" rx="8" fill={hairColor} {...ink} strokeWidth={5} />
        </g>
      )}
      {hair === "bun" && (
        <g>
          <circle cx="100" cy="28" r="19" fill={hairColor} {...ink} strokeWidth={5} />
          <path d="M42 92 Q40 36 100 34 Q160 36 158 92 Q146 60 100 58 Q54 60 42 92 Z" fill={hairColor} {...ink} strokeWidth={5} />
        </g>
      )}
      {hair === "curly" && (
        <g fill={hairColor} {...ink} strokeWidth={5}>
          {[[52, 56], [72, 38], [100, 32], [128, 38], [148, 56], [44, 84], [156, 84]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={19} />
          ))}
        </g>
      )}
      {hair === "tuft" && (
        <g fill="none" {...ink} strokeWidth={6}>
          <path d="M100 38 Q84 12 98 4" />
          <path d="M100 38 Q112 14 126 20" />
        </g>
      )}
      {hat === "chef" && (
        <g fill="#FFFFFF" {...ink} strokeWidth={5}>
          <circle cx="72" cy="2" r="22" />
          <circle cx="128" cy="2" r="22" />
          <circle cx="100" cy="-12" r="26" />
          <rect x="64" y="8" width="72" height="42" rx="6" />
        </g>
      )}
      {hat === "tophat" && (
        <g {...ink} strokeWidth={5}>
          <rect x="64" y="-16" width="72" height="62" fill="#222" />
          <rect x="64" y="30" width="72" height="12" fill="#C0392B" />
          <rect x="44" y="42" width="112" height="12" rx="5" fill="#222" />
        </g>
      )}
      {hat === "beanie" && (
        <g {...ink} strokeWidth={5}>
          <circle cx="100" cy="4" r="11" fill="#FFFFFF" />
          <path d="M42 66 Q44 8 100 8 Q156 8 158 66 Z" fill={hatColor} />
          <rect x="40" y="58" width="120" height="16" rx="7" fill="#FFFFFF" />
        </g>
      )}
      {hat === "cap" && (
        <g {...ink} strokeWidth={5}>
          <path d="M44 70 Q48 18 100 18 Q152 18 156 70 Z" fill={hatColor} />
          <path d="M118 64 Q178 58 184 76 L120 78 Z" fill={hatColor} />
        </g>
      )}
      <Face mood={mood} blink={blink} talkOpen={talkOpen} />
      {acc.includes("mustache") && <path d="M72 112 Q86 102 100 112 Q114 102 128 112 Q114 122 100 114 Q86 122 72 112 Z" fill={hairColor} {...ink} strokeWidth={4} />}
      {acc.includes("beard") && <path d="M48 112 Q56 168 100 168 Q144 168 152 112 Q140 140 100 140 Q60 140 48 112 Z" fill={hairColor} {...ink} strokeWidth={5} />}
      {acc.includes("glasses") && (
        <g fill="none" {...ink} strokeWidth={5}>
          <circle cx="78" cy="92" r="19" />
          <circle cx="122" cy="92" r="19" />
          <line x1="97" y1="92" x2="103" y2="92" />
        </g>
      )}
      {acc.includes("bowtie") && (
        <g fill="#2F80ED" {...ink} strokeWidth={5}>
          <path d="M100 160 L78 148 L78 172 Z" />
          <path d="M100 160 L122 148 L122 172 Z" />
        </g>
      )}
    </svg>
  );
};
