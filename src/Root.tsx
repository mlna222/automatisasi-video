import React from "react";
import { Composition } from "remotion";
import {
  LongEpisode,
  ShortEpisode,
  getLongDurationFrames,
  getShortDurationFrames,
} from "./engine/StoryTimeline";

const SHORTS = [
  { id: "Glarys-Ep01-Short01-PostIt", chapterIndex: 0 },
  { id: "Glarys-Ep01-Short02-Microwave", chapterIndex: 1 },
  { id: "Glarys-Ep01-Short03-PotatoChips", chapterIndex: 2 },
  { id: "Glarys-Ep01-Short04-Velcro", chapterIndex: 3 },
  { id: "Glarys-Ep01-Short05-Penicillin", chapterIndex: 4 },
  { id: "Glarys-Ep01-Short06-Popsicle", chapterIndex: 5 },
] as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Glarys-Ep01-AccidentalInventions-Long"
        component={LongEpisode}
        durationInFrames={getLongDurationFrames(30)}
        fps={30}
        width={1280}
        height={720}
      />
      {SHORTS.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          component={ShortEpisode}
          durationInFrames={getShortDurationFrames(s.chapterIndex, 30)}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ chapterIndex: s.chapterIndex, previewSafeZone: false }}
        />
      ))}
    </>
  );
};
