import timingData from "../../public/audio/timing.json";

export type WordTiming = {
  w: string;
  s: number;
  e: number;
};

export type BeatTiming = {
  dur: number;
  hasAudio?: boolean;
  words?: WordTiming[];
};

export type TimingManifest = {
  hasBgm?: boolean;
  hasSfx?: boolean;
  beats: Record<string, BeatTiming>;
};

export const TIMING = timingData as TimingManifest;

export const getBeatTiming = (id: string): BeatTiming => {
  return TIMING.beats[id] ?? { dur: 4.0, hasAudio: false, words: [] };
};

export const getBeatDurationFrames = (id: string, fps: number): number => {
  const dur = getBeatTiming(id).dur;
  return Math.max(30, Math.round(dur * fps));
};
