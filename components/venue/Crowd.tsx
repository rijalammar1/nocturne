"use client";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BoxGeometry, MeshStandardMaterial, SphereGeometry } from "three";
import type { Group } from "three";
import type { Table, TableStatus } from "@/lib/types";
import { SHIRT_COLORS, SKIN_TONES, buildCrowd } from "./crowdLayout";
import type { AvatarSpec } from "./crowdLayout";

interface Rig {
  body: Group | null;
  torso: Group | null;
  head: Group | null;
  armL: Group | null;
  armR: Group | null;
}

interface Entry {
  spec: AvatarSpec;
  parts: Rig;
}

/** Shared geometry and materials: every person reuses these, so the crowd stays cheap. */
const GEO = {
  legs: new BoxGeometry(0.34, 0.76, 0.2),
  thighs: new BoxGeometry(0.34, 0.14, 0.5),
  shins: new BoxGeometry(0.3, 0.75, 0.14),
  chest: new BoxGeometry(0.42, 0.62, 0.24),
  arm: new BoxGeometry(0.11, 0.5, 0.11),
  head: new SphereGeometry(0.17, 12, 10),
};
const SHIRTS = SHIRT_COLORS.map(
  (color) => new MeshStandardMaterial({ color, roughness: 0.8 }),
);
const SKINS = SKIN_TONES.map(
  (color) => new MeshStandardMaterial({ color, roughness: 0.7 }),
);
const PANTS = new MeshStandardMaterial({ color: "#1b1b1b", roughness: 0.9 });

const STANDING_HIPS = 0.76;
const SEATED_HIPS = 0.78;

function Avatar({
  spec,
  registry,
}: {
  spec: AvatarSpec;
  registry: Map<string, Entry>;
}) {
  const parts = useRef<Rig>({
    body: null,
    torso: null,
    head: null,
    armL: null,
    armR: null,
  });

  useEffect(() => {
    registry.set(spec.key, { spec, parts: parts.current });
    return () => {
      registry.delete(spec.key);
    };
  }, [spec, registry]);

  const seated = spec.pose === "sit";
  const shirt = SHIRTS[spec.shirt];

  return (
    <group position={spec.position} rotation={[0, spec.rotationY, 0]}>
      <group
        ref={(g) => {
          parts.current.body = g;
        }}
      >
        {seated ? (
          <>
            <mesh
              geometry={GEO.thighs}
              material={PANTS}
              position={[0, 0.77, 0.28]}
            />
            <mesh
              geometry={GEO.shins}
              material={PANTS}
              position={[0, 0.375, 0.5]}
            />
          </>
        ) : (
          <mesh geometry={GEO.legs} material={PANTS} position={[0, 0.38, 0]} />
        )}

        <group
          ref={(g) => {
            parts.current.torso = g;
          }}
          position={[0, seated ? SEATED_HIPS : STANDING_HIPS, 0]}
        >
          <mesh geometry={GEO.chest} material={shirt} position={[0, 0.31, 0]} />
          <group
            ref={(g) => {
              parts.current.head = g;
            }}
            position={[0, 0.62, 0]}
          >
            <mesh
              geometry={GEO.head}
              material={SKINS[spec.skin]}
              position={[0, 0.2, 0]}
            />
          </group>
          <group
            ref={(g) => {
              parts.current.armL = g;
            }}
            position={[-0.28, 0.58, 0]}
          >
            <mesh
              geometry={GEO.arm}
              material={shirt}
              position={[0, -0.25, 0]}
            />
          </group>
          <group
            ref={(g) => {
              parts.current.armR = g;
            }}
            position={[0.28, 0.58, 0]}
          >
            <mesh
              geometry={GEO.arm}
              material={shirt}
              position={[0, -0.25, 0]}
            />
          </group>
        </group>
      </group>
    </group>
  );
}

/** Rotations are set every frame from the person's pose, speed and phase. */
function animate({ spec, parts }: Entry, t: number) {
  const { body, torso, head, armL, armR } = parts;
  if (!body || !torso || !head || !armL || !armR) return;
  const s = spec.speed;
  const ph = spec.phase;

  switch (spec.pose) {
    case "dance":
      body.position.y = Math.abs(Math.sin(t * s + ph)) * 0.09;
      torso.rotation.z = Math.sin(t * s * 0.5 + ph) * 0.12;
      torso.rotation.y = Math.sin(t * s * 0.5 + ph) * 0.25;
      head.rotation.x = Math.sin(t * s + ph) * 0.12;
      armL.rotation.z = -(spec.lift + Math.sin(t * s + ph) * 0.45);
      armR.rotation.z = spec.lift + Math.sin(t * s + ph + Math.PI) * 0.45;
      break;
    case "dj":
      body.position.y = Math.abs(Math.sin(t * s * 0.7 + ph)) * 0.02;
      torso.rotation.z = Math.sin(t * s * 0.5 + ph) * 0.06;
      head.rotation.x = 0.15 + Math.sin(t * s + ph) * 0.1;
      armL.rotation.x = -0.75 + Math.sin(t * s * 1.3 + ph) * 0.15;
      armR.rotation.x = -0.75 + Math.sin(t * s * 1.1 + ph + 1) * 0.2;
      break;
    case "sit":
      torso.rotation.x = Math.sin(t * 0.6 + ph) * 0.05;
      head.rotation.y = Math.sin(t * 0.4 + ph) * 0.45;
      armL.rotation.x = -0.9;
      armR.rotation.x = -1.2 + Math.sin(t * 0.7 + ph) * 0.35;
      break;
    case "stand":
      torso.rotation.z = Math.sin(t * 0.7 + ph) * 0.04;
      head.rotation.y = Math.sin(t * 0.5 + ph) * 0.5;
      armL.rotation.z = -0.08;
      armR.rotation.z = 0.1;
      armR.rotation.x = -1.3 + Math.sin(t * 0.9 + ph) * 0.2;
      break;
  }
}

interface CrowdProps {
  tables: Table[];
  statusOf: (table: Table) => TableStatus;
}

/** People sitting at reserved tables, dancing on the floor, playing at the booth and standing at the bar. */
export default function Crowd({ tables, statusOf }: CrowdProps) {
  const registry = useMemo(() => new Map<string, Entry>(), []);

  // Joined into a string so the crowd is only rebuilt when the set of taken tables really changes.
  const occupiedKey = tables
    .filter((t) => statusOf(t) === "reserved")
    .map((t) => t.id)
    .join(",");
  const specs = useMemo(
    () => buildCrowd(tables, new Set(occupiedKey.split(",").filter(Boolean))),
    [tables, occupiedKey],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    registry.forEach((entry) => animate(entry, t));
  });

  return (
    <group>
      {specs.map((spec) => (
        <Avatar key={spec.key} spec={spec} registry={registry} />
      ))}
    </group>
  );
}
