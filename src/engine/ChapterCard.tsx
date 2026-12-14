import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./Backgrounds";
import { FONT, OUTLINE, pop, useLayout } from "./theme";

export const CHAPTER_CARD_FRAMES = 66; // 2.2s @ 30fps

export const ChapterCard: React.FC<{
  n: number;
  title: string;
  label: string;
  year: string;
  color: string;
}> = ({ n, title, label, year, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLayout();

  const enter = pop(frame, fps, 3);
  const fadeOut = interpolate(
    frame,
    [CHAPTER_CARD_FRAMES - 10, CHAPTER_CARD_FRAMES],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut, overflow: "hidden" }}>
      <Background name="sunburst" L={L} frame={frame} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: `0 ${Math.round(L.w * 0.08)}px`,
          transform: `scale(${Math.max(0.65, enter)})`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: color,
            border: `6px solid ${OUTLINE}`,
            borderRadius: 999,
            padding: `${Math.round(L.unit * 0.014)}px ${Math.round(L.unit * 0.036)}px`,
            boxShadow: `0 8px 0 ${OUTLINE}`,
            fontFamily: FONT,
            fontSize: Math.round(L.unit * 0.048),
            color: OUTLINE,
            letterSpacing: 2,
            marginBottom: Math.round(L.unit * 0.03),
          }}
        >
          ACCIDENT #{String(n).padStart(2, "0")} • {year}
        </div>

        <div
          style={{
            fontFamily: FONT,
            fontSize: Math.round(L.unit * 0.125),
            lineHeight: 1.02,
            color: "#FFFFFF",
            WebkitTextStroke: `${Math.max(10, Math.round(L.unit * 0.016))}px ${OUTLINE}`,
            paintOrder: "stroke fill",
            filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.28))",
            marginBottom: Math.round(L.unit * 0.024),
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "inline-block",
            background: "#2F80ED",
            border: `5px solid ${OUTLINE}`,
            borderRadius: 18,
            padding: `${Math.round(L.unit * 0.012)}px ${Math.round(L.unit * 0.032)}px`,
            boxShadow: `0 7px 0 ${OUTLINE}`,
            fontFamily: FONT,
            fontSize: Math.round(L.unit * 0.044),
            color: "#FFFFFF",
            WebkitTextStroke: `4px ${OUTLINE}`,
            paintOrder: "stroke fill",
          }}
        >
          {label}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
