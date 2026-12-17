import { interpolate, spring, type SpringConfig } from "remotion";

export const SPRING_PRESETS: Record<string, Partial<SpringConfig>> = {
  POP_IN: { damping: 12, stiffness: 180, mass: 0.7 },
  CHARACTER_BOUNCE: { damping: 13, stiffness: 155, mass: 0.85 },
  UI_SLIDE: { damping: 18, stiffness: 160, mass: 0.9 },
  PUNCH_IMPACT: { damping: 10, stiffness: 260, mass: 0.6 },
};

export const getSpringProgress = (
  frame: number,
  fps: number,
  preset: keyof typeof SPRING_PRESETS = "POP_IN",
  delayFrames = 0
): number => {
  return spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS[preset],
  });
};

export const getIdleFloat = (
  frame: number,
  fps: number,
  amplitudePx = 4,
  speedHz = 0.6,
  phase = 0
) => {
  const t = (frame / fps) * Math.PI * 2 * speedHz + phase;
  return {
    translateY: Math.sin(t) * amplitudePx,
    rotateDeg: Math.cos(t * 0.7) * 0.85,
  };
};

export const getBeatFade = (frame: number, durationInFrames: number, fadeFrames = 4) => {
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(fadeFrames, durationInFrames - fadeFrames), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  return Math.min(fadeIn, fadeOut);
};
