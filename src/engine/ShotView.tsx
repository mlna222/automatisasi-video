import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { Shot } from "./types";
import { AmbientForeground, AmbientMidground } from "./AmbientLayer";
import { Background } from "./Backgrounds";
import { Capsule } from "./Capsule";
import { Callout } from "./Callouts";
import { MapShot } from "./MapShot";
import { PropIcon } from "./Props";
import { getSpringProgress } from "./motionPresets";
import { pop, useLayout } from "./theme";

export const ShotView: React.FC<{
  shot: Shot;
  dur: number;
  speaking?: boolean;
}> = ({ shot, dur, speaking = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLayout();

  const cam = shot.cam ?? "in";
  const t = Math.min(1, frame / Math.max(1, dur));
  const punchSpring = getSpringProgress(frame, fps, "PUNCH_IMPACT");

  let scale = 1;
  let tx = 0;
  let ty = 0;

  if (cam === "punch") {
    scale = interpolate(punchSpring, [0, 1], [1.0, L.portrait ? 1.09 : 1.12]);
  } else if (L.portrait) {
    const entrySettle = interpolate(frame, [0, 9], [1.04, 1.0], { extrapolateRight: "clamp" });
    if (cam === "in") scale = (1 + 0.055 * t) * entrySettle;
    else if (cam === "out") scale = (1.07 - 0.055 * t) * entrySettle;
    else if (cam === "none") scale = entrySettle;
    else scale = (1.03 + 0.03 * t) * entrySettle;
    if (cam === "panL") tx = L.w * 0.025 * (1 - 2 * t);
    if (cam === "panR") tx = -L.w * 0.025 * (1 - 2 * t);
  } else {
    if (cam === "in") scale = 1 + 0.07 * t;
    else if (cam === "out") scale = 1.07 - 0.07 * t;
    else if (cam === "panL") {
      scale = 1.06;
      tx = L.w * 0.02 * (1 - 2 * t);
    } else if (cam === "panR") {
      scale = 1.06;
      tx = -L.w * 0.02 * (1 - 2 * t);
    }
  }

  const isShaking = shot.shake || cam === "shake";
  const shakeAmp = isShaking ? Math.max(0, 1 - frame / 14) * 14 : 0;
  const sx = Math.sin(frame * 2.3) * shakeAmp;
  const sy = Math.cos(frame * 2.9) * shakeAmp;
  const flash = shot.flash ? interpolate(frame, [0, 8], [0.85, 0], { extrapolateRight: "clamp" }) : 0;

  // 3-layer Parallax transforms (Background 0.55x, Midground 1.0x, Foreground 1.18x)
  const bgScale = 1 + (scale - 1) * 0.6;
  const fgScale = 1 + (scale - 1) * 1.15;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#fff" }}>
      {/* Layer 1: Background + Ambient World (or Vector Map) */}
      <AbsoluteFill
        style={{
          transform: `translate(${tx * 0.55 + sx * 0.6}px, ${ty + sy * 0.6}px) scale(${bgScale})`,
          transformOrigin: "50% 55%",
        }}
      >
        {shot.map ? (
          <MapShot spec={shot.map} L={L} dur={dur} />
        ) : (
          <>
            <Background name={shot.bg} L={L} frame={frame} />
            <AmbientMidground bg={shot.bg} L={L} frame={frame} />
          </>
        )}
      </AbsoluteFill>

      {/* Layer 2: Props + Expressive Capsule Characters */}
      <AbsoluteFill
        style={{
          transform: `translate(${tx + sx}px, ${ty + sy}px) scale(${scale})`,
          transformOrigin: "50% 60%",
        }}
      >
        {(shot.props ?? []).map((p, i) => {
          const delay = Math.round((p.delay ?? 0.15 + i * 0.2) * fps);
          const s = pop(frame, fps, delay);
          const size = L.unit * (p.size ?? 0.2) * (L.portrait ? 1.34 : 1);
          const bob = p.float ? Math.sin(frame * 0.1 + i) * size * 0.06 : 0;
          const jitter = p.shake ? Math.sin(frame * 1.7 + i) * size * 0.03 : 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: L.px(p.x) - size / 2 + jitter,
                top: L.py(p.y) - size / 2 + bob,
                transform: `scale(${Math.max(0, s)})`,
                filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.14))",
              }}
            >
              <PropIcon name={p.name} size={size} rot={p.rot} />
            </div>
          );
        })}
        {(shot.chars ?? []).map((c, i) => (
          <Capsule key={i} spec={c} index={i} dur={dur} speaking={speaking} />
        ))}
      </AbsoluteFill>

      {/* Layer 3: Foreground Depth-of-Field Framing + Callouts */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          transform: `translate(${tx * 1.15 + sx * 1.1}px, ${ty + sy * 1.1}px) scale(${fgScale})`,
          transformOrigin: "50% 60%",
        }}
      >
        {!shot.map && <AmbientForeground bg={shot.bg} L={L} frame={frame} />}
        {(shot.callouts ?? []).map((c, i) => (
          <Callout key={i} spec={c} index={i} />
        ))}
      </AbsoluteFill>

      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
