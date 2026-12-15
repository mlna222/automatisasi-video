import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { Shot } from "./types";
import { Background } from "./Backgrounds";
import { Capsule } from "./Capsule";
import { Callout } from "./Callouts";
import { PropIcon } from "./Props";
import { pop, useLayout } from "./theme";

export const ShotView: React.FC<{ shot: Shot; dur: number }> = ({ shot, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLayout();

  const cam = shot.cam ?? "in";
  const t = Math.min(1, frame / Math.max(1, dur));
  let scale = 1;
  let tx = 0;
  if (L.portrait) {
    // Portrait Shorts get a punchy beat-entry settle + subtle dynamic push-in
    const punch = interpolate(frame, [0, 9], [1.045, 1.0], { extrapolateRight: "clamp" });
    if (cam === "in") scale = (1 + 0.05 * t) * punch;
    else if (cam === "out") scale = (1.06 - 0.05 * t) * punch;
    else scale = (1 + 0.04 * t) * punch;
    if (cam === "panL") tx = L.w * 0.025 * (1 - 2 * t);
    if (cam === "panR") tx = -L.w * 0.025 * (1 - 2 * t);
  } else {
    if (cam === "in") scale = 1 + 0.07 * t;
    if (cam === "out") scale = 1.07 - 0.07 * t;
    if (cam === "panL") {
      scale = 1.06;
      tx = L.w * 0.02 * (1 - 2 * t);
    }
    if (cam === "panR") {
      scale = 1.06;
      tx = -L.w * 0.02 * (1 - 2 * t);
    }
  }
  const shakeAmp = shot.shake ? Math.max(0, 1 - frame / 14) * 14 : 0;
  const sx = Math.sin(frame * 2.3) * shakeAmp;
  const sy = Math.cos(frame * 2.9) * shakeAmp;
  const flash = shot.flash ? interpolate(frame, [0, 8], [0.85, 0], { extrapolateRight: "clamp" }) : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#fff" }}>
      <AbsoluteFill style={{ transform: `translate(${tx + sx}px, ${sy}px) scale(${scale})`, transformOrigin: "50% 60%" }}>
        <Background name={shot.bg} L={L} frame={frame} />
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
                filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.12))",
              }}
            >
              <PropIcon name={p.name} size={size} rot={p.rot} />
            </div>
          );
        })}
        {(shot.chars ?? []).map((c, i) => (
          <Capsule key={i} spec={c} index={i} dur={dur} />
        ))}
        {(shot.callouts ?? []).map((c, i) => (
          <Callout key={i} spec={c} index={i} />
        ))}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
