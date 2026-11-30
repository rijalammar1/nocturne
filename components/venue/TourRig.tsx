import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { ControlsRef } from "./CameraRig";
import {
  FLIGHT_LIMITS,
  TOUR_ARRIVE,
  TOUR_DWELL_SECONDS,
  TOUR_RATE,
  TOUR_STOPS,
} from "./constants";

interface TourRigProps {
  controls: ControlsRef;
  onStep: (index: number) => void;
  onEnd: () => void;
}

/** Moves the camera through TOUR_STOPS, pausing at each one. Mounted only while the tour runs. */
export default function TourRig({ controls, onStep, onEnd }: TourRigProps) {
  const { camera } = useThree();
  const index = useRef(0);
  const dwell = useRef(0);
  const announced = useRef(-1);
  const ended = useRef(false);

  useEffect(() => {
    const ctrl = controls.current;
    if (ctrl) {
      Object.assign(ctrl, FLIGHT_LIMITS);
      ctrl.enabled = false;
    }
    return () => {
      if (controls.current) controls.current.enabled = true;
    };
  }, [controls]);

  useFrame((_, delta) => {
    const ctrl = controls.current;
    if (!ctrl || ended.current) return;

    const stop = TOUR_STOPS[index.current];
    if (announced.current !== index.current) {
      announced.current = index.current;
      onStep(index.current);
    }

    const k = 1 - Math.exp(-TOUR_RATE * delta); // frame-rate independent easing
    camera.position.lerp(stop.position, k);
    ctrl.target.lerp(stop.target, k);
    ctrl.update();

    if (camera.position.distanceTo(stop.position) > TOUR_ARRIVE) return;
    dwell.current += delta;
    if (dwell.current < TOUR_DWELL_SECONDS) return;

    dwell.current = 0;
    if (index.current === TOUR_STOPS.length - 1) {
      ended.current = true;
      onEnd();
      return;
    }
    index.current += 1;
  });

  return null;
}
