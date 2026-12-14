import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ParticleSpec {
  baseX: number;
  baseY: number;
  baseZ: number;
  speedY: number;
  phase: number;
  scale: number;
}

const DustField: React.FC<{ time: number; seed: number }> = ({ time, seed }) => {
  const particles = useMemo<ParticleSpec[]>(() => {
    const rng = mulberry32(seed);
    return Array.from({ length: 42 }, () => ({
      baseX: (rng() - 0.5) * 15,
      baseY: (rng() - 0.5) * 9,
      baseZ: -4 + rng() * 5,
      speedY: 0.12 + rng() * 0.25,
      phase: rng() * Math.PI * 2,
      scale: 0.025 + rng() * 0.045,
    }));
  }, [seed]);

  return (
    <group>
      {particles.map((p, idx) => {
        const y = ((p.baseY + time * p.speedY + 4.5) % 9) - 4.5;
        const x = p.baseX + Math.sin(time * 0.8 + p.phase) * 0.25;
        return (
          <mesh key={idx} position={[x, y, p.baseZ]} scale={p.scale}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial color="#F3E3AE" transparent opacity={0.55} />
          </mesh>
        );
      })}
    </group>
  );
};

export const GoldStage3D: React.FC<{
  seed?: number;
  ringOffsetX?: number;
  accentScale?: number;
}> = ({ seed = 42, ringOffsetX = 0, accentScale = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const camZ = interpolate(frame, [0, durationInFrames], [6.4, 5.7], {
    extrapolateRight: "clamp",
  });
  const camX = Math.sin(t * 0.35) * 0.22;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 0.15, camZ], fov: 44, near: 0.1, far: 100 }}
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 35%, #121d38 0%, #070b17 58%, #04060d 100%)",
      }}
    >
      <ambientLight intensity={0.45} color="#b8c7e8" />
      <directionalLight position={[4, 6, 5]} intensity={1.9} color="#ffe4a1" />
      <pointLight position={[-4, -3, 3]} intensity={1.2} color="#4e79c7" />

      <group position={[ringOffsetX, 0, -1.2]} scale={accentScale}>
        {/* Outer gold orbital ring */}
        <mesh rotation={[Math.PI / 3 + t * 0.18, t * 0.32, 0]}>
          <torusGeometry args={[2.55, 0.032, 16, 120]} />
          <meshStandardMaterial
            color="#E5C158"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        {/* Inner gold orbital ring */}
        <mesh rotation={[-Math.PI / 4 - t * 0.22, t * 0.48, Math.PI / 6]}>
          <torusGeometry args={[1.85, 0.024, 16, 96]} />
          <meshStandardMaterial
            color="#F5DC8B"
            metalness={0.82}
            roughness={0.26}
          />
        </mesh>

        {/* Subtle geometric centerpiece */}
        <mesh
          position={[0, Math.sin(t * 1.4) * 0.12, 0]}
          rotation={[t * 0.45, t * 0.7, 0]}
        >
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.9}
            roughness={0.18}
            wireframe
          />
        </mesh>
      </group>

      <DustField time={t} seed={seed} />
    </ThreeCanvas>
  );
};
