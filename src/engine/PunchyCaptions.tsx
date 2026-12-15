import React, { useMemo } from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { WordTiming } from "./AudioManifest";
import { FONT, OUTLINE } from "./theme";

type Chunk = {
  words: WordTiming[];
  s: number;
  e: number;
};

export const PunchyCaptions: React.FC<{
  words: WordTiming[];
  durFrames: number;
}> = ({ words, durFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const t = frame / fps;

  const chunks = useMemo<Chunk[]>(() => {
    const out: Chunk[] = [];
    for (let i = 0; i < words.length; ) {
      const first = words[i];
      const next = words[i + 1];
      const endsSentence = /[.,!?;:]$/.test(first.w);
      const canPair =
        !!next &&
        !endsSentence &&
        first.w.length + 1 + next.w.length <= 13 &&
        first.w.length <= 7;
      if (canPair) {
        out.push({
          words: [first, next],
          s: first.s,
          e: next.e,
        });
        i += 2;
      } else {
        out.push({
          words: [first],
          s: first.s,
          e: first.e,
        });
        i += 1;
      }
    }
    return out;
  }, [words]);

  if (chunks.length === 0 || frame >= durFrames) return null;

  const active = chunks.find(
    (c, idx) =>
      t >= c.s && (t <= c.e + 0.14 || (idx < chunks.length - 1 && t < chunks[idx + 1].s))
  );
  if (!active) return null;

  const startFrame = Math.round(active.s * fps);
  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.45 },
  });
  const fontSize = Math.round(width * 0.088);
  const strokePx = Math.max(10, Math.round(fontSize * 0.15));

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: "27%",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize,
          lineHeight: 1.04,
          textAlign: "center",
          WebkitTextStroke: `${strokePx}px ${OUTLINE}`,
          paintOrder: "stroke fill",
          filter: "drop-shadow(0 8px 0 rgba(0, 0, 0, 0.42))",
          transform: `scale(${Math.max(0.72, scale)})`,
          maxWidth: "88%",
          textTransform: "uppercase",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0.24em",
        }}
      >
        {active.words.map((wt, wi) => {
          const isLast = wi === active.words.length - 1;
          const nextW = active.words[wi + 1];
          const isSpoken =
            active.words.length === 1 ||
            (t >= wt.s && (isLast || t < nextW.s));
          return (
            <span
              key={`${wt.w}-${wi}`}
              style={{
                color: isSpoken ? "#FFE135" : "#FFFFFF",
                display: "inline-block",
                transform: isSpoken ? "scale(1.06)" : "scale(1)",
              }}
            >
              {wt.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
