import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GoldStage3D } from "./GoldStage3D";

export const YouTubeOutro3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060d" }}>
      <GoldStage3D seed={999} ringOffsetX={0} accentScale={1.05} />

      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          textAlign: "center",
          padding: "130px 140px 0",
          opacity: fadeOut,
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div
          style={{
            color: "#E5C158",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            marginBottom: 20,
            opacity: enter,
          }}
        >
          TERIMA KASIH SUDAH MENONTON
        </div>

        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1.08,
            color: "#FFFFFF",
            textShadow: "0 10px 36px rgba(0, 0, 0, 0.72)",
            opacity: enter,
            transform: `translateY(${(1 - enter) * 28}px)`,
          }}
        >
          Episode Mana <span style={{ color: "#E5C158" }}>Favoritmu?</span>
        </div>

        <div
          style={{
            marginTop: 32,
            padding: "18px 46px",
            borderRadius: 999,
            background: "linear-gradient(90deg, #E5C158, #F4D77B)",
            color: "#090d16",
            fontSize: 34,
            fontWeight: 800,
            boxShadow: "0 10px 30px rgba(229, 193, 88, 0.35)",
            opacity: interpolate(frame, [20, 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Like • Subscribe • Tulis di Komentar
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
