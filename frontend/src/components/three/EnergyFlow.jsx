
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

export default function EnergyFlow({
  start = [-2, 0.5, 0],
  end = [2, 0.5, 0],
}) {
  const particlesRef = useRef();
  const reduceMotion = useReducedMotion();

  const particleCount = 90;
  const streamCount = 3;

  // Create three curved paths
  const curves = useMemo(() => {
    return Array.from(
      { length: streamCount },
      (_, index) => {
        const offset = (index - 1) * 0.65;

        const startPoint = new THREE.Vector3(...start);
        const endPoint = new THREE.Vector3(...end);

        const controlPoint1 = startPoint
          .clone()
          .lerp(endPoint, 0.33);

        const controlPoint2 = startPoint
          .clone()
          .lerp(endPoint, 0.66);

        controlPoint1.y += offset;
        controlPoint2.y += offset;

        controlPoint1.z += 0.15;
        controlPoint2.z += 0.15;

        return new THREE.CubicBezierCurve3(
          startPoint,
          controlPoint1,
          controlPoint2,
          endPoint
        );
      }
    );
  }, [...start, ...end]);

  // Generate points for visible curves
  const curvePoints = useMemo(() => {
    return curves.map((curve) => curve.getPoints(60));
  }, [curves]);

  // Generate initial particle positions
  const positions = useMemo(() => {
    const array = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const curve = curves[i % streamCount];
      const progress = i / particleCount;
      const point = curve.getPoint(progress);

      array[i * 3] = point.x;
      array[i * 3 + 1] = point.y;
      array[i * 3 + 2] = point.z;
    }

    return array;
  }, [curves]);

  const tempPoint = useMemo(
    () => new THREE.Vector3(),
    []
  );

  // Animate data particles
  useFrame(({ clock }) => {
    if (!particlesRef.current || reduceMotion) return;

    const time = clock.elapsedTime;

    const position =
      particlesRef.current.geometry.attributes.position;

    for (let i = 0; i < particleCount; i++) {
      const streamIndex = i % streamCount;
      const curve = curves[streamIndex];

      const speed = 0.35 + streamIndex * 0.08;

      const progress =
        (i / particleCount + time * speed) % 1;

      curve.getPoint(progress, tempPoint);

      position.setXYZ(
        i,
        tempPoint.x,
        tempPoint.y,
        tempPoint.z
      );
    }

    position.needsUpdate = true;
  });

  return (
    <group>

      {/* Three curved data streams */}
      {curvePoints.map((points, index) => (
        <group key={index}>

          {/* Soft outer glow */}
          <Line
            points={points}
            color="#BEF264"
            lineWidth={4}
            transparent
            opacity={0.06}
            depthWrite={false}
          />

          {/* Main energy path */}
          <Line
            points={points}
            color="#BEF264"
            lineWidth={1}
            transparent
            opacity={0.4}
            depthWrite={false}
          />

        </group>
      ))}

      {/* Moving data particles */}
      <points
        ref={particlesRef}
        frustumCulled={false}
      >
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#D9F99D"
          size={0.045}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

    </group>
  );
}
