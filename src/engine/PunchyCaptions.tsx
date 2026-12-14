import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { WordTiming } from "./AudioManifest";
import { FONT, OUTLINE, pop } from "./theme";

type Chunk = {
  text: string;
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
          text: `${first.w} ${next.w}`,
          s: first.s,
          e: next.e,
        });
        i += 2;
      } else {
        out.push({
          text: first.w,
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
  const scale = pop(frame, fps, startFrame);
  const fontSize = Math.round(width * 0.082);
  const strokePx = Math.max(8, Math.round(fontSize * 0.14));

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: "18%",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize,
          lineHeight: 1.05,
          textAlign: "center",
          color: "#FFFFFF",
          WebkitTextStroke: `${strokePx}px ${OUTLINE}`,
          paintOrder: "stroke fill",
          filter: "drop-shadow(0 8px 0 rgba(0, 0, 0, 0.35))",
          transform: `scale(${Math.max(0.7, scale)})`,
          maxWidth: "88%",
          textTransform: "lowercase",
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
