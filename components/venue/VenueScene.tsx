"use client";
import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Table } from "@/lib/types";
import CameraRig from "./CameraRig";
import type { ControlsRef } from "./CameraRig";
import { OVERVIEW_POSITION } from "./constants";
import LightSweep from "./LightSweep";
import TableMesh from "./TableMesh";
import type { VenueViewProps } from "./types";
import VenueShell from "./VenueShell";

interface VenueSceneProps extends VenueViewProps {
  /** When set, the camera sits at this table and looks at the stage. */
  seat?: Table | null;
}

export default function VenueScene({
  tables,
  statusOf,
  onPick,
  seat = null,
}: VenueSceneProps) {
  const controls: ControlsRef = useRef(null);

  return (
    <Canvas
      shadows
      camera={{ position: OVERVIEW_POSITION.toArray(), fov: 45 }}
      dpr={[1, 1.75]}
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 28, 60]} />
      <ambientLight intensity={0.35} />
      <LightSweep />
      <VenueShell />
      {tables.map((table) => (
        <TableMesh
          key={table.id}
          table={table}
          status={statusOf(table)}
          seated={seat?.id === table.id}
          onPick={onPick}
        />
      ))}
      <OrbitControls ref={controls} />
      <CameraRig seat={seat} controls={controls} />
    </Canvas>
  );
}
