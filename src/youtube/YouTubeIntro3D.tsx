import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GoldStage3D } from "./GoldStage3D";

export const YouTubeIntro3D: React.FC = () => {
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
  const ruleWidth = interpolate(frame, [16, 52], [0, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060d" }}>
      <GoldStage3D seed={101} ringOffsetX={0} accentScale={1.15} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 120px",
          opacity: fadeOut,
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div
          style={{
            color: "#E5C158",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            marginBottom: 24,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
          }}
        >
          KOMPILASI DOKUMENTER SEJARAH • YOUTUBE 1080P
        </div>

        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 1.06,
            color: "#FFFFFF",
            textShadow: "0 12px 42px rgba(0, 0, 0, 0.72)",
            opacity: enter,
            transform: `translateY(${(1 - enter) * 36}px) scale(${0.96 + 0.04 * enter})`,
          }}
        >
          10 Asal-Usul{" "}
          <span style={{ color: "#E5C158" }}>Benda Sehari-hari</span>
        </div>

        <div
          style={{
            height: 4,
            width: ruleWidth,
            margin: "34px auto 28px",
            borderRadius: 4,
            background: "linear-gradient(90deg, transparent, #E5C158, transparent)",
          }}
        />

        <div
          style={{
            fontSize: 36,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.88)",
            letterSpacing: "0.02em",
            opacity: interpolate(frame, [28, 50], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Sepatu Hak Tinggi • Kopi • Kancing • Cermin • Garam • Jam Tangan • Kacamata • Payung • Pasta Gigi • Uang Kertas
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
