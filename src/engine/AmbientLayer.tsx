import React from "react";
import type { BgName } from "./types";
import type { Layout } from "./theme";
import { OUTLINE } from "./theme";

const OUTDOOR: Set<BgName> = new Set(["sky", "mountain", "dusk", "street"]);
const BUSY_EXTRAS: Set<BgName> = new Set(["street", "hall", "office", "restaurant", "factory"]);
const STEAM_SCENES: Set<BgName> = new Set(["lab", "kitchen"]);

const SwayingTree: React.FC<{
  x: number;
  groundY: number;
  scale: number;
  frame: number;
  seed: number;
}> = ({ x, groundY, scale, frame, seed }) => {
  const sway = Math.sin(frame * 0.08 + seed) * 3.8;
  const h = 160 * scale;
  return (
    <g transform={`translate(${x}, ${groundY}) rotate(${sway})`}>
      <rect x={-10 * scale} y={-h * 0.52} width={20 * scale} height={h * 0.52} rx={6} fill="#7B4E2D" stroke={OUTLINE} strokeWidth={4} />
      <circle cx={0} cy={-h * 0.72} r={42 * scale} fill="#44A854" stroke={OUTLINE} strokeWidth={4} />
      <circle cx={-26 * scale} cy={-h * 0.56} r={30 * scale} fill="#56BC66" stroke={OUTLINE} strokeWidth={4} />
      <circle cx={28 * scale} cy={-h * 0.56} r={28 * scale} fill="#3C994B" stroke={OUTLINE} strokeWidth={4} />
    </g>
  );
};

const DriftingLeaves: React.FC<{ w: number; h: number; frame: number; tint: string }> = ({ w, h, frame, tint }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const lx = ((w * (0.12 * i + 0.08) + frame * (2.2 + (i % 3) * 0.6)) % (w + 120)) - 60;
      const ly = ((h * (0.09 * i + 0.1) + frame * (1.1 + (i % 2) * 0.5) + Math.sin(frame * 0.1 + i) * 18) % (h * 0.75)) + h * 0.04;
      const rot = frame * (2.4 + (i % 2) * 1.4) + i * 40;
      return (
        <ellipse
          key={i}
          cx={lx}
          cy={ly}
          rx={12}
          ry={6}
          fill={tint}
          stroke={OUTLINE}
          strokeWidth={2.5}
          opacity={0.82}
          transform={`rotate(${rot} ${lx} ${ly})`}
        />
      );
    })}
  </g>
);

const DistantBirds: React.FC<{ w: number; py: (y: number) => number; frame: number }> = ({ w, py, frame }) => (
  <g stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.75}>
    {[0, 1, 2].map((i) => {
      const bx = ((w * (0.2 + i * 0.18) + frame * (1.8 + i * 0.3)) % (w + 160)) - 80;
      const by = py(14 + i * 4) + Math.sin(frame * 0.14 + i) * 8;
      const flap = Math.sin(frame * 0.35 + i * 2) * 7;
      return <path key={i} d={`M${bx - 14} ${by + flap} Q${bx - 6} ${by - 6} ${bx} ${by} Q${bx + 6} ${by - 6} ${bx + 14} ${by + flap}`} />;
    })}
  </g>
);

const BackgroundExtras: React.FC<{ L: Layout; frame: number; groundY: number }> = ({ L, frame, groundY }) => {
  const { w, unit } = L;
  const scale = (unit / 1080) * (L.portrait ? 0.56 : 0.48);
  return (
    <g opacity={0.78}>
      {[0, 1].map((i) => {
        const dir = i === 0 ? 1 : -1;
        const raw = ((frame * 2.1 + i * 420) % (w + 300)) - 150;
        const x = dir === 1 ? raw : w - raw;
        const walkBob = Math.abs(Math.sin(frame * 0.22 + i)) * 6 * scale;
        const legSwing = Math.sin(frame * 0.25 + i) * 14 * scale;
        const bodyColor = i === 0 ? "#6C8AE4" : "#E67E73";
        return (
          <g key={i} transform={`translate(${x}, ${groundY - walkBob}) scale(${scale})`}>
            <ellipse cx={0} cy={0} rx={34} ry={6} fill="#000" opacity={0.14} />
            <line x1={-12} y1={-48} x2={-12 + legSwing} y2={-4} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <line x1={12} y1={-48} x2={12 - legSwing} y2={-4} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <rect x={-30} y={-148} width={60} height={104} rx={28} fill={bodyColor} stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={-184} r={36} fill="#F9DFC6" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={dir * 10} cy={-186} r={4} fill={OUTLINE} />
            <circle cx={dir * 22} cy={-186} r={4} fill={OUTLINE} />
          </g>
        );
      })}
    </g>
  );
};

