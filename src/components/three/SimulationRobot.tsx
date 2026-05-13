"use client";

import { useRef, useMemo, forwardRef, useImperativeHandle } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Line } from "@react-three/drei";

export interface SimRobotHandle {
  setBaseRotation: (v: number) => void;
  setShoulderAngle: (v: number) => void;
  setElbowAngle: (v: number) => void;
  setWristAngle: (v: number) => void;
  setGripper: (open: boolean) => void;
  startPickPlace: () => void;
  stop: () => void;
  reset: () => void;
}

const SimulationRobot = forwardRef<SimRobotHandle, { onUpdate?: (data: {
  baseAngle: number;
  shoulderAngle: number;
  elbowAngle: number;
  wristAngle: number;
  gripperOpen: boolean;
  position: { x: number; y: number; z: number };
  status: string;
  speed: number;
  progress: number;
}) => void }>(function SimulationRobot({ onUpdate }, ref) {
  const baseRef = useRef<THREE.Group>(null);
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const wristRef = useRef<THREE.Group>(null);
  const gripLRef = useRef<THREE.Mesh>(null);
  const gripRRef = useRef<THREE.Mesh>(null);
  const objectRef = useRef<THREE.Mesh>(null);


  const stateRef = useRef({
    baseTarget: 0,
    shoulderTarget: -0.3,
    elbowTarget: 0.5,
    wristTarget: 0,
    gripperOpen: true,
    animating: false,
    animPhase: 0,
    animTime: 0,
    stopped: false,
    status: "Idle",
    speed: 50,
    progress: 0,
  });

  const blueMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#00d4ff", emissive: "#00d4ff", emissiveIntensity: 0.3,
      metalness: 0.8, roughness: 0.2,
    }), []);
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#161638", metalness: 0.92, roughness: 0.12,
    }), []);
  const purpleMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#a855f7", emissive: "#a855f7", emissiveIntensity: 0.2,
      metalness: 0.7, roughness: 0.3,
    }), []);
  const accentMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#06ffd0", emissive: "#06ffd0", emissiveIntensity: 0.3,
      metalness: 0.5, roughness: 0.4,
    }), []);

  useImperativeHandle(ref, () => ({
    setBaseRotation(v: number) {
      stateRef.current.baseTarget = (v / 180) * Math.PI;
    },
    setShoulderAngle(v: number) {
      stateRef.current.shoulderTarget = (v / 180) * Math.PI;
    },
    setElbowAngle(v: number) {
      stateRef.current.elbowTarget = (v / 180) * Math.PI;
    },
    setWristAngle(v: number) {
      stateRef.current.wristTarget = (v / 180) * Math.PI;
    },
    setGripper(open: boolean) {
      stateRef.current.gripperOpen = open;
    },
    startPickPlace() {
      stateRef.current.animating = true;
      stateRef.current.animPhase = 0;
      stateRef.current.animTime = 0;
      stateRef.current.stopped = false;
      stateRef.current.status = "Running Pick & Place";
      stateRef.current.progress = 0;
    },
    stop() {
      stateRef.current.stopped = true;
      stateRef.current.animating = false;
      stateRef.current.status = "Stopped";
    },
    reset() {
      stateRef.current.baseTarget = 0;
      stateRef.current.shoulderTarget = -0.3;
      stateRef.current.elbowTarget = 0.5;
      stateRef.current.wristTarget = 0;
      stateRef.current.gripperOpen = true;
      stateRef.current.animating = false;
      stateRef.current.animPhase = 0;
      stateRef.current.stopped = false;
      stateRef.current.status = "Idle";
      stateRef.current.progress = 0;
      if (objectRef.current) {
        objectRef.current.position.set(1.5, 0.15, 0);
      }
    },
  }));

  useFrame((state, delta) => {
    const s = stateRef.current;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const lerpSpeed = 3 * delta;

    // Pick & Place animation
    if (s.animating && !s.stopped) {
      s.animTime += delta;
      const phases = [
        // Phase 0: Move to pick position
        { base: 0, shoulder: -0.5, elbow: 0.8, wrist: -0.3, grip: true, dur: 1.5 },
        // Phase 1: Close gripper
        { base: 0, shoulder: -0.5, elbow: 0.8, wrist: -0.3, grip: false, dur: 0.5 },
        // Phase 2: Lift
        { base: 0, shoulder: -0.2, elbow: 0.3, wrist: 0, grip: false, dur: 1 },
        // Phase 3: Rotate to place
        { base: Math.PI / 2, shoulder: -0.2, elbow: 0.3, wrist: 0, grip: false, dur: 1.5 },
        // Phase 4: Lower to place
        { base: Math.PI / 2, shoulder: -0.5, elbow: 0.8, wrist: -0.3, grip: false, dur: 1 },
        // Phase 5: Open gripper
        { base: Math.PI / 2, shoulder: -0.5, elbow: 0.8, wrist: -0.3, grip: true, dur: 0.5 },
        // Phase 6: Return home
        { base: 0, shoulder: -0.3, elbow: 0.5, wrist: 0, grip: true, dur: 1.5 },
      ];

      if (s.animPhase < phases.length) {
        const phase = phases[s.animPhase];
        s.baseTarget = phase.base;
        s.shoulderTarget = phase.shoulder;
        s.elbowTarget = phase.elbow;
        s.wristTarget = phase.wrist;
        s.gripperOpen = phase.grip;

        if (s.animTime > phase.dur) {
          s.animTime = 0;
          s.animPhase++;
          s.progress = Math.round((s.animPhase / phases.length) * 100);
        }
      } else {
        s.animating = false;
        s.status = "Complete";
        s.progress = 100;
      }
    }

    // Smooth joint interpolation
    if (baseRef.current)
      baseRef.current.rotation.y = lerp(baseRef.current.rotation.y, s.baseTarget, lerpSpeed);
    if (shoulderRef.current)
      shoulderRef.current.rotation.z = lerp(shoulderRef.current.rotation.z, s.shoulderTarget, lerpSpeed);
    if (elbowRef.current)
      elbowRef.current.rotation.z = lerp(elbowRef.current.rotation.z, s.elbowTarget, lerpSpeed);
    if (wristRef.current)
      wristRef.current.rotation.z = lerp(wristRef.current.rotation.z, s.wristTarget, lerpSpeed);

    const gripTarget = s.gripperOpen ? 0.08 : 0.02;
    if (gripLRef.current)
      gripLRef.current.position.x = lerp(gripLRef.current.position.x, -gripTarget, lerpSpeed);
    if (gripRRef.current)
      gripRRef.current.position.x = lerp(gripRRef.current.position.x, gripTarget, lerpSpeed);

    // Compute end-effector position (approximate FK)
    const bAngle = baseRef.current?.rotation.y ?? 0;
    const sAngle = shoulderRef.current?.rotation.z ?? 0;
    const eAngle = elbowRef.current?.rotation.z ?? 0;
    const l1 = 1.2, l2 = 0.9;
    const ey = 0.6 + l1 * Math.cos(sAngle) + l2 * Math.cos(sAngle + eAngle);
    const eh = l1 * Math.sin(sAngle) + l2 * Math.sin(sAngle + eAngle);
    const ex = eh * Math.sin(bAngle);
    const ez = eh * Math.cos(bAngle);

    if (onUpdate) {
      onUpdate({
        baseAngle: (bAngle / Math.PI) * 180,
        shoulderAngle: (sAngle / Math.PI) * 180,
        elbowAngle: (eAngle / Math.PI) * 180,
        wristAngle: ((wristRef.current?.rotation.z ?? 0) / Math.PI) * 180,
        gripperOpen: s.gripperOpen,
        position: { x: Number(ex.toFixed(2)), y: Number(ey.toFixed(2)), z: Number(ez.toFixed(2)) },
        status: s.status,
        speed: s.speed,
        progress: s.progress,
      });
    }
  });




  return (
    <group>
      {/* Grid floor */}
      <gridHelper args={[20, 20, "#00d4ff", "#161638"]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a1a" metalness={0.5} roughness={0.8} />
      </mesh>

      {/* Robot base platform */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.2, 1.3, 0.1, 32]} />
        <meshStandardMaterial color="#161638" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.25, 0.015, 8, 64]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
      </mesh>

      {/* Robot */}
      <group ref={baseRef}>
        {/* Base cylinder */}
        <mesh material={darkMat} position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.5, 0.7, 0.4, 32]} />
        </mesh>

        {/* Shoulder */}
        <group ref={shoulderRef} position={[0, 0.5, 0]}>
          <mesh material={purpleMat}><sphereGeometry args={[0.22, 16, 16]} /></mesh>
          <mesh material={darkMat} position={[0, 0.65, 0]}>
            <boxGeometry args={[0.18, 1.2, 0.18]} />
          </mesh>
          <mesh material={blueMat} position={[0.1, 0.65, 0]}>
            <boxGeometry args={[0.015, 1, 0.1]} />
          </mesh>

          {/* Elbow */}
          <group ref={elbowRef} position={[0, 1.25, 0]}>
            <mesh material={purpleMat}><sphereGeometry args={[0.18, 16, 16]} /></mesh>
            <mesh material={darkMat} position={[0, 0.5, 0]}>
              <boxGeometry args={[0.14, 0.9, 0.14]} />
            </mesh>

            {/* Wrist */}
            <group ref={wristRef} position={[0, 0.95, 0]}>
              <mesh material={purpleMat}><sphereGeometry args={[0.13, 16, 16]} /></mesh>
              <mesh material={darkMat} position={[0, 0.18, 0]}>
                <boxGeometry args={[0.22, 0.22, 0.1]} />
              </mesh>
              {/* Grippers */}
              <mesh ref={gripLRef} material={accentMat} position={[-0.08, 0.33, 0]}>
                <boxGeometry args={[0.035, 0.18, 0.06]} />
              </mesh>
              <mesh ref={gripRRef} material={accentMat} position={[0.08, 0.33, 0]}>
                <boxGeometry args={[0.035, 0.18, 0.06]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Pick object */}
      <mesh ref={objectRef} position={[1.5, 0.15, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshStandardMaterial
          color="#06ffd0"
          emissive="#06ffd0"
          emissiveIntensity={0.2}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Place target */}
      <mesh position={[0, 0.01, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.2, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>

      {/* Path trajectory */}
      <Line
        points={Array.from({ length: 64 }, (_, i) => {
          const t = (i / 64) * Math.PI * 2;
          return [Math.sin(t) * 1.5, 1.5 + Math.sin(t * 2) * 0.5, Math.cos(t) * 1.5] as [number, number, number];
        })}
        color="#00d4ff"
        lineWidth={1}
        transparent
        opacity={0.15}
      />

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={0.7} color="#e0e8ff" castShadow />
      <pointLight position={[0, 4, 0]} intensity={0.5} color="#00d4ff" distance={12} />
      <pointLight position={[3, 2, -2]} intensity={0.3} color="#a855f7" distance={8} />
      <spotLight position={[0, 6, 0]} intensity={0.6} angle={0.5} penumbra={0.6} color="#00d4ff" />
    </group>
  );
});

export default SimulationRobot;
