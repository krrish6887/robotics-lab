"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";
import LabEnvironment from "./LabEnvironment";

export default function LabScene() {
  return (
    <Canvas
      camera={{ position: [8, 6, 8], fov: 50 }}
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
      style={{ background: "#0a0a1a" }}
    >
      <Suspense fallback={null}>
        <LabEnvironment />
        <Environment preset="night" />
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          maxPolarAngle={Math.PI / 2.1}
          minDistance={3}
          maxDistance={25}
          target={[0, 1, 0]}
        />
      </Suspense>
    </Canvas>
  );
}
