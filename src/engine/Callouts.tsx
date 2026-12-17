import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CalloutSpec } from "./types";
import { FONT, OUTLINE, easeOut, pop, useLayout } from "./theme";
import { PropIcon } from "./Props";

const outlined = (color: string, px: number): React.CSSProperties => ({
  color,
  fontFamily: FONT,
  WebkitTextStroke: `${px}px ${OUTLINE}`,
  paintOrder: "stroke fill",
  letterSpacing: 1,
  lineHeight: 1,
  whiteSpace: "nowrap",
});

export const Callout: React.FC<{ spec: CalloutSpec; index: number }> = ({ spec, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLayout();
  const delay = Math.round((spec.delay ?? 0.35 + index * 0.35) * fps);
  const s = pop(frame, fps, delay);
  const size = (spec.size ?? 1) * L.unit * (L.portrait ? 1.12 : 1);
  const rot = spec.rot ?? (index % 2 ? 3 : -4);
  const left = L.px(spec.x);
  const top = L.py(spec.y);
  const wrap: React.CSSProperties = {
    position: "absolute",
    left,
    top,
    transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${Math.max(0, s)})`,
    opacity: Math.min(1, Math.max(0, s * 2)),
  };

  switch (spec.kind) {
    case "badge": {
      const longPortrait = L.portrait && (spec.text ?? "").length > 14;
      const badgeLeft = longPortrait ? Math.min(Math.max(left, L.w * 0.38), L.w * 0.56) : left;
      return (
        <div style={{ ...wrap, left: badgeLeft }}>
          <div
            style={{
              background: spec.color ?? "#2FB36D",
              border: `${size * 0.006}px solid ${OUTLINE}`,
              borderRadius: size * 0.05,
              padding: `${size * 0.014}px ${size * 0.03}px`,
              boxShadow: `0 ${size * 0.008}px 0 ${OUTLINE}`,
              ...outlined(spec.textColor ?? "#FFFFFF", size * 0.004),
              fontSize: size * (longPortrait ? 0.042 : 0.05),
              maxWidth: L.portrait ? L.w * 0.78 : undefined,
              whiteSpace: longPortrait ? "normal" : "nowrap",
              textAlign: "center",
            }}
          >
            {spec.text}
          </div>
        </div>
      );
    }
    case "year":
      return (
        <div style={wrap}>
          <div style={{ ...outlined(spec.color ?? "#FFD43B", size * 0.014), fontSize: size * 0.17 }}>{spec.text}</div>
        </div>
      );
    case "counter": {
      const t = easeOut((frame - delay) / (fps * 1.6));
      const v = Math.round((spec.from ?? 0) + ((spec.to ?? 0) - (spec.from ?? 0)) * t);
      return (
        <div style={wrap}>
          <div
            style={{
              background: spec.color ?? "#FF4D4D",
              border: `${size * 0.007}px solid ${OUTLINE}`,
              borderRadius: size * 0.04,
              padding: `${size * 0.016}px ${size * 0.035}px`,
              boxShadow: `0 ${size * 0.01}px 0 ${OUTLINE}`,
              ...outlined("#FFFFFF", size * 0.005),
              fontSize: size * 0.085,
            }}
          >
            {spec.prefix}
            {v}
            {spec.suffix}
          </div>
        </div>
      );
    }
    case "burst": {
      const pts = Array.from({ length: 24 }, (_, k) => {
        const a = (k / 24) * Math.PI * 2;
        const r = k % 2 ? 38 : 50;
        return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`;
      }).join(" ");
      const d = size * 0.34;
      return (
        <div style={{ ...wrap, width: d, height: d }}>
          <svg viewBox="0 0 100 100" width={d} height={d} style={{ position: "absolute", inset: 0, transform: `rotate(${frame * 0.6}deg)` }}>
            <polygon points={pts} fill={spec.color ?? "#FF4D4D"} stroke={OUTLINE} strokeWidth={2.5} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...outlined(spec.textColor ?? "#FFFFFF", size * 0.004), fontSize: size * 0.06, whiteSpace: "normal", padding: d * 0.18 }}>
            {spec.text}
          </div>
        </div>
      );
    }
    case "arrow": {
      const d = size * 0.2;
      return (
        <div style={{ ...wrap, transform: `translate(-50%, -50%) rotate(${spec.rot ?? 0}deg) scale(${Math.max(0, s)}) translateY(${Math.sin(frame * 0.2) * 6}px)` }}>
          <svg viewBox="0 0 100 60" width={d} height={d * 0.6} style={{ overflow: "visible" }}>
            <path d="M4 30 H64 M44 8 L74 30 L44 52" fill="none" stroke={OUTLINE} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 30 H64 M44 8 L74 30 L44 52" fill="none" stroke={spec.color ?? "#FF4D4D"} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    }
    case "xmark": {
      const d = size * 0.2;
      return (
        <div style={wrap}>
          <svg viewBox="0 0 100 100" width={d} height={d}>
            <path d="M18 18 L82 82 M82 18 L18 82" stroke={OUTLINE} strokeWidth={26} strokeLinecap="round" />
            <path d="M18 18 L82 82 M82 18 L18 82" stroke="#FF3B3B" strokeWidth={15} strokeLinecap="round" />
          </svg>
        </div>
      );
    }
    case "check": {
      const d = size * 0.2;
      return (
        <div style={wrap}>
          <svg viewBox="0 0 100 100" width={d} height={d}>
            <path d="M16 54 L40 78 L86 24" fill="none" stroke={OUTLINE} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 54 L40 78 L86 24" fill="none" stroke="#2FD27A" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    }
    case "bubble": {
      const d = size * 0.22;
      return (
        <div style={wrap}>
          <div style={{ position: "relative", width: d, height: d, background: "#FFFFFF", border: `${size * 0.007}px solid ${OUTLINE}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {spec.icon ? <PropIcon name={spec.icon} size={d * 0.66} /> : <div style={{ ...outlined("#222", 0), WebkitTextStroke: "0", fontSize: d * 0.3, whiteSpace: "normal", textAlign: "center" }}>{spec.text}</div>}
            <div style={{ position: "absolute", bottom: -d * 0.12, left: d * 0.16, width: d * 0.2, height: d * 0.2, background: "#FFFFFF", border: `${size * 0.006}px solid ${OUTLINE}`, borderRadius: "50%" }} />
            <div style={{ position: "absolute", bottom: -d * 0.26, left: d * 0.06, width: d * 0.1, height: d * 0.1, background: "#FFFFFF", border: `${size * 0.005}px solid ${OUTLINE}`, borderRadius: "50%" }} />
          </div>
        </div>
      );
    }
    default:
      return null;
  }
};
