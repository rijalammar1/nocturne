import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { ACCENT } from "./constants";

export default function LightSweep() {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = clock.elapsedTime * 0.4;
  });
  return (
    <group ref={group} position={[0, 7, 0]}>
      <pointLight
        position={[5, 0, 0]}
        color={ACCENT}
        intensity={90}
        distance={16}
      />
      <pointLight
        position={[-5, 0, 0]}
        color="#ffffff"
        intensity={40}
        distance={14}
      />
    </group>
  );
}
