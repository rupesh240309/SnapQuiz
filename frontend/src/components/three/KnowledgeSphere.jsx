
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

export default function KnowledgeSphere() {
  const sphereRef = useRef();
  const reduceMotion = useReducedMotion();

  useFrame((state, delta) => {
    if (sphereRef.current && !reduceMotion) {
      sphereRef.current.rotation.y += delta * 0.3;
      sphereRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 2}
      rotationIntensity={reduceMotion ? 0 : 0.4}
      floatIntensity={reduceMotion ? 0 : 1.5}
    >
      <group>

        {/* Outer knowledge sphere */}
        <mesh ref={sphereRef}>
          <icosahedronGeometry args={[1.6, 2]} />

          <meshStandardMaterial
            color="#BEF264"
            wireframe
            emissive="#BEF264"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Inner core */}
        <mesh>
          <icosahedronGeometry args={[0.9, 1]} />

          <meshStandardMaterial
            color="#365314"
            emissive="#84CC16"
            emissiveIntensity={0.4}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>

        {/* Orbital ring */}
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[2.1, 0.012, 16, 100]} />
          <meshBasicMaterial color="#BEF264" />
        </mesh>

        {/* Second orbital ring */}
        <mesh rotation={[0, Math.PI / 3, Math.PI / 4]}>
          <torusGeometry args={[2.3, 0.008, 16, 100]} />
          <meshBasicMaterial color="#84CC16" />
        </mesh>

      </group>
    </Float>
  );
}
