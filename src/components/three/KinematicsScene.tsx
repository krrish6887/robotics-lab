"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Line } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

function CoordinateAxes({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position}>
      <Line points={[[0,0,0],[scale,0,0]]} color="red" lineWidth={2} />
      <Line points={[[0,0,0],[0,scale,0]]} color="green" lineWidth={2} />
      <Line points={[[0,0,0],[0,0,scale]]} color="blue" lineWidth={2} />
    </group>
  );
}

function KinematicsArm({ mode, j1, j2, j3, targetX, targetY }: {
  mode: "forward" | "inverse"; j1: number; j2: number; j3: number; targetX: number; targetY: number;
}) {
  const l1 = 1.2, l2 = 0.9;
  const group1 = useRef<THREE.Group>(null);
  const group2 = useRef<THREE.Group>(null);
  const group3 = useRef<THREE.Group>(null);
  const trailRef = useRef<THREE.Vector3[]>([]);

  const angles = useMemo(() => {
    if (mode === "forward") return { a1: (j1 * Math.PI) / 180, a2: (j2 * Math.PI) / 180, a3: (j3 * Math.PI) / 180 };
    const dist = Math.sqrt(targetX * targetX + (targetY - 0.5) * (targetY - 0.5));
    const a2 = Math.acos(Math.min(1, Math.max(-1, (dist * dist - l1 * l1 - l2 * l2) / (2 * l1 * l2))));
    const a1 = Math.atan2(targetY - 0.5, targetX) - Math.atan2(l2 * Math.sin(a2), l1 + l2 * Math.cos(a2));
    return { a1: 0, a2: a1, a3: a2 };
  }, [mode, j1, j2, j3, targetX, targetY, l1, l2]);

  useFrame(() => {
    if (group1.current) group1.current.rotation.y = angles.a1;
    if (group2.current) group2.current.rotation.z = angles.a2;
    if (group3.current) group3.current.rotation.z = angles.a3;

    // Track end effector
    if (group3.current) {
      const pos = new THREE.Vector3();
      group3.current.getWorldPosition(pos);
      trailRef.current.push(pos.clone());
      if (trailRef.current.length > 200) trailRef.current.shift();
    }
  });

  const pathPoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let t = 0; t < Math.PI * 2; t += 0.05) {
      const a2t = Math.sin(t) * 0.8;
      const a3t = Math.cos(t * 0.7) * 0.6;
      const x = l1 * Math.sin(a2t) + l2 * Math.sin(a2t + a3t);
      const y = 0.5 + l1 * Math.cos(a2t) + l2 * Math.cos(a2t + a3t);
      pts.push([x, y, 0]);
    }
    return pts;
  }, [l1, l2]);

  const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#161638", metalness: 0.9, roughness: 0.12 }), []);
  const blueMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#00d4ff", emissive: "#00d4ff", emissiveIntensity: 0.3, metalness: 0.8, roughness: 0.2 }), []);
  const purpleMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#a855f7", emissive: "#a855f7", emissiveIntensity: 0.2, metalness: 0.7, roughness: 0.3 }), []);

  return (
    <group>
      <gridHelper args={[10, 10, "#00d4ff", "#161638"]} />
      <CoordinateAxes position={[0, 0, 0]} scale={0.5} />

      {/* Base */}
      <mesh material={darkMat} position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.4, 0.5, 0.3, 32]} />
      </mesh>

      <group ref={group1}>
        <group ref={group2} position={[0, 0.35, 0]}>
          <mesh material={purpleMat}><sphereGeometry args={[0.15, 16, 16]} /></mesh>
          <CoordinateAxes position={[0, 0, 0]} scale={0.3} />
          <mesh material={darkMat} position={[0, l1 / 2, 0]}>
            <boxGeometry args={[0.12, l1, 0.12]} />
          </mesh>
          <mesh material={blueMat} position={[0.07, l1 / 2, 0]}>
            <boxGeometry args={[0.01, l1 * 0.8, 0.08]} />
          </mesh>

          <group ref={group3} position={[0, l1, 0]}>
            <mesh material={purpleMat}><sphereGeometry args={[0.12, 16, 16]} /></mesh>
            <CoordinateAxes position={[0, 0, 0]} scale={0.3} />
            <mesh material={darkMat} position={[0, l2 / 2, 0]}>
              <boxGeometry args={[0.1, l2, 0.1]} />
            </mesh>
            {/* End effector indicator */}
            <mesh position={[0, l2, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshBasicMaterial color="#06ffd0" />
            </mesh>
          </group>
        </group>
      </group>

      {/* Motion path (workspace envelope) */}
      <Line points={pathPoints} color="#06ffd0" lineWidth={1} transparent opacity={0.3} />

      {/* IK target marker */}
      {mode === "inverse" && (
        <group position={[targetX, targetY, 0]}>
          <mesh><sphereGeometry args={[0.1, 16, 16]} /><meshBasicMaterial color="#ff2eae" transparent opacity={0.7} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.01, 8, 32]} />
            <meshBasicMaterial color="#ff2eae" transparent opacity={0.4} />
          </mesh>
        </group>
      )}

      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={0.7} color="#e0e8ff" />
      <pointLight position={[0, 3, 2]} intensity={0.4} color="#00d4ff" />
      <pointLight position={[-2, 2, -1]} intensity={0.3} color="#a855f7" />
    </group>
  );
}

export default function KinematicsScene(props: {
  mode: "forward" | "inverse"; j1: number; j2: number; j3: number; targetX: number; targetY: number;
}) {
  return (
    <Canvas camera={{ position: [3, 3, 3], fov: 45 }} dpr={[1, 1.5]} style={{ background: "#0a0a1a" }}>
      <Suspense fallback={null}>
        <KinematicsArm {...props} />
        <Environment preset="night" />
        <OrbitControls enablePan enableZoom maxPolarAngle={Math.PI / 2} target={[0, 1, 0]} />
      </Suspense>
    </Canvas>
  );
}
