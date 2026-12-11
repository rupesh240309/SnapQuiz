
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import ParticleWave from "./ParticleWave";
import Transformation from "./Transformation";
import CameraRig from "./CameraRig";

export default function Scene() {
  return (
    <div className="relative w-full h-[350px] md:h-[450px] lg:h-[550px]">

      <Canvas
        camera={{
          position: [0, 2, 12],
          fov: 50,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
        />

        <pointLight
          position={[-3, 2, 3]}
          intensity={5}
          color="#BEF264"
        />

        <Suspense fallback={null}>
          <ParticleWave />
          <Transformation />
        </Suspense>

        <CameraRig />

      </Canvas>

    </div>
  );
}
