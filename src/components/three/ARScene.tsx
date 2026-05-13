"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { Suspense } from "react";
import RoboticArm from "./RoboticArm";

export default function ARScene({ scale = 1, rotation = 0 }: { scale?: number; rotation?: number }) {
  return (
    <Canvas camera={{ position: [3, 2, 3], fov: 50 }} shadows dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "linear-gradient(180deg, #0f0f2a 0%, #1a1a3e 50%, #0a0a1a 100%)" }}>
      <Suspense fallback={null}>
        <group scale={scale} rotation={[0, (rotation * Math.PI) / 180, 0]}>
          <RoboticArm />
          {/* Surface indicator */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
            <circleGeometry args={[1.5, 64]} />
            <meshBasicMaterial color="#06ffd0" transparent opacity={0.08} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
            <ringGeometry args={[1.45, 1.5, 64]} />
            <meshBasicMaterial color="#06ffd0" transparent opacity={0.3} />
          </mesh>
        </group>
        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={8} blur={2} color="#06ffd0" />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fff" />
        <pointLight position={[-2, 3, 1]} intensity={0.4} color="#06ffd0" />
        <Environment preset="apartment" />
        <OrbitControls enablePan enableZoom autoRotate autoRotateSpeed={1}
          maxPolarAngle={Math.PI / 2} target={[0, 0, 0]} />
      </Suspense>
    </Canvas>
  );
}
