import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Beat } from "./types";
import { TIMING, getBeatDurationFrames, getBeatTiming, type WordTiming } from "./AudioManifest";
import { CHAPTER_CARD_FRAMES, ChapterCard } from "./ChapterCard";
import { PunchyCaptions } from "./PunchyCaptions";
import { SafeZoneGuide } from "./SafeZoneGuide";
import { ShortRelatedVideoCTA, ShortTopChrome } from "./ShortChrome";
import { ShotView } from "./ShotView";
import { CHAPTERS, INTRO, OUTRO } from "../episodes/ep01/script";

type Segment =
  | { kind: "beat"; beat: Beat; dur: number; from: number }
  | {
      kind: "card";
      n: number;
      title: string;
      label: string;
      year: string;
      color: string;
      dur: number;
      from: number;
    };

type ShortMeta = {
  partNumber: number;
  label: string;
  accentColor: string;
  totalFrames: number;
};

function getShortBeatDurationFrames(id: string, fps: number): number {
  const bt = getBeatTiming(id);
  const lastWordEnd = bt.words?.length ? bt.words[bt.words.length - 1].e : bt.dur - 0.3;
  const trimmedSec = Math.max(Math.min(bt.dur, lastWordEnd + 0.14), bt.dur - 0.28);
  return Math.max(30, Math.round(trimmedSec * fps));
}

function buildLongSegments(fps: number): { segments: Segment[]; totalFrames: number } {
  const segments: Segment[] = [];
  let cursor = 0;

  for (const beat of INTRO) {
    const dur = getBeatDurationFrames(beat.id, fps);
    segments.push({ kind: "beat", beat, dur, from: cursor });
    cursor += dur;
  }

  for (const ch of CHAPTERS) {
    segments.push({
      kind: "card",
      n: ch.n,
      title: ch.title,
      label: ch.label,
      year: ch.year,
      color: ch.color,
      dur: CHAPTER_CARD_FRAMES,
      from: cursor,
    });
    cursor += CHAPTER_CARD_FRAMES;

    const chBeats = [ch.hook, ...ch.beats];
    for (const beat of chBeats) {
      const dur = getBeatDurationFrames(beat.id, fps);
      segments.push({ kind: "beat", beat, dur, from: cursor });
      cursor += dur;
    }
  }

  for (const beat of OUTRO) {
    const dur = getBeatDurationFrames(beat.id, fps);
    segments.push({ kind: "beat", beat, dur, from: cursor });
    cursor += dur;
  }

  return { segments, totalFrames: cursor };
}

function buildShortSegments(chapterIndex: number, fps: number): { segments: Segment[]; totalFrames: number } {
  const ch = CHAPTERS[chapterIndex] ?? CHAPTERS[0];
  // Hard-cut right on the punchline — NO verbal CTA beat in Shorts!
  const shortBeats = [ch.hook, ...ch.beats.filter((b) => b.s !== false)];
  const segments: Segment[] = [];
  let cursor = 0;
  for (const beat of shortBeats) {
    const dur = getShortBeatDurationFrames(beat.id, fps);
    segments.push({ kind: "beat", beat, dur, from: cursor });
    cursor += dur;
  }
  return { segments, totalFrames: cursor };
}

export const getLongDurationFrames = (fps = 30): number =>
  buildLongSegments(fps).totalFrames;

export const getShortDurationFrames = (chapterIndex: number, fps = 30): number =>
  buildShortSegments(chapterIndex, fps).totalFrames;

const BeatScene: React.FC<{
  beat: Beat;
  dur: number;
  words: WordTiming[];
  showCaptions: boolean;
  showEndArrow: boolean;
}> = ({ beat, dur, words, showCaptions, showEndArrow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const speaking = words.some((w) => t >= w.s && t <= w.e);
  const arrowDelayFrames = Math.max(0, dur - Math.round(fps * 3.8));

  return (
    <>
      <ShotView shot={beat.shot} dur={dur} speaking={speaking} />
      {showCaptions && words.length > 0 && (
        <PunchyCaptions words={words} durFrames={dur} />
      )}
      {showEndArrow && frame >= arrowDelayFrames && <ShortRelatedVideoCTA />}
    </>
  );
};

const RenderTimeline: React.FC<{
  segments: Segment[];
  showCaptions: boolean;
  shortMeta?: ShortMeta;
  previewSafeZone?: boolean;
}> = ({ segments, showCaptions, shortMeta, previewSafeZone = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {TIMING.hasBgm && (
        <Audio src={staticFile("audio/bgm.mp3")} volume={0.14} loop />
      )}
      {segments.map((seg, idx) => {
        if (seg.kind === "card") {
          return (
            <Sequence key={`card-${seg.n}-${idx}`} from={seg.from} durationInFrames={seg.dur}>
              {TIMING.hasSfx && (
                <Audio src={staticFile("audio/sfx/ding.wav")} volume={0.45} />
              )}
              <ChapterCard
                n={seg.n}
                title={seg.title}
                label={seg.label}
                year={seg.year}
                color={seg.color}
              />
            </Sequence>
          );
        }

        const bt = getBeatTiming(seg.beat.id);
        const isLastShortBeat = !!shortMeta && idx === segments.length - 1;
        return (
          <Sequence key={`${seg.beat.id}-${idx}`} from={seg.from} durationInFrames={seg.dur}>
            {bt.hasAudio && (
              <Audio src={staticFile(`audio/vo/${seg.beat.id}.wav`)} volume={1.0} />
            )}
            {TIMING.hasSfx && seg.beat.shot.sfx && (
              <Audio
                src={staticFile(`audio/sfx/${seg.beat.shot.sfx}.wav`)}
                volume={0.42}
              />
            )}
            <BeatScene
              beat={seg.beat}
              dur={seg.dur}
              words={bt.words ?? []}
              showCaptions={showCaptions}
              showEndArrow={isLastShortBeat}
            />
          </Sequence>
        );
      })}
      {shortMeta && (
        <ShortTopChrome
          partNumber={shortMeta.partNumber}
          label={shortMeta.label}
          accentColor={shortMeta.accentColor}
          totalFrames={shortMeta.totalFrames}
        />
      )}
      <SafeZoneGuide enabled={previewSafeZone} />
    </AbsoluteFill>
  );
};

export const LongEpisode: React.FC = () => {
  const { segments } = buildLongSegments(30);
  return <RenderTimeline segments={segments} showCaptions={false} />;
};

export const ShortEpisode: React.FC<{
  chapterIndex: number;
  previewSafeZone?: boolean;
}> = ({ chapterIndex, previewSafeZone = false }) => {
  const ch = CHAPTERS[chapterIndex] ?? CHAPTERS[0];
  const { segments, totalFrames } = buildShortSegments(chapterIndex, 30);
  return (
    <RenderTimeline
      segments={segments}
      showCaptions={true}
      previewSafeZone={previewSafeZone}
      shortMeta={{
        partNumber: ch.n,
        label: ch.label,
        accentColor: ch.color,
        totalFrames,
      }}
    />
  );
};
