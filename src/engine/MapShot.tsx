import React, { useMemo } from "react";
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MapSpec } from "./types";
import type { Layout } from "./theme";
import { FONT, OUTLINE, easeInOut, pop } from "./theme";

type CountryFeature = {
  type: "Feature";
  id?: string | number;
  geometry: unknown;
  properties: { name?: string };
};

export const MapShot: React.FC<{ spec: MapSpec; L: Layout; dur: number }> = ({
  spec,
  L,
  dur,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { w, h, portrait, unit } = L;

  const countries = useMemo(() => {
    const topo = worldAtlas as unknown as Parameters<typeof feature>[0] & {
      objects: { countries: Parameters<typeof feature>[1] };
    };
    const fc = feature(topo, topo.objects.countries) as unknown as {
      features: CountryFeature[];
    };
    return fc.features;
  }, []);

  const graticule = useMemo(() => geoGraticule10(), []);

  const progress = easeInOut(frame / Math.max(1, dur * 0.72));
  const fromC = spec.fromCenter ?? [spec.center[0] - 18, spec.center[1] - 6];
  const lon = fromC[0] + (spec.center[0] - fromC[0]) * progress;
  const lat = fromC[1] + (spec.center[1] - fromC[1]) * progress;

  const cx = w * 0.5;
  const cy = portrait ? h * 0.38 : h * 0.48;
  const baseRadius = unit * (portrait ? 0.41 : 0.39) * (spec.zoom ?? 1);
  const pushScale = 1 + 0.05 * Math.min(1, frame / Math.max(1, dur));
  const r = baseRadius * pushScale;

  const projection = geoOrthographic()
    .scale(r)
    .translate([cx, cy])
    .rotate([-lon, -lat, 0])
    .clipAngle(90);

  const pathGen = geoPath(projection);
  const hiSet = new Set(spec.highlightIso ?? []);

  // Optional curved route arc on the globe
  let routePath: string | null = null;
  if (spec.routeFrom && spec.routeTo) {
    const interp = geoInterpolate(spec.routeFrom, spec.routeTo);
    const routeFrac = easeInOut((frame - fps * 0.35) / Math.max(1, fps * 1.1));
    if (routeFrac > 0.02) {
      const steps = 20;
      const maxK = Math.max(1, Math.round(steps * routeFrac));
      const coords = Array.from({ length: maxK + 1 }, (_, k) => interp(k / steps));
      routePath = pathGen({
        type: "LineString",
        coordinates: coords,
      } as unknown as Parameters<typeof pathGen>[0]);
    }
  }

  const pinPos = projection(spec.center);
  const pinPop = pop(frame, fps, Math.round(fps * 0.3));
  const rippleR = ((frame * 1.4) % 42) + 8;
  const rippleOp = Math.max(0, 1 - (rippleR - 8) / 42);
  const gridStep = portrait ? 90 : 80;

  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="map-blueprint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#134BA0" />
          <stop offset="100%" stopColor="#08214F" />
        </linearGradient>
        <radialGradient id="globe-ocean" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#3B93F7" />
          <stop offset="65%" stopColor="#1C5DC2" />
          <stop offset="100%" stopColor="#0E3474" />
        </radialGradient>
        <radialGradient id="map-vig" cx="50%" cy="48%" r="70%">
          <stop offset="58%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.38)" />
        </radialGradient>
      </defs>

      {/* Deep cobalt blueprint grid */}
      <rect x={0} y={0} width={w} height={h} fill="url(#map-blueprint)" />
      <g stroke="rgba(160, 210, 255, 0.14)" strokeWidth={1.5}>
        {Array.from({ length: Math.ceil(w / gridStep) + 1 }, (_, i) => (
          <line key={`gx${i}`} x1={i * gridStep} y1={0} x2={i * gridStep} y2={h} />
        ))}
        {Array.from({ length: Math.ceil(h / gridStep) + 1 }, (_, i) => (
          <line key={`gy${i}`} x1={0} y1={i * gridStep} x2={w} y2={i * gridStep} />
        ))}
      </g>

      {/* Soft drop glow behind globe */}
      <circle cx={cx} cy={cy + 14} r={r * 1.03} fill="rgba(0, 0, 0, 0.32)" />

      {/* Ocean sphere */}
      <circle cx={cx} cy={cy} r={r} fill="url(#globe-ocean)" stroke={OUTLINE} strokeWidth={7} />

      {/* Graticule */}
      <path
        d={pathGen(graticule) ?? ""}
        fill="none"
        stroke="rgba(255, 255, 255, 0.16)"
        strokeWidth={1.5}
      />

      {/* Countries */}
      {countries.map((c, idx) => {
        const d = pathGen(c as unknown as Parameters<typeof pathGen>[0]);
        if (!d) return null;
        const isHi = hiSet.has(String(c.id ?? ""));
        return (
          <path
            key={`${c.id ?? idx}`}
            d={d}
            fill={isHi ? "#FFE135" : "#67C472"}
            stroke={OUTLINE}
            strokeWidth={isHi ? 3.2 : 1.8}
            strokeLinejoin="round"
          />
        );
      })}

      {/* Outer crisp comic rim + gloss crescent */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={OUTLINE} strokeWidth={7} />
      <path
        d={`M ${cx - r * 0.62} ${cy - r * 0.56} A ${r * 0.85} ${r * 0.85} 0 0 1 ${cx + r * 0.42} ${cy - r * 0.72}`}
        fill="none"
        stroke="rgba(255, 255, 255, 0.25)"
        strokeWidth={8}
        strokeLinecap="round"
      />

      {/* Animated route arc */}
      {routePath && (
        <g>
          <path d={routePath} fill="none" stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
          <path
            d={routePath}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={5}
            strokeDasharray="12 10"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Bouncing comic yellow-red pin + location badge */}
      {pinPos && (
        <g transform={`translate(${pinPos[0]}, ${pinPos[1]})`}>
          <circle cx={0} cy={0} r={rippleR} fill="none" stroke="#FFE135" strokeWidth={4} opacity={rippleOp} />
          <g transform={`scale(${Math.max(0, pinPop)})`}>
            <path
              d="M0 0 C-18 -26 -24 -46 0 -58 C24 -46 18 -26 0 0 Z"
              fill="#FF4D4D"
              stroke={OUTLINE}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            <circle cx={0} cy={-38} r={9} fill="#FFE135" stroke={OUTLINE} strokeWidth={3.5} />
          </g>
        </g>
      )}

      {/* Location Pill Banner */}
      <g
        transform={`translate(${portrait ? w * 0.665 : cx}, ${cy + r + (portrait ? 48 : 46)}) scale(${Math.max(0, pinPop)})`}
      >
        <rect
          x={-unit * (portrait ? 0.27 : 0.34)}
          y={-28}
          width={unit * (portrait ? 0.54 : 0.68)}
          height={spec.pinSub ? 78 : 54}
          rx={20}
          fill="#FFE135"
          stroke={OUTLINE}
          strokeWidth={5}
        />
        <text
          x={0}
          y={4}
          textAnchor="middle"
          fontFamily={FONT}
          fontSize={Math.round(unit * (portrait ? 0.033 : 0.04))}
          fill={OUTLINE}
        >
          {spec.pinLabel}
        </text>
        {spec.pinSub && (
          <text
            x={0}
            y={34}
            textAnchor="middle"
            fontFamily={FONT}
            fontSize={Math.round(unit * (portrait ? 0.022 : 0.028))}
            fill="#1E3A8A"
          >
            {spec.pinSub}
          </text>
        )}
      </g>

      <rect x={0} y={0} width={w} height={h} fill="url(#map-vig)" />
    </svg>
  );
};
