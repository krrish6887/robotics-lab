"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Animated robotic arm for the hero section
export default function RoboticArm() {
  const groupRef = useRef<THREE.Group>(null);
  const joint1Ref = useRef<THREE.Group>(null);
  const joint2Ref = useRef<THREE.Group>(null);
  const joint3Ref = useRef<THREE.Group>(null);
  const gripperLeftRef = useRef<THREE.Mesh>(null);
  const gripperRightRef = useRef<THREE.Mesh>(null);

  // Glowing material
  const neonBlueMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#00d4ff",
        emissive: "#00d4ff",
        emissiveIntensity: 0.3,
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );

  const darkMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a3e",
        metalness: 0.9,
        roughness: 0.15,
        envMapIntensity: 1,
      }),
    []
  );

  const purpleAccentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#a855f7",
        emissive: "#a855f7",
        emissiveIntensity: 0.2,
        metalness: 0.7,
        roughness: 0.3,
      }),
    []
  );

  const jointMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0f0f2a",
        metalness: 0.95,
        roughness: 0.1,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.3;
    }
    if (joint1Ref.current) {
      joint1Ref.current.rotation.z = Math.sin(t * 0.5) * 0.3 - 0.2;
    }
    if (joint2Ref.current) {
      joint2Ref.current.rotation.z = Math.sin(t * 0.7 + 1) * 0.4;
    }
    if (joint3Ref.current) {
      joint3Ref.current.rotation.z = Math.sin(t * 0.6 + 2) * 0.3;
    }
    // Gripper open/close
    const grip = Math.sin(t * 1.5) * 0.05 + 0.08;
    if (gripperLeftRef.current) gripperLeftRef.current.position.x = -grip;
    if (gripperRightRef.current) gripperRightRef.current.position.x = grip;
  });

  return (
    <group ref={groupRef} position={[0, -1.5, 0]} scale={0.9}>
      {/* Base */}
      <mesh material={darkMetalMat} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.8, 1, 0.4, 32]} />
      </mesh>
      <mesh material={neonBlueMat} position={[0, 0.22, 0]}>
        <torusGeometry args={[0.75, 0.02, 8, 32]} />
      </mesh>

      {/* Turntable */}
      <mesh material={jointMat} position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.5, 0.6, 0.3, 32]} />
      </mesh>

      {/* Joint 1 - Shoulder */}
      <group ref={joint1Ref} position={[0, 0.6, 0]}>
        {/* Joint sphere */}
        <mesh material={purpleAccentMat} position={[0, 0, 0]}>
          <sphereGeometry args={[0.25, 16, 16]} />
        </mesh>
        {/* Upper arm */}
        <mesh material={darkMetalMat} position={[0, 0.8, 0]}>
          <boxGeometry args={[0.2, 1.4, 0.2]} />
        </mesh>
        {/* Accent strip */}
        <mesh material={neonBlueMat} position={[0.11, 0.8, 0]}>
          <boxGeometry args={[0.02, 1.2, 0.12]} />
        </mesh>

        {/* Joint 2 - Elbow */}
        <group ref={joint2Ref} position={[0, 1.5, 0]}>
          <mesh material={purpleAccentMat}>
            <sphereGeometry args={[0.2, 16, 16]} />
          </mesh>
          {/* Forearm */}
          <mesh material={darkMetalMat} position={[0, 0.6, 0]}>
            <boxGeometry args={[0.16, 1, 0.16]} />
          </mesh>
          <mesh material={neonBlueMat} position={[-0.09, 0.6, 0]}>
            <boxGeometry args={[0.02, 0.8, 0.1]} />
          </mesh>

          {/* Joint 3 - Wrist */}
          <group ref={joint3Ref} position={[0, 1.1, 0]}>
            <mesh material={purpleAccentMat}>
              <sphereGeometry args={[0.15, 16, 16]} />
            </mesh>

            {/* Gripper housing */}
            <mesh material={jointMat} position={[0, 0.25, 0]}>
              <boxGeometry args={[0.25, 0.3, 0.12]} />
            </mesh>

            {/* Gripper fingers */}
            <mesh
              ref={gripperLeftRef}
              material={neonBlueMat}
              position={[-0.08, 0.45, 0]}
            >
              <boxGeometry args={[0.04, 0.2, 0.08]} />
            </mesh>
            <mesh
              ref={gripperRightRef}
              material={neonBlueMat}
              position={[0.08, 0.45, 0]}
            >
              <boxGeometry args={[0.04, 0.2, 0.08]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Neon ring on base */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.1, 1.15, 64]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
