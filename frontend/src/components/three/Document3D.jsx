
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Text } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

export default function Document3D({
  position = [0, 0, 0],
}) {
  const scannerRef = useRef();
  const reduceMotion = useReducedMotion();


useFrame(({ clock }) => {
  if (!scannerRef.current) return;

  const time = clock.elapsedTime % 8;

  scannerRef.current.visible =
    reduceMotion || time < 2;

  scannerRef.current.position.y = reduceMotion
    ? 0
    : 0.65 - (time / 2) * 1.3;
});


  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.15}
      floatIntensity={reduceMotion ? 0 : 0.5}
    >
      <group
        position={position}
        rotation={[0.05, -0.2, 0.04]}
      >

        {/* Back Document */}
        <RoundedBox
          args={[1.7, 2.3, 0.08]}
          radius={0.08}
          position={[-0.18, 0.12, -0.2]}
          rotation={[0, 0, 0.15]}
        >
          <meshStandardMaterial color="#27272A" />
        </RoundedBox>

        {/* Middle Document */}
        <RoundedBox
          args={[1.7, 2.3, 0.08]}
          radius={0.08}
          position={[-0.09, 0.06, -0.1]}
          rotation={[0, 0, 0.07]}
        >
          <meshStandardMaterial color="#3F3F46" />
        </RoundedBox>

        {/* Main Document Border */}
        <RoundedBox
          args={[1.74, 2.34, 0.08]}
          radius={0.09}
        >
          <meshStandardMaterial
            color="#BEF264"
            emissive="#BEF264"
            emissiveIntensity={0.3}
          />
        </RoundedBox>

        {/* Main Document Surface */}
        <RoundedBox
          args={[1.68, 2.28, 0.08]}
          radius={0.07}
          position={[0, 0, 0.025]}
        >
          <meshStandardMaterial color="#18181B" />
        </RoundedBox>

        {/* PDF Badge */}
        <RoundedBox
          args={[0.45, 0.28, 0.02]}
          radius={0.04}
          position={[-0.47, 0.85, 0.08]}
        >
          <meshStandardMaterial color="#BEF264" />
        </RoundedBox>

        <Text
          position={[-0.47, 0.85, 0.1]}
          fontSize={0.13}
          color="#09090B"
          anchorX="center"
          anchorY="middle"
        >
          PDF
        </Text>

        {/* Document Heading */}
        <Text
          position={[0.25, 0.85, 0.09]}
          fontSize={0.1}
          color="#A1A1AA"
          anchorX="center"
        >
          Study Notes
        </Text>

        {/* Document Text Lines */}
        {Array.from({ length: 8 }, (_, index) => {
          const width = index % 3 === 0 ? 1.3 : 1.05;

          return (
            <mesh
              key={index}
              position={[
                -0.65 + width / 2,
                0.52 - index * 0.18,
                0.08,
              ]}
            >
              <planeGeometry args={[width, 0.045]} />
              <meshBasicMaterial color="#71717A" />
            </mesh>
          );
        })}

        {/* Animated Scanner */}
        <group ref={scannerRef} position={[0, 0, 0.12]}>

          {/* Scanning Area */}
          <mesh position={[0, 0.07, 0]}>
            <planeGeometry args={[1.6, 0.16]} />
            <meshBasicMaterial
              color="#BEF264"
              transparent
              opacity={0.12}
              depthWrite={false}
            />
          </mesh>

          {/* Laser Line */}
          <mesh>
            <planeGeometry args={[1.6, 0.025]} />
            <meshBasicMaterial color="#D9F99D" />
          </mesh>

        </group>

      </group>
    </Float>
  );
}
