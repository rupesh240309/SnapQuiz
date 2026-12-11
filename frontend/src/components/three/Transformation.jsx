
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

import Document3D from "./Document3D";
import AICore from "./AICore";
import QuizCard3D from "./QuizCard3D";
import EnergyFlow from "./EnergyFlow";

export default function Transformation() {
  const inputFlowRef = useRef();
  const outputFlowRef = useRef();
  const progressRef = useRef();

  const reduceMotion = useReducedMotion();

  const duration = 8;

  useFrame(({ clock }) => {
    const time = clock.elapsedTime % duration;

    // PDF to AI transfer
    if (inputFlowRef.current) {
      inputFlowRef.current.visible =
        reduceMotion || (time >= 2 && time < 4);
    }

    // AI to Quiz transfer
    if (outputFlowRef.current) {
      outputFlowRef.current.visible =
        reduceMotion || (time >= 4 && time < 6);
    }

    // Conversion progress
    if (progressRef.current) {
      const progress = reduceMotion
        ? 1
        : time / duration;

      progressRef.current.scale.x =
        Math.max(progress, 0.001);

      progressRef.current.position.x =
        -2.5 + progress * 2.5;
    }
  });

  return (
    <group>

      {/* PDF Document */}
      <Document3D position={[-3.2, 0.5, 0]} />

      {/* Neural AI Processor */}
      <AICore position={[0, 0.5, 0]} />

      {/* Quiz Output */}
      <QuizCard3D position={[3.2, 0.5, 0]} />

      {/* PDF to AI Data Stream */}
      <group ref={inputFlowRef} visible={false}>
        <EnergyFlow
          start={[-2.3, 0.5, 0]}
          end={[-0.9, 0.5, 0]}
        />
      </group>

      {/* AI to Quiz Data Stream */}
      <group ref={outputFlowRef} visible={false}>
        <EnergyFlow
          start={[0.9, 0.5, 0]}
          end={[2.2, 0.5, 0]}
        />
      </group>

      {/* Stage Labels */}
      <Text
        position={[-3.2, -1.15, 0]}
        fontSize={0.14}
        color="#A1A1AA"
        anchorX="center"
      >
        01 / EXTRACT
      </Text>

      <Text
        position={[0, -1.15, 0]}
        fontSize={0.14}
        color="#A1A1AA"
        anchorX="center"
      >
        02 / PROCESS
      </Text>

      <Text
        position={[3.2, -1.15, 0]}
        fontSize={0.14}
        color="#A1A1AA"
        anchorX="center"
      >
        03 / GENERATE
      </Text>

      {/* Progress Bar Background */}
      <mesh position={[0, -1.55, 0.1]}>
        <planeGeometry args={[5, 0.035]} />
        <meshBasicMaterial color="#3F3F46" />
      </mesh>

      {/* Animated Progress Bar */}
      <mesh
        ref={progressRef}
        position={[-2.5, -1.55, 0.12]}
        scale={[0.001, 1, 1]}
      >
        <planeGeometry args={[5, 0.035]} />
        <meshBasicMaterial color="#BEF264" />
      </mesh>

      <Text
        position={[0, -1.85, 0.1]}
        fontSize={0.12}
        color="#BEF264"
        anchorX="center"
      >
        INTELLIGENT CONVERSION
      </Text>

    </group>
  );
}