export const AmbientMidground: React.FC<{ bg: BgName; L: Layout; frame: number }> = ({ bg, L, frame }) => {
  const { w, h, px, py, unit } = L;
  const groundY = py(bg === "sky" || bg === "mountain" || bg === "night" ? 80 : 82);

  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {OUTDOOR.has(bg) && (
        <>
          <SwayingTree x={px(10)} groundY={groundY} scale={(unit / 1080) * (L.portrait ? 0.95 : 1.15)} frame={frame} seed={1} />
          <SwayingTree x={px(91)} groundY={groundY} scale={(unit / 1080) * (L.portrait ? 0.85 : 1.0)} frame={frame} seed={3} />
          <DriftingLeaves w={w} h={h} frame={frame} tint={bg === "dusk" ? "#F59E0B" : "#6BD46E"} />
          <DistantBirds w={w} py={py} frame={frame} />
        </>
      )}

      {BUSY_EXTRAS.has(bg) && <BackgroundExtras L={L} frame={frame} groundY={groundY} />}

      {STEAM_SCENES.has(bg) && (
        <g>
          {Array.from({ length: 7 }, (_, i) => {
            const x = px(18 + i * 11) + Math.sin(frame * 0.1 + i) * 14;
            const y = groundY - ((frame * 2.4 + i * 75) % (h * 0.55));
            const r = 10 + (i % 3) * 6;
            return <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.34} stroke={OUTLINE} strokeWidth={2} />;
          })}
        </g>
      )}

      {(bg === "office" || bg === "church" || bg === "hall") && (
        <g fill="#FFE89E" opacity={0.55}>
          {Array.from({ length: 12 }, (_, i) => {
            const dx = ((px(12 + i * 7) + frame * 0.45) % w);
            const dy = py(12 + ((i * 19) % 58)) + Math.sin(frame * 0.08 + i) * 10;
            return <circle key={i} cx={dx} cy={dy} r={3 + (i % 3) * 2} />;
          })}
        </g>
      )}

      {bg === "night" && (
        <g fill="#E0F2FE" opacity={0.7}>
          {Array.from({ length: 14 }, (_, i) => {
            const sx = (px(8 * i + 4) + Math.sin(frame * 0.06 + i) * 24) % w;
            const sy = ((py(10) + frame * (1.4 + (i % 3) * 0.5) + i * 95) % (h * 0.8));
            return <circle key={i} cx={sx} cy={sy} r={3.5 + (i % 3) * 1.5} />;
          })}
        </g>
      )}

      {bg === "sunburst" && (
        <g fill="#FFFFFF" opacity={0.7}>
          {Array.from({ length: 8 }, (_, i) => {
            const ang = frame * 0.02 + (i * Math.PI) / 4;
            const sx = w / 2 + Math.cos(ang) * unit * 0.44;
            const sy = py(42) + Math.sin(ang) * unit * 0.36;
            const s = 10 + Math.sin(frame * 0.2 + i) * 4;
            return <polygon key={i} points={`${sx},${sy - s} ${sx + s * 0.35},${sy - s * 0.35} ${sx + s},${sy} ${sx + s * 0.35},${sy + s * 0.35} ${sx},${sy + s} ${sx - s * 0.35},${sy + s * 0.35} ${sx - s},${sy} ${sx - s * 0.35},${sy - s * 0.35}`} />;
          })}
        </g>
      )}
    </svg>
  );
};

export const AmbientForeground: React.FC<{ bg: BgName; L: Layout; frame: number }> = ({ bg, L, frame }) => {
  const { w, h } = L;
  const leafSway = Math.sin(frame * 0.09) * 5;

  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* Soft edge vignette for depth */}
      <defs>
        <radialGradient id={`vig-${bg}`} cx="50%" cy="48%" r="72%">
          <stop offset="68%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill={`url(#vig-${bg})`} />

      {/* Subtle swaying foreground foliage framing in outdoor scenes */}
      {OUTDOOR.has(bg) && (
        <g opacity={0.88}>
          <g transform={`translate(-18, ${h * 0.14}) rotate(${leafSway})`}>
            <ellipse cx={36} cy={0} rx={52} ry={22} fill="#2D8A3E" stroke={OUTLINE} strokeWidth={4} />
            <ellipse cx={20} cy={38} rx={44} ry={18} fill="#3CA34E" stroke={OUTLINE} strokeWidth={4} />
          </g>
          <g transform={`translate(${w + 18}, ${h * 0.24}) rotate(${-leafSway})`}>
            <ellipse cx={-38} cy={0} rx={54} ry={22} fill="#2D8A3E" stroke={OUTLINE} strokeWidth={4} />
            <ellipse cx={-22} cy={40} rx={44} ry={18} fill="#3CA34E" stroke={OUTLINE} strokeWidth={4} />
          </g>
        </g>
      )}
    </svg>
  );
};
