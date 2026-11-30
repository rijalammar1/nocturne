import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { ACCENT } from "./constants";
import type { LightMode } from "./types";

const MODES: Record<
  LightMode,
  {
    speed: number;
    accent: string;
    accentIntensity: number;
    whiteIntensity: number;
  }
> = {
  house: {
    speed: 0.12,
    accent: "#ffd9a0",
    accentIntensity: 45,
    whiteIntensity: 30,
  },
  peak: {
    speed: 0.9,
    accent: ACCENT,
    accentIntensity: 120,
    whiteIntensity: 60,
  },
};

export default function LightSweep({ mode = "peak" }: { mode?: LightMode }) {
  const group = useRef<Group>(null);
  const { speed, accent, accentIntensity, whiteIntensity } = MODES[mode];

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * speed;
  });

  return (
    <group ref={group} position={[0, 7, 0]}>
      <pointLight
        position={[5, 0, 0]}
        color={accent}
        intensity={accentIntensity}
        distance={16}
      />
      <pointLight
        position={[-5, 0, 0]}
        color="#ffffff"
        intensity={whiteIntensity}
        distance={14}
      />
    </group>
  );
}
