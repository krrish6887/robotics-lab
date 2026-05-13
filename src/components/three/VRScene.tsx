"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";
import LabEnvironment from "./LabEnvironment";

export default function VRScene() {
  return (
    <Canvas camera={{ position: [0, 1.6, 3], fov: 75 }} shadows dpr={[1, 1.5]}
      gl={{ antialias: true }} style={{ background: "#0a0a1a" }}>
      <Suspense fallback={null}>
        <LabEnvironment />
        <Environment preset="night" />
        <OrbitControls enablePan enableZoom enableRotate target={[0, 1, 0]}
          maxPolarAngle={Math.PI / 1.5} minDistance={1} maxDistance={20} />
      </Suspense>
    </Canvas>
  );
}
