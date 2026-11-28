import { ACCENT } from "./constants";

interface Piece {
  key: string;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  roughness?: number;
  metalness?: number;
}

const PIECES: Piece[] = [
  {
    key: "floor",
    position: [0, -0.1, 0],
    size: [28, 0.2, 24],
    color: "#0d0d0d",
    roughness: 0.6,
    metalness: 0.4,
  },
  {
    key: "stage",
    position: [0, 0.6, -10.5],
    size: [14, 1.2, 3],
    color: "#141414",
  },
  {
    key: "dj-booth",
    position: [0, 1.5, -10.5],
    size: [4, 0.8, 1.2],
    color: "#222",
    emissive: ACCENT,
    emissiveIntensity: 0.25,
  },
  {
    key: "backdrop",
    position: [0, 3, -11.9],
    size: [14, 4, 0.2],
    color: ACCENT,
    emissive: ACCENT,
    emissiveIntensity: 0.35,
  },
  {
    key: "bar",
    position: [12.3, 0.6, 0],
    size: [1.2, 1.2, 14],
    color: "#1a1a1a",
    emissive: ACCENT,
    emissiveIntensity: 0.12,
  },
  {
    key: "vip-platform",
    position: [-11.3, 0.15, 0],
    size: [5, 0.3, 16],
    color: "#181818",
  },
];

/** Static architecture of the club: floor, stage, DJ booth, bar and VIP deck. */
export default function VenueShell() {
  return (
    <>
      {PIECES.map((p) => (
        <mesh
          key={p.key}
          position={p.position}
          receiveShadow={p.key === "floor"}
        >
          <boxGeometry args={p.size} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.emissive ?? "#000"}
            emissiveIntensity={p.emissiveIntensity ?? 0}
            roughness={p.roughness ?? 0.8}
            metalness={p.metalness ?? 0}
          />
        </mesh>
      ))}
      <gridHelper args={[10, 10, ACCENT, "#2a2a2a"]} position={[0, 0.02, 0]} />
    </>
  );
}
