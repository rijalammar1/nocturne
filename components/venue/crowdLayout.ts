import type { Table } from "@/lib/types";

export type Pose = "dance" | "sit" | "dj" | "stand";

export interface AvatarSpec {
  key: string;
  pose: Pose;
  position: [number, number, number];
  rotationY: number;
  shirt: number;
  skin: number;
  phase: number;
  speed: number;
  /** How high the arms go while dancing (radians). */
  lift: number;
}

export const SHIRT_COLORS = [
  "#e8e8e8",
  "#c6ff00",
  "#ff4d4d",
  "#2ec4b6",
  "#ffb020",
  "#3a3a3a",
  "#f472b6",
];
export const SKIN_TONES = [
  "#f1c27d",
  "#e0ac69",
  "#c68642",
  "#8d5524",
  "#5c3a21",
];

const SEAT_HEIGHT = 0.7;
const STAGE_TOP = 1.2;
const DANCE_COLUMNS = 9;
const DANCE_ROWS = 6;
/** Share of dance-floor grid cells that get a dancer. Lower this if the scene runs slowly. */
const DANCER_CHANCE = 0.6;
const BAR_SPOTS: [number, number][] = [
  [11.2, -6],
  [11.2, -2],
  [11.2, 2],
  [11.2, 6],
];

/** Small seeded random generator so the crowd looks the same every time. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Where the sofa of a table is, which way it faces and which way it runs (matches TableMesh). */
function sofaFrame(table: Table) {
  if (table.x < -6)
    return {
      centre: [table.x - 1.6, table.z],
      axis: [0, 1],
      facing: Math.PI / 2,
    };
  if (table.x > 6)
    return {
      centre: [table.x + 1.6, table.z],
      axis: [0, 1],
      facing: -Math.PI / 2,
    };
  return { centre: [table.x, table.z + 1.6], axis: [1, 0], facing: Math.PI };
}

/** Everyone in the venue. Tables listed in `occupied` get people sitting on their sofa. */
export function buildCrowd(
  tables: Table[],
  occupied: ReadonlySet<string>,
): AvatarSpec[] {
  const random = seeded(7);
  const pick = (n: number) => Math.floor(random() * n);
  const make = (
    key: string,
    pose: Pose,
    position: [number, number, number],
    rotationY: number,
  ): AvatarSpec => ({
    key,
    pose,
    position,
    rotationY,
    shirt: pick(SHIRT_COLORS.length),
    skin: pick(SKIN_TONES.length),
    phase: random() * Math.PI * 2,
    speed: 2.2 + random() * 1.6,
    lift: 1.9 + random() * 0.9,
  });

  const specs: AvatarSpec[] = [];

  // DJs behind the booth, facing the room. (Generated first so the rest does not change with the event.)
  specs.push(make("dj-0", "dj", [-0.9, STAGE_TOP, -11.5], 0));
  specs.push(make("dj-1", "dj", [0.9, STAGE_TOP, -11.5], 0));

  // Dance floor, everyone facing the stage.
  for (let col = 0; col < DANCE_COLUMNS; col++) {
    for (let row = 0; row < DANCE_ROWS; row++) {
      if (random() > DANCER_CHANCE) continue;
      const x = -4.8 + col * 1.2 + (random() - 0.5) * 0.7;
      const z = -4 + row * 1.3 + (random() - 0.5) * 0.7;
      specs.push(
        make(
          `dancer-${col}-${row}`,
          "dance",
          [x, 0, z],
          Math.PI + (random() - 0.5) * 0.7,
        ),
      );
    }
  }

  // Leaning on the bar.
  BAR_SPOTS.forEach(([x, z], i) =>
    specs.push(make(`bar-${i}`, "stand", [x, 0, z], Math.PI / 2)),
  );

  // Groups on the sofas of reserved tables.
  tables.forEach((table) => {
    if (!occupied.has(table.id)) return;
    const { centre, axis, facing } = sofaFrame(table);
    const dir = [Math.sin(facing), Math.cos(facing)]; // direction the seated people look
    const offsets = table.capacity >= 6 ? [-0.85, 0, 0.85] : [-0.5, 0.5];

    offsets.forEach((k, i) => {
      const x = centre[0] + axis[0] * k + dir[0] * 0.12;
      const z = centre[1] + axis[1] * k + dir[1] * 0.12;
      specs.push(
        make(`${table.id}-sit-${i}`, "sit", [x, SEAT_HEIGHT, z], facing),
      );
    });

    // Bigger tables also have someone standing next to it with a drink.
    if (table.capacity >= 8) {
      const x = table.x + axis[0] * 1.7;
      const z = table.z + axis[1] * 1.7;
      specs.push(
        make(
          `${table.id}-stand`,
          "stand",
          [x, 0, z],
          Math.atan2(-axis[0], -axis[1]),
        ),
      );
    }
  });

  return specs;
}
