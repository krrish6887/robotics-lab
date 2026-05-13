"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Neon grid floor
function NeonGrid() {
  return (
    <group position={[0, -0.01, 0]}>
      <gridHelper
        args={[40, 40, "#00d4ff", "#1a1a3e"]}
        position={[0, 0, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial
          color="#0a0a1a"
          metalness={0.5}
          roughness={0.8}
        />
      </mesh>
    </group>
  );
}

// Conveyor belt
function ConveyorBelt({ position }: { position: [number, number, number] }) {
  const beltRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (beltRef.current) {
      const mat = beltRef.current.material as THREE.MeshStandardMaterial;
      if (mat.map) {
        mat.map.offset.x += 0.003;
      }
    }
  });

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = "#0f0f20";
      ctx.fillRect(i * 16, 0, 8, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.set(4, 1);
    return tex;
  }, []);

  return (
    <group position={position}>
      {/* Belt frame */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[6, 0.1, 1.2]} />
        <meshStandardMaterial color="#1a1a3e" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Belt surface */}
      <mesh ref={beltRef} position={[0, 0.46, 0]}>
        <boxGeometry args={[5.8, 0.02, 1]} />
        <meshStandardMaterial map={texture} metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Legs */}
      {[-2.5, 2.5].map((x) =>
        [-0.5, 0.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.2, z]}>
            <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
            <meshStandardMaterial color="#0f0f2a" metalness={0.9} roughness={0.1} />
          </mesh>
        ))
      )}
      {/* Neon strip */}
      <mesh position={[0, 0.35, 0.61]}>
        <boxGeometry args={[6, 0.02, 0.01]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
    </group>
  );
}

// Control panel
function ControlPanel({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Panel body */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.2, 1.4, 0.3]} />
        <meshStandardMaterial color="#0f0f2a" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 1, 0.16]}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshBasicMaterial color="#00131a" />
      </mesh>
      {/* Screen glow border */}
      <mesh position={[0, 1, 0.155]}>
        <planeGeometry args={[0.95, 0.65]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} />
      </mesh>
      {/* Buttons row */}
      {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0.16]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <meshBasicMaterial
            color={
              i === 0
                ? "#06ffd0"
                : i === 1
                ? "#00d4ff"
                : i === 2
                ? "#a855f7"
                : "#ff2eae"
            }
          />
        </mesh>
      ))}
      {/* Stand */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#1a1a3e" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

// Interactive lab robotic arm (same structure as hero but positioned differently)
function LabRobot({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const j1 = useRef<THREE.Group>(null);
  const j2 = useRef<THREE.Group>(null);
  const j3 = useRef<THREE.Group>(null);
  const gripL = useRef<THREE.Mesh>(null);
  const gripR = useRef<THREE.Mesh>(null);

  const blueMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#00d4ff",
        emissive: "#00d4ff",
        emissiveIntensity: 0.25,
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );
  const darkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a3e",
        metalness: 0.9,
        roughness: 0.15,
      }),
    []
  );
  const purpleMat = useMemo(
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

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (j1.current) j1.current.rotation.z = Math.sin(t * 0.4) * 0.4 - 0.3;
    if (j2.current) j2.current.rotation.z = Math.sin(t * 0.6 + 1) * 0.5 + 0.2;
    if (j3.current) j3.current.rotation.z = Math.sin(t * 0.5 + 2) * 0.3;
    if (groupRef.current)
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.4;
    const grip = Math.sin(t * 2) * 0.04 + 0.06;
    if (gripL.current) gripL.current.position.x = -grip;
    if (gripR.current) gripR.current.position.x = grip;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Base */}
      <mesh material={darkMat}>
        <cylinderGeometry args={[0.6, 0.8, 0.3, 32]} />
      </mesh>
      <mesh material={blueMat} position={[0, 0.17, 0]}>
        <torusGeometry args={[0.55, 0.015, 8, 32]} />
      </mesh>
      {/* Joint 1 */}
      <group ref={j1} position={[0, 0.3, 0]}>
        <mesh material={purpleMat}>
          <sphereGeometry args={[0.2, 16, 16]} />
        </mesh>
        <mesh material={darkMat} position={[0, 0.65, 0]}>
          <boxGeometry args={[0.16, 1.1, 0.16]} />
        </mesh>
        <mesh material={blueMat} position={[0.09, 0.65, 0]}>
          <boxGeometry args={[0.015, 0.9, 0.1]} />
        </mesh>
        {/* Joint 2 */}
        <group ref={j2} position={[0, 1.2, 0]}>
          <mesh material={purpleMat}>
            <sphereGeometry args={[0.16, 16, 16]} />
          </mesh>
          <mesh material={darkMat} position={[0, 0.5, 0]}>
            <boxGeometry args={[0.13, 0.8, 0.13]} />
          </mesh>
          {/* Joint 3 */}
          <group ref={j3} position={[0, 0.9, 0]}>
            <mesh material={purpleMat}>
              <sphereGeometry args={[0.12, 16, 16]} />
            </mesh>
            <mesh material={darkMat} position={[0, 0.2, 0]}>
              <boxGeometry args={[0.2, 0.24, 0.1]} />
            </mesh>
            <mesh ref={gripL} material={blueMat} position={[-0.06, 0.35, 0]}>
              <boxGeometry args={[0.03, 0.16, 0.06]} />
            </mesh>
            <mesh ref={gripR} material={blueMat} position={[0.06, 0.35, 0]}>
              <boxGeometry args={[0.03, 0.16, 0.06]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

// Moving mechanical parts
function MovingParts() {
  const gearRef = useRef<THREE.Mesh>(null);
  const pistonRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (gearRef.current) gearRef.current.rotation.z = t * 0.5;
    if (pistonRef.current)
      pistonRef.current.position.y = Math.sin(t * 2) * 0.15 + 0.8;
  });

  return (
    <group position={[5, 0, -3]}>
      {/* Gear */}
      <mesh ref={gearRef} position={[0, 1.5, 0]}>
        <torusGeometry args={[0.4, 0.08, 8, 6]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      {/* Piston */}
      <group ref={pistonRef}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.6, 16]} />
          <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
      {/* Housing */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.5, 0.6, 0.5]} />
        <meshStandardMaterial color="#0f0f2a" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

