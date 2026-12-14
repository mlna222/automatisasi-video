import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GoldStage3D } from "./GoldStage3D";

export type ChapterBumperProps = {
  partNumber: number;
  title: string;
  subtitle: string;
};

export const YouTubeChapterBumper3D: React.FC<ChapterBumperProps> = ({
  partNumber,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 105, mass: 0.85 },
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const label = `PART ${String(partNumber).padStart(2, "0")} / 10`;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060d" }}>
      <GoldStage3D seed={200 + partNumber} ringOffsetX={4.2} accentScale={0.95} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 140px",
          opacity: fadeOut,
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(229, 193, 88, 0.16)",
            border: "2px solid rgba(229, 193, 88, 0.75)",
            color: "#F3D97E",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "0.22em",
            marginBottom: 28,
            opacity: enter,
            transform: `translateX(${(1 - enter) * -36}px)`,
          }}
        >
          {label}
        </div>

        <div
          style={{
            maxWidth: 1180,
            fontSize: 92,
            fontWeight: 900,
            lineHeight: 1.08,
            color: "#FFFFFF",
            textShadow: "0 10px 36px rgba(0, 0, 0, 0.75)",
            opacity: enter,
            transform: `translateY(${(1 - enter) * 28}px)`,
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: 24,
            maxWidth: 1040,
            fontSize: 36,
            fontWeight: 500,
            color: "rgba(235, 240, 255, 0.85)",
            opacity: interpolate(frame, [14, 34], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {subtitle}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
