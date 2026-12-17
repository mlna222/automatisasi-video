import React from "react";
import { AbsoluteFill } from "remotion";

export const SafeZoneGuide: React.FC<{ enabled?: boolean }> = ({ enabled = false }) => {
  if (!enabled) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "12%",
          background: "rgba(255, 60, 60, 0.18)",
          borderBottom: "2px dashed #FF4D4D",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "42%",
          right: 0,
          width: "16%",
          bottom: "28%",
          background: "rgba(255, 60, 60, 0.2)",
          borderLeft: "2px dashed #FF4D4D",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "26%",
          background: "rgba(255, 60, 60, 0.22)",
          borderTop: "2px dashed #FF4D4D",
        }}
      />
    </AbsoluteFill>
  );
};
