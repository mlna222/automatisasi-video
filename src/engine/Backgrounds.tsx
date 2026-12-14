import React from "react";
import type { BgName } from "./types";
import type { Layout } from "./theme";

type Preset = { top: string; bottom: string; floor: string; floorY: number; deco: string[]; wall?: string };

const BG: Record<BgName, Preset> = {
  sky: { top: "#7CCBFF", bottom: "#DFF4FF", floor: "#7CCB6A", floorY: 80, deco: ["sun", "clouds", "hills"] },
  street: { top: "#9ED8FF", bottom: "#F3E9D2", floor: "#8E949C", floorY: 82, deco: ["clouds", "buildings"] },
  lab: { top: "#BDE8E1", bottom: "#D7F3EE", floor: "#5E8691", floorY: 82, deco: ["shelves", "window"] },
  office: { top: "#F5E6C8", bottom: "#F8EFDB", floor: "#B98A5E", floorY: 82, deco: ["window", "frames"] },
  kitchen: { top: "#FFD9A6", bottom: "#FFE9C8", floor: "#C98B5B", floorY: 82, deco: ["tiles", "window"] },
  night: { top: "#141D45", bottom: "#2E4382", floor: "#1E2A55", floorY: 80, deco: ["stars", "moon"] },
  church: { top: "#E9D5AE", bottom: "#F2E4C6", floor: "#8A5A3B", floorY: 82, deco: ["stained", "pews"] },
  restaurant: { top: "#F7D1C2", bottom: "#FBE3D6", floor: "#9C6B4A", floorY: 82, deco: ["awning", "tables"] },
  mountain: { top: "#8FD0FF", bottom: "#E3F5FF", floor: "#6FBF5A", floorY: 80, deco: ["sun", "mountains", "clouds"] },
  sunburst: { top: "#FFD84D", bottom: "#FFC21A", floor: "#F59E0B", floorY: 84, deco: ["rays"] },
  dusk: { top: "#6C5BA8", bottom: "#FFB38A", floor: "#5A4A7A", floorY: 82, deco: ["clouds", "hills"] },
  hall: { top: "#EEE3D2", bottom: "#F7EFE2", floor: "#C0A98C", floorY: 82, deco: ["frames"] },
  factory: { top: "#CBD3DB", bottom: "#E3E8ED", floor: "#7B848E", floorY: 82, deco: ["gears", "window"] },
};

