import React from "react";
import type { BgName } from "./types";
import type { Layout } from "./theme";
import { OUTLINE } from "./theme";

type Preset = {
  top: string;
  bottom: string;
  floor: string;
  floorY: number;
  deco: string[];
  indoor?: boolean;
  band?: string;
};

const BG: Record<BgName, Preset> = {
  sky: { top: "#6DC2FF", bottom: "#DCF3FF", floor: "#72C861", floorY: 80, deco: ["sun", "sunbeam", "clouds", "hills"] },
  street: { top: "#9AD5FF", bottom: "#F3E9D2", floor: "#868D96", floorY: 82, deco: ["clouds", "buildings"] },
  lab: { top: "#B4E4DC", bottom: "#D7F3EE", floor: "#577D88", floorY: 82, deco: ["tiles", "shelves", "window"], indoor: true, band: "#8CCBC1" },
  office: { top: "#F2E1C2", bottom: "#F8EFDB", floor: "#B58357", floorY: 82, deco: ["window", "sunbeam", "frames"], indoor: true, band: "#DFC8A0" },
  kitchen: { top: "#FFD59E", bottom: "#FFE9C8", floor: "#C78654", floorY: 82, deco: ["tiles", "window"], indoor: true, band: "#F6BE7C" },
  night: { top: "#121B42", bottom: "#2B3F7D", floor: "#1A254F", floorY: 80, deco: ["stars", "moon"] },
  church: { top: "#E6D0A6", bottom: "#F2E4C6", floor: "#845536", floorY: 82, deco: ["stained", "sunbeam", "pews"], indoor: true, band: "#D4B88A" },
  restaurant: { top: "#F5CCB9", bottom: "#FBE3D6", floor: "#966544", floorY: 82, deco: ["awning", "tables"], indoor: true, band: "#E9B59E" },
  mountain: { top: "#87CCFF", bottom: "#E3F5FF", floor: "#69BC54", floorY: 80, deco: ["sun", "mountains", "clouds"] },
  sunburst: { top: "#FFD84D", bottom: "#FFC21A", floor: "#F59E0B", floorY: 84, deco: ["rays"] },
  dusk: { top: "#6654A4", bottom: "#FFB38A", floor: "#544473", floorY: 82, deco: ["clouds", "hills"] },
  hall: { top: "#ECE0CE", bottom: "#F7EFE2", floor: "#BC9F82", floorY: 82, deco: ["sunbeam", "frames"], indoor: true, band: "#DAC9B2" },
  factory: { top: "#C5CED7", bottom: "#E3E8ED", floor: "#727B85", floorY: 82, deco: ["gears", "window"], indoor: true, band: "#AEB8C3" },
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
  const patId = `tex-${name}`;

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
            <circle cx={px(82)} cy={py(18)} r={unit * 0.145} fill="#FFE27A" opacity={0.32} />
          </g>
        );
      case "sunbeam": {
        const sway = Math.sin(frame * 0.04) * w * 0.015;
        return (
          <g key={i} opacity={0.18}>
            <polygon points={`${px(68) + sway},0 ${px(88) + sway},0 ${px(45) + sway},${fy} ${px(22) + sway},${fy}`} fill="#FFF9D6" />
            <polygon points={`${px(86) + sway},0 ${px(98) + sway},0 ${px(64) + sway},${fy} ${px(50) + sway},${fy}`} fill="#FFF9D6" />
          </g>
        );
      }
      case "clouds":
        return (
          <g key={i} fill="#FFFFFF" opacity={0.9}>
            {[0, 1, 2].map((k) => {
              const cx = ((px(20 + k * 32) + frame * (0.28 + k * 0.12)) % (w + 420)) - 210;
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
            <ellipse cx={px(20)} cy={fy + unit * 0.02} rx={unit * 0.5} ry={unit * 0.14} fill="#5DBB6B" opacity={0.72} />
            <ellipse cx={px(75)} cy={fy + unit * 0.03} rx={unit * 0.6} ry={unit * 0.17} fill="#4FA95E" opacity={0.72} />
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
            <rect x={px(70)} y={py(16)} width={unit * 0.3} height={unit * 0.3} fill="#CBEBFF" stroke={OUTLINE} strokeWidth={6} />
            <line x1={px(70) + unit * 0.15} y1={py(16)} x2={px(70) + unit * 0.15} y2={py(16) + unit * 0.3} stroke={OUTLINE} strokeWidth={5} />
            <line x1={px(70)} y1={py(16) + unit * 0.15} x2={px(70) + unit * 0.3} y2={py(16) + unit * 0.15} stroke={OUTLINE} strokeWidth={5} />
          </g>
        );
      case "shelves":
        return (
          <g key={i}>
            {[26, 46].map((yy, k) => (
              <g key={k}>
                <rect x={px(6)} y={py(yy)} width={unit * 0.55} height={10} fill="#8A6A4A" stroke={OUTLINE} strokeWidth={4} />
                {[0, 1, 2, 3].map((b) => (
                  <rect key={b} x={px(6) + 20 + b * unit * 0.12} y={py(yy) - unit * 0.08} width={unit * 0.07} height={unit * 0.08} rx={8} fill={["#7FD6C2", "#FF9EC4", "#FFD166", "#8EC5FF"][(b + k) % 4]} stroke={OUTLINE} strokeWidth={4} />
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
          <g key={i} stroke="#D8A76E" strokeWidth={3} opacity={0.45}>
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
            <path d={`M${px(70)} ${py(46)} L${px(70)} ${py(22)} Q${px(77)} ${py(8)} ${px(84)} ${py(22)} L${px(84)} ${py(46)} Z`} fill="#8E6BD6" stroke={OUTLINE} strokeWidth={6} />
            <path d={`M${px(77)} ${py(46)} L${px(77)} ${py(14)}`} stroke="#F4C430" strokeWidth={6} />
          </g>
        );
      case "pews":
        return (
          <g key={i}>
            {[0, 1].map((k) => (
              <rect key={k} x={px(6 + k * 26)} y={fy - unit * 0.1} width={unit * 0.4} height={unit * 0.1} fill="#6B4226" stroke={OUTLINE} strokeWidth={5} />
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
            <ellipse cx={px(80)} cy={fy + unit * 0.02} rx={unit * 0.16} ry={unit * 0.04} fill="#B8845A" stroke={OUTLINE} strokeWidth={5} />
          </g>
        );
      case "gears": {
        const rot1 = frame * 0.7;
        const rot2 = -frame * 1.1;
        return (
          <g key={i} opacity={0.35} fill="#9AA3AD" stroke={OUTLINE} strokeWidth={5}>
            <g transform={`rotate(${rot1} ${px(14)} ${py(30)})`}>
              <circle cx={px(14)} cy={py(30)} r={unit * 0.12} />
              <line x1={px(14) - unit * 0.14} y1={py(30)} x2={px(14) + unit * 0.14} y2={py(30)} />
              <line x1={px(14)} y1={py(30) - unit * 0.14} x2={px(14)} y2={py(30) + unit * 0.14} />
            </g>
            <g transform={`rotate(${rot2} ${px(30)} ${py(52)})`}>
              <circle cx={px(30)} cy={py(52)} r={unit * 0.085} />
              <line x1={px(30) - unit * 0.1} y1={py(52)} x2={px(30) + unit * 0.1} y2={py(52)} />
            </g>
          </g>
        );
      }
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
        <pattern id={patId} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="6" r="1.3" fill="#000" opacity="0.045" />
          <circle cx="17" cy="18" r="1.1" fill="#000" opacity="0.04" />
        </pattern>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill={`url(#${id})`} />
      <rect x={0} y={0} width={w} height={fy} fill={`url(#${patId})`} />
      {P.indoor && P.band && (
        <rect x={0} y={fy - unit * 0.16} width={w} height={unit * 0.16} fill={P.band} opacity={0.55} />
      )}
      {P.deco.map(deco)}
      <rect x={0} y={fy} width={w} height={h - fy} fill={P.floor} />
      <rect x={0} y={fy} width={w} height={h - fy} fill={`url(#${patId})`} />
      <rect x={0} y={fy} width={w} height={6} fill={OUTLINE} opacity={0.85} />
    </svg>
  );
};
