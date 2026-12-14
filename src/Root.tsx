import React from "react";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { YouTubeIntro3D } from "./youtube/YouTubeIntro3D";
import {
  YouTubeChapterBumper3D,
} from "./youtube/YouTubeChapterBumper3D";
import { YouTubeOutro3D } from "./youtube/YouTubeOutro3D";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="YouTubeIntro3D"
        component={YouTubeIntro3D}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YouTubeChapterBumper3D"
        component={YouTubeChapterBumper3D}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          partNumber: 1,
          title: "Asal-Usul Sepatu Hak Tinggi",
          subtitle: "Dari medan perang Persia ke ikon mode",
        }}
      />
      <Composition
        id="YouTubeOutro3D"
        component={YouTubeOutro3D}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
