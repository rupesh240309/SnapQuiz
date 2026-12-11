
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

export default function CameraRig() {
  const reduceMotion = useReducedMotion();

  useFrame((state, delta) => {
    const { camera, pointer, size } = state;

    const aspect = size.width / size.height;

    const distance = Math.max(12, 11 / aspect);

    const targetX = reduceMotion
      ? 0
      : pointer.x * 0.6;

    const targetY = reduceMotion
      ? 1.5
      : 1.5 + pointer.y * 0.35;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      3,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY,
      3,
      delta
    );

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      distance,
      3,
      delta
    );

    camera.lookAt(0, 0, 0);
  });

  return null;
}
