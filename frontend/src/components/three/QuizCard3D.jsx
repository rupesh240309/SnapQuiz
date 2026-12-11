
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Text } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

export default function QuizCard3D({
  position = [0, 0, 0],
}) {
  const answerRef = useRef();
  const verifiedRef = useRef();

  const reduceMotion = useReducedMotion();

  const options = [
    "A. Hardware",
    "B. System Software",
    "C. Database",
    "D. Compiler",
  ];

  // Answer verification animation
  useFrame(({ clock }) => {
    const time = clock.elapsedTime % 5;

    const verified =
      reduceMotion || (time > 2 && time < 4.5);

    if (answerRef.current) {
      answerRef.current.visible = verified;
    }

    if (verifiedRef.current) {
      verifiedRef.current.visible = verified;
    }
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.15}
      floatIntensity={reduceMotion ? 0 : 0.4}
    >
      <group
        position={position}
        rotation={[0.05, 0.2, -0.04]}
      >

        {/* Back Quiz Card */}
        <RoundedBox
          args={[1.9, 2.5, 0.08]}
          radius={0.08}
          position={[0.18, 0.12, -0.2]}
          rotation={[0, 0, -0.15]}
        >
          <meshStandardMaterial color="#27272A" />
        </RoundedBox>

        {/* Middle Quiz Card */}
        <RoundedBox
          args={[1.9, 2.5, 0.08]}
          radius={0.08}
          position={[0.09, 0.06, -0.1]}
          rotation={[0, 0, -0.07]}
        >
          <meshStandardMaterial color="#3F3F46" />
        </RoundedBox>

        {/* Glowing Border */}
        <RoundedBox
          args={[1.94, 2.54, 0.08]}
          radius={0.09}
        >
          <meshStandardMaterial
            color="#BEF264"
            emissive="#BEF264"
            emissiveIntensity={0.3}
          />
        </RoundedBox>

        {/* Main Quiz Surface */}
        <RoundedBox
          args={[1.88, 2.48, 0.08]}
          radius={0.07}
          position={[0, 0, 0.025]}
        >
          <meshStandardMaterial color="#18181B" />
        </RoundedBox>

        {/* AI Generated Badge */}
        <RoundedBox
          args={[0.95, 0.22, 0.02]}
          radius={0.04}
          position={[-0.3, 1.02, 0.08]}
        >
          <meshStandardMaterial color="#26351A" />
        </RoundedBox>

        <Text
          position={[-0.3, 1.02, 0.1]}
          fontSize={0.09}
          color="#BEF264"
          anchorX="center"
          anchorY="middle"
        >
          AI GENERATED
        </Text>

        {/* Question Heading */}
        <Text
          position={[-0.78, 0.77, 0.09]}
          fontSize={0.15}
          color="#FAFAFA"
          anchorX="left"
        >
          Question 01
        </Text>

        {/* Question Text */}
        <Text
          position={[-0.78, 0.53, 0.09]}
          fontSize={0.1}
          color="#A1A1AA"
          maxWidth={1.55}
          anchorX="left"
        >
          What is an operating system?
        </Text>

        {/* Quiz Options */}
        {options.map((option, index) => {
          const y = 0.2 - index * 0.32;

          return (
            <group key={index} position={[0, y, 0.08]}>

              <RoundedBox
                args={[1.65, 0.25, 0.025]}
                radius={0.04}
              >
                <meshStandardMaterial color="#27272A" />
              </RoundedBox>

              <Text
                position={[-0.72, 0, 0.025]}
                fontSize={0.1}
                color="#A1A1AA"
                anchorX="left"
                anchorY="middle"
              >
                {option}
              </Text>

            </group>
          );
        })}

        {/* Correct Answer Highlight */}
        <group
          ref={answerRef}
          position={[0, -0.12, 0.13]}
          visible={false}
        >

          <RoundedBox
            args={[1.67, 0.27, 0.025]}
            radius={0.04}
          >
            <meshStandardMaterial
              color="#26351A"
              emissive="#BEF264"
              emissiveIntensity={0.12}
            />
          </RoundedBox>

          <Text
            position={[-0.72, 0, 0.025]}
            fontSize={0.1}
            color="#BEF264"
            anchorX="left"
            anchorY="middle"
          >
            B. System Software
          </Text>

          {/* Check Mark */}
          <Text
            position={[0.7, 0, 0.025]}
            fontSize={0.11}
            color="#BEF264"
          >
            OK
          </Text>

        </group>

        {/* Verification Status */}
        <group
          ref={verifiedRef}
          position={[0, -1.06, 0.1]}
          visible={false}
        >
          <Text
            fontSize={0.1}
            color="#BEF264"
            anchorX="center"
          >
            ANSWER VERIFIED
          </Text>
        </group>

      </group>
    </Float>
  );
}
