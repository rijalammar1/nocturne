import { useEffect, useMemo, useRef } from "react";
import type { ComponentRef, RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";
import type { Table } from "@/lib/types";
import {
  ARRIVE_DISTANCE,
  EYE_HEIGHT,
  FLIGHT_LIMITS,
  FLY_SPEED,
  OVERVIEW_LIMITS,
  OVERVIEW_POSITION,
  OVERVIEW_TARGET,
  SEAT_LIMITS,
  STAGE_FOCUS,
} from "./constants";

export type ControlsRef = RefObject<ComponentRef<typeof OrbitControls> | null>;

interface CameraView {
  position: Vector3;
  target: Vector3;
}

function seatView(seat: Table): CameraView {
  const position = new Vector3(seat.x, EYE_HEIGHT, seat.z);
  const lookDirection = STAGE_FOCUS.clone().sub(position).setLength(0.01);
  return { position, target: position.clone().add(lookDirection) };
}

const OVERVIEW_VIEW: CameraView = {
  position: OVERVIEW_POSITION,
  target: OVERVIEW_TARGET,
};

/** Flies the camera to a seat (or back to the overview) and swaps the control limits on arrival. */
export default function CameraRig({
  seat,
  controls,
}: {
  seat: Table | null;
  controls: ControlsRef;
}) {
  const { camera } = useThree();
  const settled = useRef(false);
  const view = useMemo(() => (seat ? seatView(seat) : OVERVIEW_VIEW), [seat]);

  useEffect(() => {
    settled.current = false;
  }, [view]);

  useFrame(() => {
    const ctrl = controls.current;
    if (!ctrl || settled.current) return;

    Object.assign(ctrl, FLIGHT_LIMITS); // don't let limits clamp the camera mid-flight
    camera.position.lerp(view.position, FLY_SPEED);
    ctrl.target.lerp(view.target, FLY_SPEED);
    ctrl.update();

    if (camera.position.distanceTo(view.position) > ARRIVE_DISTANCE) return;

    camera.position.copy(view.position);
    ctrl.target.copy(view.target);
    Object.assign(ctrl, seat ? SEAT_LIMITS : OVERVIEW_LIMITS);
    ctrl.update();
    settled.current = true;
  });

  return null;
}
