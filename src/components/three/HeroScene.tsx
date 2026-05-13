"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { Suspense } from "react";
import RoboticArm from "./RoboticArm";

export default function HeroScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [4, 3, 5], fov: 45 }}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.15} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={0.8}
            castShadow
            shadow-mapSize={[1024, 1024]}
            color="#e0e8ff"
          />
          <pointLight
            position={[-3, 4, -2]}
            intensity={0.5}
            color="#00d4ff"
          />
          <pointLight
            position={[3, 2, -3]}
            intensity={0.3}
            color="#a855f7"
          />
          <spotLight
            position={[0, 6, 0]}
            intensity={0.4}
            angle={0.5}
            penumbra={0.8}
            color="#00d4ff"
          />

          {/* Robot */}
          <RoboticArm />

          {/* Floor */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2.5}
            far={4}
            color="#00d4ff"
          />

          {/* Environment */}
          <Environment preset="night" />

          {/* Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
