"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, forwardRef } from "react";
import SimulationRobot, { SimRobotHandle } from "./SimulationRobot";

interface Props {
  onUpdate?: (data: {
    baseAngle: number; shoulderAngle: number; elbowAngle: number; wristAngle: number;
    gripperOpen: boolean; position: { x: number; y: number; z: number };
    status: string; speed: number; progress: number;
  }) => void;
}

const SimulationCanvas = forwardRef<SimRobotHandle, Props>(function SimulationCanvas({ onUpdate }, ref) {
  return (
    <Canvas camera={{ position: [5, 4, 5], fov: 45 }} shadows dpr={[1, 1.5]}
      gl={{ antialias: true }} style={{ background: "#0a0a1a" }}>
      <Suspense fallback={null}>
        <SimulationRobot ref={ref} onUpdate={onUpdate} />
        <Environment preset="night" />
        <OrbitControls enablePan enableZoom maxPolarAngle={Math.PI / 2.1}
          minDistance={3} maxDistance={15} target={[0, 1, 0]} />
      </Suspense>
    </Canvas>
  );
});

export default SimulationCanvas;
