import { useMemo } from "react";

const N = 21;

/** Small seeded PRNG so the same code always draws the same pattern. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const ch of seed) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
}

const inFinder = (x: number, y: number) =>
  (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);

const FINDERS: [number, number][] = [
  [0, 0],
  [N - 7, 0],
  [0, N - 7],
];

/** Decorative QR-style pattern for the prototype. It is not scannable. */
export default function TicketQr({ code }: { code: string }) {
  const cells = useMemo(() => {
    const next = seeded(code);
    const out: [number, number][] = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (!inFinder(x, y) && next() > 0.5) out.push([x, y]);
      }
    }
    return out;
  }, [code]);

  return (
    <svg
      viewBox={`-1 -1 ${N + 2} ${N + 2}`}
      className="h-36 w-36"
      role="img"
      aria-label="Booking code pattern"
      shapeRendering="crispEdges"
    >
      <rect x="-1" y="-1" width={N + 2} height={N + 2} fill="#fff" />
      {FINDERS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#070707" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#070707" />
        </g>
      ))}
      {cells.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill="#070707"
        />
      ))}
    </svg>
  );
}