// Safety fence
function SafetyFence() {
  const posts: [number, number, number][] = [
    [-6, 0, -6], [-3, 0, -6], [0, 0, -6], [3, 0, -6], [6, 0, -6],
    [6, 0, -3], [6, 0, 0], [6, 0, 3], [6, 0, 6],
    [-6, 0, -3], [-6, 0, 0], [-6, 0, 3], [-6, 0, 6],
  ];

  return (
    <group>
      {posts.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[0, 1, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#a855f7" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Boxes/objects on conveyor
function ConveyorObjects() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      child.position.x =
        ((state.clock.elapsedTime * 0.3 + i * 2) % 6) - 3;
    });
  });

  return (
    <group ref={group} position={[0, 0.57, -3]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 2 - 2, 0, 0]}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial
            color={i === 0 ? "#00d4ff" : i === 1 ? "#a855f7" : "#06ffd0"}
            emissive={i === 0 ? "#00d4ff" : i === 1 ? "#a855f7" : "#06ffd0"}
            emissiveIntensity={0.15}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function LabEnvironment() {
  return (
    <group>
      {/* Floor */}
      <NeonGrid />

      {/* Main Robot */}
      <LabRobot position={[0, 0, 0]} />

      {/* Second Robot */}
      <LabRobot position={[-4, 0, 2]} />

      {/* Conveyor Belt */}
      <ConveyorBelt position={[0, 0, -3]} />
      <ConveyorObjects />

      {/* Control Panels */}
      <ControlPanel position={[3, 0, 2]} />
      <ControlPanel position={[-2, 0, 4]} />

      {/* Moving Mechanical Parts */}
      <MovingParts />

      {/* Safety Fence */}
      <SafetyFence />

      {/* Ambient environment objects */}
      {/* Tool rack */}
      <mesh position={[-6, 1, 0]}>
        <boxGeometry args={[0.2, 2, 1.5]} />
        <meshStandardMaterial color="#0f0f2a" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Storage shelves */}
      <group position={[6.5, 0, 0]}>
        {[0.5, 1.2, 1.9].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[0.8, 0.05, 1.5]} />
            <meshStandardMaterial color="#1a1a3e" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[8, 12, 5]}
        intensity={0.6}
        castShadow
        color="#e0e8ff"
      />
      <pointLight position={[0, 4, 0]} intensity={0.5} color="#00d4ff" distance={15} />
      <pointLight position={[-4, 3, 2]} intensity={0.3} color="#a855f7" distance={10} />
      <pointLight position={[5, 3, -3]} intensity={0.3} color="#06ffd0" distance={10} />
      <spotLight
        position={[0, 6, 0]}
        intensity={0.8}
        angle={0.6}
        penumbra={0.5}
        color="#00d4ff"
        castShadow
      />

      {/* Fog-like ambient */}
      <fog attach="fog" args={["#0a0a1a", 10, 30]} />
    </group>
  );
}