const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export const Background: React.FC<{ name: BgName; L: Layout; frame: number }> = ({ name, L, frame }) => {
  const P = BG[name];
  const { w, h, px, py, unit } = L;
  const fy = py(P.floorY);
  const id = `g-${name}`;

  const deco = (d: string, i: number): React.ReactNode => {
    switch (d) {
      case "rays": {
        const n = 18;
        const cx = w / 2;
        const cy = py(46);
        const r = Math.max(w, h) * 1.3;
        const rot = frame * 0.004;
        return (
          <g key={i}>
            {Array.from({ length: n }, (_, k) => {
              const a0 = (k / n) * Math.PI * 2 + rot;
              const a1 = a0 + Math.PI / n;
              return (
                <polygon
                  key={k}
                  points={`${cx},${cy} ${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`}
                  fill="#FFFFFF"
                  opacity={0.22}
                />
              );
            })}
          </g>
        );
      }
      case "sun":
        return (
          <g key={i}>
            <circle cx={px(82)} cy={py(18)} r={unit * 0.1} fill="#FFE27A" />
            <circle cx={px(82)} cy={py(18)} r={unit * 0.14} fill="#FFE27A" opacity={0.3} />
          </g>
        );
      case "clouds":
        return (
          <g key={i} fill="#FFFFFF" opacity={0.9}>
            {[0, 1, 2].map((k) => {
              const cx = ((px(20 + k * 32) + frame * (0.25 + k * 0.1)) % (w + 400)) - 200;
              const cy = py(14 + (k % 2) * 9);
              return (
                <g key={k}>
                  <ellipse cx={cx} cy={cy} rx={unit * 0.11} ry={unit * 0.04} />
                  <ellipse cx={cx - unit * 0.06} cy={cy + unit * 0.01} rx={unit * 0.06} ry={unit * 0.035} />
                  <ellipse cx={cx + unit * 0.06} cy={cy + unit * 0.012} rx={unit * 0.07} ry={unit * 0.035} />
                </g>
              );
            })}
          </g>
        );
      case "hills":
        return (
          <g key={i}>
            <ellipse cx={px(20)} cy={fy + unit * 0.02} rx={unit * 0.5} ry={unit * 0.14} fill="#5DBB6B" opacity={0.7} />
            <ellipse cx={px(75)} cy={fy + unit * 0.03} rx={unit * 0.6} ry={unit * 0.17} fill="#4FA95E" opacity={0.7} />
          </g>
        );
      case "mountains":
        return (
          <g key={i}>
            <polygon points={`${px(5)},${fy} ${px(28)},${py(34)} ${px(52)},${fy}`} fill="#8CA0B8" />
            <polygon points={`${px(28)},${py(34)} ${px(23)},${py(43)} ${px(33)},${py(43)}`} fill="#FFFFFF" />
            <polygon points={`${px(40)},${fy} ${px(68)},${py(28)} ${px(98)},${fy}`} fill="#738AA6" />
            <polygon points={`${px(68)},${py(28)} ${px(62)},${py(38)} ${px(74)},${py(38)}`} fill="#FFFFFF" />
          </g>
        );
      case "buildings": {
        const r = rng(7);
        return (
          <g key={i}>
            {Array.from({ length: 9 }, (_, k) => {
              const bw = w / 9;
              const bh = unit * (0.22 + r() * 0.25);
              return (
                <g key={k}>
                  <rect x={k * bw + 4} y={fy - bh} width={bw - 8} height={bh} fill={["#C9B79C", "#B7C4D1", "#D9B8A5"][k % 3]} />
                  {[0, 1, 2].map((a) => (
                    <rect key={a} x={k * bw + bw * 0.25} y={fy - bh + 18 + a * 44} width={bw * 0.18} height={22} fill="#EAF6FF" />
                  ))}
                </g>
              );
            })}
          </g>
        );
      }
      case "window":
        return (
          <g key={i}>
            <rect x={px(70)} y={py(16)} width={unit * 0.3} height={unit * 0.3} fill="#CBEBFF" stroke="#141414" strokeWidth={6} />
            <line x1={px(70) + unit * 0.15} y1={py(16)} x2={px(70) + unit * 0.15} y2={py(16) + unit * 0.3} stroke="#141414" strokeWidth={5} />
            <line x1={px(70)} y1={py(16) + unit * 0.15} x2={px(70) + unit * 0.3} y2={py(16) + unit * 0.15} stroke="#141414" strokeWidth={5} />
          </g>
        );
      case "shelves":
        return (
          <g key={i}>
            {[26, 46].map((yy, k) => (
              <g key={k}>
                <rect x={px(6)} y={py(yy)} width={unit * 0.55} height={10} fill="#8A6A4A" stroke="#141414" strokeWidth={4} />
                {[0, 1, 2, 3].map((b) => (
                  <rect key={b} x={px(6) + 20 + b * unit * 0.12} y={py(yy) - unit * 0.08} width={unit * 0.07} height={unit * 0.08} rx={8} fill={["#7FD6C2", "#FF9EC4", "#FFD166", "#8EC5FF"][(b + k) % 4]} stroke="#141414" strokeWidth={4} />
                ))}
              </g>
            ))}
          </g>
        );
      case "frames":
        return (
          <g key={i}>
            <rect x={px(8)} y={py(14)} width={unit * 0.18} height={unit * 0.22} fill="#FFF7E0" stroke="#8A6A4A" strokeWidth={8} />
            <rect x={px(22)} y={py(18)} width={unit * 0.24} height={unit * 0.16} fill="#CFE8FF" stroke="#8A6A4A" strokeWidth={8} />
          </g>
        );
      case "tiles":
        return (
          <g key={i} stroke="#E8B77C" strokeWidth={3} opacity={0.8}>
            {Array.from({ length: 14 }, (_, k) => (
              <line key={`v${k}`} x1={(k * w) / 13} y1={py(8)} x2={(k * w) / 13} y2={fy} />
            ))}
            {Array.from({ length: 6 }, (_, k) => (
              <line key={`h${k}`} x1={0} y1={py(8) + (k * (fy - py(8))) / 5} x2={w} y2={py(8) + (k * (fy - py(8))) / 5} />
            ))}
          </g>
        );
      case "stars": {
        const r = rng(11);
        return (
          <g key={i} fill="#FFFFFF">
            {Array.from({ length: 46 }, (_, k) => (
              <circle key={k} cx={r() * w} cy={r() * fy * 0.9} r={2 + r() * 3} opacity={0.5 + 0.5 * Math.sin(frame * 0.08 + k)} />
            ))}
          </g>
        );
      }
      case "moon":
        return (
          <g key={i}>
            <circle cx={px(80)} cy={py(20)} r={unit * 0.09} fill="#FFF1B8" />
            <circle cx={px(80) + unit * 0.035} cy={py(20) - unit * 0.015} r={unit * 0.08} fill="#2A3B78" />
          </g>
        );
      case "stained":
        return (
          <g key={i}>
            <path d={`M${px(70)} ${py(46)} L${px(70)} ${py(22)} Q${px(77)} ${py(8)} ${px(84)} ${py(22)} L${px(84)} ${py(46)} Z`} fill="#8E6BD6" stroke="#141414" strokeWidth={6} />
            <path d={`M${px(77)} ${py(46)} L${px(77)} ${py(14)}`} stroke="#F4C430" strokeWidth={6} />
          </g>
        );
      case "pews":
        return (
          <g key={i}>
            {[0, 1].map((k) => (
              <rect key={k} x={px(6 + k * 26)} y={fy - unit * 0.1} width={unit * 0.4} height={unit * 0.1} fill="#6B4226" stroke="#141414" strokeWidth={5} />
            ))}
          </g>
        );
      case "awning":
        return (
          <g key={i}>
            {Array.from({ length: 12 }, (_, k) => (
              <rect key={k} x={(k * w) / 12} y={0} width={w / 12} height={py(12)} fill={k % 2 ? "#E74C3C" : "#FFFFFF"} />
            ))}
          </g>
        );
      case "tables":
        return (
          <g key={i}>
            <ellipse cx={px(80)} cy={fy + unit * 0.02} rx={unit * 0.16} ry={unit * 0.04} fill="#B8845A" stroke="#141414" strokeWidth={5} />
          </g>
        );
      case "gears":
        return (
          <g key={i} opacity={0.35} fill="#9AA3AD" stroke="#141414" strokeWidth={5}>
            <circle cx={px(14)} cy={py(30)} r={unit * 0.13} />
            <circle cx={px(30)} cy={py(52)} r={unit * 0.09} />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.top} />
          <stop offset="100%" stopColor={P.bottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill={`url(#${id})`} />
      {P.deco.map(deco)}
      <rect x={0} y={fy} width={w} height={h - fy} fill={P.floor} />
      <rect x={0} y={fy} width={w} height={6} fill="#141414" opacity={0.85} />
      <rect x={0} y={fy + 6} width={w} height={h - fy} fill="#000" opacity={0.04} />
    </svg>
  );
};
