import React from "react";
import type { PropName } from "./types";
import { FONT, OUTLINE } from "./theme";

const S = {
  stroke: OUTLINE,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

const burrSpikes = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  return { x1: 50 + Math.cos(a) * 17, y1: 50 + Math.sin(a) * 17, x2: 50 + Math.cos(a) * 31, y2: 50 + Math.sin(a) * 31 };
});
const gearTeeth = Array.from({ length: 8 }, (_, i) => (i / 8) * 360);
const sunRays = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return { x1: 50 + Math.cos(a) * 28, y1: 50 + Math.sin(a) * 28, x2: 50 + Math.cos(a) * 42, y2: 50 + Math.sin(a) * 42 };
});

// Every prop is drawn inside a 100 x 100 box, centred on (50, 50).
export const PropShape: React.FC<{ name: PropName }> = ({ name }) => {
  switch (name) {
    case "postit":
      return (
        <g>
          <rect x="16" y="16" width="68" height="68" fill="#FFE14D" {...S} />
          <path d="M62 84 L84 62 L84 84 Z" fill="#E6BE1E" {...S} />
          <line x1="28" y1="34" x2="68" y2="34" {...S} strokeWidth={3} />
          <line x1="28" y1="46" x2="60" y2="46" {...S} strokeWidth={3} />
          <line x1="28" y1="58" x2="48" y2="58" {...S} strokeWidth={3} />
        </g>
      );
    case "postits":
      return (
        <g>
          <rect x="10" y="26" width="52" height="52" fill="#7ED6A5" {...S} />
          <rect x="30" y="14" width="52" height="52" fill="#FF9EC4" {...S} />
          <rect x="22" y="30" width="58" height="58" fill="#FFE14D" {...S} />
          <line x1="32" y1="48" x2="68" y2="48" {...S} strokeWidth={3} />
          <line x1="32" y1="60" x2="58" y2="60" {...S} strokeWidth={3} />
        </g>
      );
    case "glue":
      return (
        <g>
          <rect x="40" y="14" width="20" height="16" rx="4" fill="#FF8A3D" {...S} />
          <rect x="30" y="30" width="40" height="56" rx="10" fill="#FFFFFF" {...S} />
          <rect x="34" y="46" width="32" height="20" fill="#3B82F6" {...S} strokeWidth={3} />
        </g>
      );
    case "book":
      return (
        <g>
          <rect x="14" y="22" width="72" height="58" rx="4" fill="#C0392B" {...S} />
          <rect x="21" y="28" width="58" height="46" fill="#FFFFFF" {...S} strokeWidth={3} />
          <line x1="50" y1="28" x2="50" y2="74" {...S} strokeWidth={3} />
          <line x1="27" y1="40" x2="45" y2="40" {...S} strokeWidth={2.5} />
          <line x1="27" y1="50" x2="45" y2="50" {...S} strokeWidth={2.5} />
          <line x1="55" y1="40" x2="73" y2="40" {...S} strokeWidth={2.5} />
          <line x1="55" y1="50" x2="73" y2="50" {...S} strokeWidth={2.5} />
        </g>
      );
    case "microwave":
      return (
        <g>
          <rect x="8" y="26" width="84" height="52" rx="7" fill="#D5DBE2" {...S} />
          <rect x="15" y="33" width="46" height="38" rx="4" fill="#3B4A5C" {...S} />
          <circle cx="76" cy="44" r="6" fill="#FFFFFF" {...S} strokeWidth={3} />
          <circle cx="76" cy="62" r="4" fill="#FF6B6B" {...S} strokeWidth={3} />
          <rect x="18" y="78" width="10" height="6" fill="#555" {...S} strokeWidth={3} />
          <rect x="72" y="78" width="10" height="6" fill="#555" {...S} strokeWidth={3} />
        </g>
      );
    case "candy":
      return (
        <g>
          <rect x="14" y="34" width="72" height="34" rx="5" fill="#7B4A2D" {...S} />
          <line x1="32" y1="34" x2="32" y2="68" {...S} strokeWidth={3} />
          <line x1="50" y1="34" x2="50" y2="68" {...S} strokeWidth={3} />
          <line x1="68" y1="34" x2="68" y2="68" {...S} strokeWidth={3} />
          <line x1="14" y1="51" x2="86" y2="51" {...S} strokeWidth={3} />
          <path d="M14 34 L4 30 L4 72 L14 68" fill="#E74C3C" {...S} strokeWidth={3} />
          <path d="M86 34 L96 30 L96 72 L86 68" fill="#E74C3C" {...S} strokeWidth={3} />
        </g>
      );
    case "egg":
      return (
        <g>
          <ellipse cx="50" cy="54" rx="23" ry="30" fill="#FFFFFF" {...S} />
          <path d="M38 40 Q42 32 50 30" fill="none" stroke="#DDE3E8" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "popcorn":
      return (
        <g>
          {[[30, 56], [50, 46], [70, 56], [40, 72], [62, 72], [50, 62], [24, 74], [76, 74]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={13} fill="#FFF4C8" {...S} strokeWidth={3} />
              <circle cx={cx + 3} cy={cy - 3} r={4} fill="#FFD84D" />
            </g>
          ))}
        </g>
      );
    case "potato":
      return (
        <g>
          <ellipse cx="50" cy="54" rx="34" ry="24" fill="#C29A5B" transform="rotate(-18 50 54)" {...S} />
          <circle cx="40" cy="50" r="2.5" fill="#8B6A35" />
          <circle cx="58" cy="60" r="2.5" fill="#8B6A35" />
          <circle cx="62" cy="46" r="2.5" fill="#8B6A35" />
        </g>
      );
    case "chip":
      return (
        <g>
          <path d="M16 50 Q20 24 46 22 Q76 20 84 48 Q90 76 54 82 Q20 84 16 50 Z" fill="#F7C948" {...S} />
          <circle cx="40" cy="42" r="4" fill="#FFE9A0" />
          <circle cx="62" cy="56" r="5" fill="#FFE9A0" />
          <circle cx="44" cy="64" r="3" fill="#FFE9A0" />
        </g>
      );
    case "pan":
      return (
        <g>
          <ellipse cx="44" cy="58" rx="34" ry="14" fill="#4A4A4A" {...S} />
          <ellipse cx="44" cy="54" rx="28" ry="9" fill="#F4B942" {...S} strokeWidth={3} />
          <rect x="76" y="53" width="22" height="9" rx="4" fill="#4A4A4A" {...S} />
        </g>
      );
    case "fries":
      return (
        <g>
          {[28, 38, 48, 58, 68].map((x, i) => (
            <rect key={x} x={x} y={18 + (i % 2) * 6} width="9" height="40" rx="2" fill="#F7C948" {...S} strokeWidth={3} />
          ))}
          <path d="M22 50 L78 50 L70 86 L30 86 Z" fill="#E74C3C" {...S} />
        </g>
      );
    case "burr":
      return (
        <g>
          {burrSpikes.map((l, i) => (
            <line key={i} {...l} stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
          ))}
          <circle cx="50" cy="50" r="19" fill="#7A8F3A" {...S} />
        </g>
      );
    case "velcro":
      return (
        <g>
          <rect x="12" y="20" width="76" height="22" rx="4" fill="#4B4F58" {...S} />
          {[20, 30, 40, 50, 60, 70, 80].map((x) => (
            <path key={x} d={`M${x} 42 q4 10 -3 12`} fill="none" stroke={OUTLINE} strokeWidth={3.5} strokeLinecap="round" />
          ))}
          <rect x="12" y="62" width="76" height="22" rx="4" fill="#A5ABB5" {...S} />
          {[20, 30, 40, 50, 60, 70, 80].map((x) => (
            <circle key={x} cx={x} cy={60} r={4} fill="none" stroke={OUTLINE} strokeWidth={3} />
          ))}
        </g>
      );
    case "petri":
      return (
        <g>
          <circle cx="50" cy="50" r="38" fill="#EAF7F0" {...S} />
          {[[24, 40], [30, 66], [48, 78], [72, 70], [76, 36], [44, 24], [30, 52]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={5} fill="#E9C46A" stroke={OUTLINE} strokeWidth={2} />
          ))}
          <circle cx="58" cy="48" r="17" fill="#FFFFFF" stroke="#7FBF6A" strokeWidth={3} strokeDasharray="4 5" />
          <path d="M52 44 Q58 38 64 44 Q68 52 60 56 Q52 56 52 44 Z" fill="#6AA84F" {...S} strokeWidth={2.5} />
        </g>
      );
    case "microscope":
      return (
        <g>
          <rect x="22" y="82" width="56" height="8" rx="3" fill="#374151" {...S} />
          <path d="M66 82 Q86 52 64 24" fill="none" stroke={OUTLINE} strokeWidth={9} strokeLinecap="round" />
          <rect x="30" y="10" width="16" height="46" rx="4" fill="#4C6EF5" transform="rotate(-18 38 33)" {...S} />
          <rect x="26" y="66" width="36" height="6" fill="#374151" {...S} strokeWidth={3} />
        </g>
      );
    case "soda":
      return (
        <g>
          <rect x="47" y="4" width="7" height="42" rx="2" fill="#D9AE7E" {...S} strokeWidth={3} />
          <path d="M26 30 L74 30 L68 88 L32 88 Z" fill="#FF9F43" {...S} />
          <rect x="22" y="24" width="56" height="8" rx="3" fill="#FFFFFF" {...S} strokeWidth={3} />
        </g>
      );
    case "popsicle":
      return (
        <g>
          <rect x="45" y="58" width="10" height="34" rx="4" fill="#E2B97F" {...S} strokeWidth={3} />
          <rect x="30" y="10" width="40" height="56" rx="18" fill="#FF6B8B" {...S} />
          <path d="M38 24 Q40 18 46 18" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "moon":
      return (
        <g>
          <path d="M62 12 A38 38 0 1 0 88 66 A30 30 0 1 1 62 12 Z" fill="#FFE9A8" {...S} />
        </g>
      );
    case "clock":
      return (
        <g>
          <circle cx="50" cy="50" r="38" fill="#FFFFFF" {...S} />
          <line x1="50" y1="50" x2="50" y2="24" {...S} strokeWidth={5} />
          <line x1="50" y1="50" x2="68" y2="58" {...S} strokeWidth={5} />
          <circle cx="50" cy="50" r="4" fill={OUTLINE} />
        </g>
      );
    case "bulb":
      return (
        <g>
          <circle cx="50" cy="42" r="26" fill="#FFE066" {...S} />
          <rect x="39" y="66" width="22" height="16" rx="3" fill="#A0A7B0" {...S} />
          <path d="M42 46 Q50 34 58 46" fill="none" stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case "coin":
      return (
        <g>
          <circle cx="50" cy="50" r="34" fill="#F4C430" {...S} />
          <circle cx="50" cy="50" r="24" fill="none" stroke="#C99A12" strokeWidth={3} />
          <text x="50" y="62" textAnchor="middle" fontFamily={FONT} fontSize="36" fill="#8A6508">$</text>
        </g>
      );
    case "trash":
      return (
        <g>
          <rect x="22" y="22" width="56" height="10" rx="4" fill="#7B848E" {...S} />
          <path d="M28 32 L72 32 L66 88 L34 88 Z" fill="#9AA3AD" {...S} />
          <line x1="42" y1="42" x2="44" y2="78" {...S} strokeWidth={3} />
          <line x1="58" y1="42" x2="56" y2="78" {...S} strokeWidth={3} />
        </g>
      );
    case "flask":
      return (
        <g>
          <path d="M42 12 L58 12 L58 40 L80 82 Q84 90 74 90 L26 90 Q16 90 20 82 L42 40 Z" fill="#D9F1F8" {...S} />
          <path d="M30 70 L70 70 L78 84 Q80 88 74 88 L26 88 Q20 88 22 84 Z" fill="#4CD1A0" />
          <circle cx="44" cy="56" r="3" fill="#FFFFFF" />
          <circle cx="56" cy="64" r="2.5" fill="#FFFFFF" />
        </g>
      );
    case "question":
      return (
        <text x="50" y="82" textAnchor="middle" fontFamily={FONT} fontSize="104" fill="#FF6B6B" stroke={OUTLINE} strokeWidth={5} paintOrder="stroke">?</text>
      );
    case "exclaim":
      return (
        <text x="50" y="82" textAnchor="middle" fontFamily={FONT} fontSize="104" fill="#FFD43B" stroke={OUTLINE} strokeWidth={5} paintOrder="stroke">!</text>
      );
    case "calendar":
      return (
        <g>
          <rect x="14" y="18" width="72" height="68" rx="6" fill="#FFFFFF" {...S} />
          <rect x="14" y="18" width="72" height="20" rx="6" fill="#E74C3C" {...S} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}${c}`} x={22 + c * 16} y={46 + r * 12} width="9" height="7" fill="#C9CED6" />
            ))
          )}
        </g>
      );
    case "radar":
      return (
        <g>
          <path d="M18 40 Q50 84 82 40 Z" fill="#CBD2DA" {...S} />
          <line x1="50" y1="62" x2="50" y2="88" {...S} strokeWidth={5} />
          <rect x="34" y="86" width="32" height="6" rx="3" fill="#6B7280" {...S} strokeWidth={3} />
          <path d="M70 22 Q84 30 86 44" fill="none" stroke="#3B82F6" strokeWidth={4} strokeLinecap="round" />
          <path d="M76 12 Q94 24 96 44" fill="none" stroke="#3B82F6" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "suitcase":
      return (
        <g>
          <path d="M38 34 L38 24 Q38 20 42 20 L58 20 Q62 20 62 24 L62 34" fill="none" {...S} />
          <rect x="14" y="34" width="72" height="46" rx="7" fill="#8B5A2B" {...S} />
          <rect x="44" y="52" width="12" height="10" fill="#F4C430" {...S} strokeWidth={3} />
        </g>
      );
    case "sun":
      return (
        <g>
          {sunRays.map((l, i) => (
            <line key={i} {...l} stroke="#F59E0B" strokeWidth={5} strokeLinecap="round" />
          ))}
          <circle cx="50" cy="50" r="22" fill="#FFD43B" {...S} />
        </g>
      );
    case "gear":
      return (
        <g>
          {gearTeeth.map((a) => (
            <rect key={a} x="43" y="12" width="14" height="18" rx="2" fill="#ADB5BD" {...S} strokeWidth={3} transform={`rotate(${a} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="28" fill="#ADB5BD" {...S} />
          <circle cx="50" cy="50" r="10" fill="#EDEFF2" {...S} />
        </g>
      );
    case "paper":
      return (
        <g>
          <rect x="22" y="12" width="56" height="76" fill="#FFFFFF" {...S} />
          <line x1="32" y1="30" x2="68" y2="30" {...S} strokeWidth={3} />
          <line x1="32" y1="42" x2="68" y2="42" {...S} strokeWidth={3} />
          <line x1="32" y1="54" x2="58" y2="54" {...S} strokeWidth={3} />
        </g>
      );
    case "heart":
      return (
        <path d="M50 84 C8 56 16 18 40 24 C46 26 50 32 50 32 C50 32 54 26 60 24 C84 18 92 56 50 84 Z" fill="#FF5E7A" {...S} />
      );
    case "snow":
      return (
        <g stroke="#7DD3FC" strokeWidth={6} strokeLinecap="round">
          <line x1="50" y1="12" x2="50" y2="88" />
          <line x1="17" y1="31" x2="83" y2="69" />
          <line x1="17" y1="69" x2="83" y2="31" />
        </g>
      );
    case "mold":
      return (
        <path d="M30 56 Q24 38 42 34 Q50 20 64 32 Q82 34 76 52 Q82 70 60 70 Q44 80 34 68 Q24 66 30 56 Z" fill="#6AA84F" {...S} />
      );
    default:
      return null;
  }
};

export const PropIcon: React.FC<{ name: PropName; size: number; rot?: number }> = ({ name, size, rot = 0 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <PropShape name={name} />
  </svg>
);
