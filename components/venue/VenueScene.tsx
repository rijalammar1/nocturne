"use client";
import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Table } from "@/lib/types";
import CameraRig from "./CameraRig";
import type { ControlsRef } from "./CameraRig";
import { OVERVIEW_POSITION } from "./constants";
import Crowd from "./Crowd";
import LightSweep from "./LightSweep";
import TableMesh from "./TableMesh";
import TourRig from "./TourRig";
import type { LightMode, VenueViewProps } from "./types";
import VenueShell from "./VenueShell";

interface VenueSceneProps extends VenueViewProps {
  /** When set, the camera sits at this table and looks at the stage. */
  seat?: Table | null;
  lights?: LightMode;
  tour?: boolean;
  /** Show the animated crowd. */
  crowd?: boolean;
  onTourStep?: (index: number) => void;
  onTourEnd?: () => void;
}

export default function VenueScene({
  tables,
  statusOf,
  onPick,
  seat = null,
  lights = "peak",
  tour = false,
  crowd = false,
  onTourStep,
  onTourEnd,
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
      <ambientLight intensity={lights === "house" ? 0.75 : 0.3} />
      <LightSweep mode={lights} />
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
      {crowd && <Crowd tables={tables} statusOf={statusOf} />}
      <OrbitControls ref={controls} />
      {tour ? (
        <TourRig
          controls={controls}
          onStep={(i) => onTourStep?.(i)}
          onEnd={() => onTourEnd?.()}
        />
      ) : (
        <CameraRig seat={seat} controls={controls} />
      )}
    </Canvas>
  );
}
