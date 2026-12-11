
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

export default function ParticleWave() {
  const pointsRef = useRef();
  const reduceMotion = useReducedMotion();

  const count = 60;
  const spacing = 0.18;

  const positions = useMemo(() => {
    const array = new Float32Array(count * count * 3);

    let index = 0;

    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        array[index++] = (x - count / 2) * spacing;
        array[index++] = 0;
        array[index++] = (z - count / 2) * spacing;
      }
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || reduceMotion) return;

    const time = state.clock.elapsedTime;

    const position =
      pointsRef.current.geometry.attributes.position;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i);

      const waveX =
        Math.sin(x * 1.5 + time * 1.2) * 0.35;

      const waveZ =
        Math.cos(z * 1.5 + time * 0.8) * 0.35;

      const mouseWave =
        Math.sin(x * mouseX + z * mouseY + time) * 0.15;

      position.setY(i, waveX + waveZ + mouseWave);
    }

    position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} position={[0, -1.8, 0]}>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#BEF264"
        size={0.035}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />

    </points>
  );
}
