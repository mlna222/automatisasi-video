import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, OUTLINE, pop } from "./theme";

export const ShortTopChrome: React.FC<{
  partNumber: number;
  label: string;
  accentColor: string;
  totalFrames: number;
}> = ({ partNumber, label, accentColor, totalFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, totalFrames - 1)) * 100));
  const pillEnter = pop(frame, fps, 2);

  const miniProgress = interpolate(frame, [fps * 3.8, fps * 4.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillScale = Math.max(0, pillEnter) * (1 - 0.18 * miniProgress);
  const topOffset = interpolate(miniProgress, [0, 1], [6.8, 5.2]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 12,
          backgroundColor: "rgba(20, 20, 20, 0.35)",
          borderBottom: `3px solid ${OUTLINE}`,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: accentColor,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: `${topOffset}%`,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${pillScale})`,
          transformOrigin: "50% 0%",
        }}
      >
        <div
          style={{
            background: accentColor,
            border: `5px solid ${OUTLINE}`,
            borderRadius: 999,
            padding: `${Math.round(width * 0.014)}px ${Math.round(width * 0.042)}px`,
            boxShadow: `0 7px 0 ${OUTLINE}`,
            fontFamily: FONT,
            fontSize: Math.round(width * 0.036),
            color: OUTLINE,
            letterSpacing: 1.5,
            whiteSpace: "nowrap",
            textTransform: "uppercase",
          }}
        >
          ACCIDENTAL INVENTIONS #{partNumber} • {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ShortRelatedVideoCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const enter = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 190, mass: 0.55 },
  });
  const bounce = Math.sin(frame * 0.38) * 10;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: "6%",
          bottom: "4.5%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
          transform: `scale(${Math.max(0, enter)})`,
          transformOrigin: "0% 100%",
        }}
      >
        {/* Bouncing comic arrow pointing bottom-left toward YouTube Shorts Related Video link */}
        <div
          style={{
            transform: `translate(${-bounce * 0.4}px, ${bounce * 0.65}px)`,
          }}
        >
          <svg
            viewBox="0 0 110 110"
            width={Math.round(width * 0.11)}
            height={Math.round(width * 0.11)}
            style={{ overflow: "visible" }}
          >
            <path
              d="M84 16 L24 76 M22 36 L22 78 L64 78"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={22}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M84 16 L24 76 M22 36 L22 78 L64 78"
              fill="none"
              stroke="#FFE135"
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div
            style={{
              background: "#FFE135",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 16,
              padding: `${Math.round(width * 0.01)}px ${Math.round(width * 0.028)}px`,
              boxShadow: `0 6px 0 ${OUTLINE}`,
              fontFamily: FONT,
              fontSize: Math.round(width * 0.036),
              lineHeight: 1.05,
              color: OUTLINE,
              textTransform: "uppercase",
            }}
          >
            WATCH ALL 6 STORIES
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              background: "#FF4D4D",
              border: `4px solid ${OUTLINE}`,
              borderRadius: 12,
              padding: `${Math.round(width * 0.007)}px ${Math.round(width * 0.022)}px`,
              boxShadow: `0 4px 0 ${OUTLINE}`,
              fontFamily: FONT,
              fontSize: Math.round(width * 0.026),
              color: "#FFFFFF",
              WebkitTextStroke: `3px ${OUTLINE}`,
              paintOrder: "stroke fill",
              textTransform: "uppercase",
            }}
          >
            FULL 10-MIN VIDEO
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
