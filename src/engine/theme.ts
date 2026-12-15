import { loadFont } from "@remotion/google-fonts/LilitaOne";
import { spring, useVideoConfig } from "remotion";

export const { fontFamily: FONT } = loadFont();

export const OUTLINE = "#141414";

export const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
export const easeInOut = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const pop = (frame: number, fps: number, delayFrames: number) =>
  spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 11, stiffness: 170, mass: 0.6 },
  });

export const useLayout = () => {
  const { width: w, height: h } = useVideoConfig();
  const portrait = h > w;
  const unit = Math.min(w, h);
  // In portrait the 16:9 layout percentages are squeezed toward the centre so
  // that the same shots stay readable in both formats.
  const px = (x: number) => (portrait ? (w * (50 + (x - 50) * 0.72)) / 100 : (w * x) / 100);
  const py = (y: number) => (portrait ? (h * (40.6 + (y - 50) * 0.716)) / 100 : (h * y) / 100);
  const cs = portrait ? 1.5 : 1;
  return { w, h, portrait, unit, px, py, cs };
};

export type Layout = ReturnType<typeof useLayout>;
