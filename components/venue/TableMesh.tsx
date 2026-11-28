import { isSelectable } from "@/lib/booking";
import type { Table, TableStatus } from "@/lib/types";
import { ACCENT, STATUS_COLORS, STATUS_LABEL_COLORS } from "./constants";
import TableLabel from "./TableLabel";

/** Side tables get a sofa against their wall; the rest get one on the +z side. */
function sofaPlacement(table: Table): {
  position: [number, number, number];
  rotationY: number;
} {
  if (table.x < -6)
    return { position: [-1.6, 0.35, 0], rotationY: Math.PI / 2 };
  if (table.x > 6) return { position: [1.6, 0.35, 0], rotationY: Math.PI / 2 };
  return { position: [0, 0.35, 1.6], rotationY: 0 };
}

interface TableMeshProps {
  table: Table;
  status: TableStatus;
  seated: boolean;
  onPick: (tableId: string) => void;
}

export default function TableMesh({
  table,
  status,
  seated,
  onPick,
}: TableMeshProps) {
  const selected = status === "selected";
  const pickable = isSelectable(status);
  const sofa = sofaPlacement(table);

  return (
    <group
      position={[table.x, 0, table.z]}
      onClick={(e) => {
        e.stopPropagation();
        if (pickable) onPick(table.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = pickable ? "pointer" : "not-allowed";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.8, 28]} />
        <meshStandardMaterial
          color={STATUS_COLORS[status]}
          emissive={selected ? ACCENT : "#000"}
          emissiveIntensity={0.7}
          roughness={0.35}
          metalness={0.3}
        />
      </mesh>
      <mesh position={sofa.position} rotation={[0, sofa.rotationY, 0]}>
        <boxGeometry args={[2.6, 0.7, 0.6]} />
        <meshStandardMaterial color="#161616" roughness={0.9} />
      </mesh>
      {!seated && (
        <TableLabel text={table.name} color={STATUS_LABEL_COLORS[status]} />
      )}
    </group>
  );
}
