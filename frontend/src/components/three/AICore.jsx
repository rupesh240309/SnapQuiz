
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Line } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

export default function AICore({
  position = [0, 0, 0],
}) {
  const networkRef = useRef();
  const ringRef = useRef();
  const coreRef = useRef();

  const reduceMotion = useReducedMotion();

  // Neural network nodes
  const nodes = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;

      return [
        Math.cos(angle) * 0.85,
        Math.sin(angle) * 0.85,
        Math.sin(i * 1.5) * 0.35,
      ];
    });
  }, []);

  // Animation loop
  useFrame(({ clock }, delta) => {
    if (reduceMotion) return;

    const time = clock.elapsedTime;

    if (networkRef.current) {
      networkRef.current.rotation.y += delta * 0.35;
      networkRef.current.rotation.z += delta * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
    }

    if (coreRef.current) {
      const scale = 1 + Math.sin(time * 2) * 0.06;

      coreRef.current.scale.setScalar(scale);
    }
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={0}
      floatIntensity={reduceMotion ? 0 : 0.3}
    >
      <group position={position}>

        {/* Central AI Core */}
        <group ref={coreRef}>
          <mesh>
            <sphereGeometry args={[0.38, 32, 32]} />

            <meshStandardMaterial
              color="#18251A"
              emissive="#BEF264"
              emissiveIntensity={0.2}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>

          <Text
            position={[0, 0, 0.4]}
            fontSize={0.26}
            color="#BEF264"
            anchorX="center"
            anchorY="middle"
          >
            AI
          </Text>
        </group>

        {/* Rotating Neural Network */}
        <group ref={networkRef}>

          {/* Outer Network Geometry */}
          <mesh>
            <icosahedronGeometry args={[0.9, 1]} />

            <meshBasicMaterial
              color="#BEF264"
              wireframe
              transparent
              opacity={0.15}
            />
          </mesh>

          {/* Glowing Neural Nodes */}
          {nodes.map((node, index) => (
            <mesh key={index} position={node}>
              <sphereGeometry args={[0.045, 12, 12]} />

              <meshBasicMaterial color="#D9F99D" />
            </mesh>
          ))}

          {/* Neural Connections */}
          {nodes.map((node, index) => (
            <group key={index}>

              <Line
                points={[
                  node,
                  nodes[(index + 1) % nodes.length],
                ]}
                color="#BEF264"
                lineWidth={1}
                transparent
                opacity={0.5}
              />

              <Line
                points={[
                  node,
                  nodes[(index + 4) % nodes.length],
                ]}
                color="#BEF264"
                lineWidth={1}
                transparent
                opacity={0.2}
              />

            </group>
          ))}

        </group>

        {/* Rotating Orbital Rings */}
        <group ref={ringRef}>

          <mesh rotation={[0.6, 0.4, 0.3]}>
            <torusGeometry args={[1.1, 0.012, 8, 96]} />

            <meshBasicMaterial
              color="#BEF264"
              transparent
              opacity={0.7}
            />
          </mesh>

          <mesh rotation={[-0.6, 0.5, -0.3]}>
            <torusGeometry args={[1.2, 0.01, 8, 96]} />

            <meshBasicMaterial
              color="#BEF264"
              transparent
              opacity={0.4}
            />
          </mesh>

        </group>

        {/* Core Lighting */}
        <pointLight
          color="#BEF264"
          intensity={2}
          distance={4}
        />

      </group>
    </Float>
  );
}
