"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";

const SimulationCanvas = dynamic(
  () => import("@/components/three/SimulationCanvas"),
  { ssr: false }
);

interface RobotData {
  baseAngle: number;
  shoulderAngle: number;
  elbowAngle: number;
  wristAngle: number;
  gripperOpen: boolean;
  position: { x: number; y: number; z: number };
  status: string;
  speed: number;
  progress: number;
}

export default function SimulationPage() {
  const [robotData, setRobotData] = useState<RobotData>({
    baseAngle: 0, shoulderAngle: -17, elbowAngle: 29, wristAngle: 0,
    gripperOpen: true, position: { x: 0, y: 2.1, z: 0 },
    status: "Idle", speed: 50, progress: 0,
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const robotRef = useRef<any>(null);
  const handleUpdate = useCallback((data: RobotData) => setRobotData(data), []);
  const call = useCallback((m: string, ...a: unknown[]) => {
    if (robotRef.current?.[m]) robotRef.current[m](...a);
  }, []);

  return (
    <div className="w-screen h-screen bg-dark-900 overflow-hidden relative">
      <Navbar />
      <div className="absolute inset-0">
        <SimulationCanvas ref={robotRef} onUpdate={handleUpdate} />
      </div>

      {/* LEFT: Telemetry */}
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }} className="absolute top-24 left-4 z-20 w-72">
        <div className="dashboard-panel space-y-3">
          <h3 className="text-sm font-bold tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)", color: "#00d4ff" }}>ROBOT TELEMETRY</h3>
          <div className="flex justify-between"><span className="text-xs text-gray-500">Status</span>
            <span className={`text-xs font-bold ${robotData.status === "Idle" ? "text-gray-400" : robotData.status === "Complete" ? "text-green-400" : robotData.status === "Stopped" ? "text-red-400" : "text-neon-blue"}`} style={{ fontFamily: "var(--font-family-orbitron)" }}>{robotData.status}</span></div>
          <div><div className="flex justify-between mb-1"><span className="text-xs text-gray-500">Progress</span><span className="text-xs text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>{robotData.progress}%</span></div>
            <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden"><div className="h-full rounded-full transition-all" style={{ width: `${robotData.progress}%`, background: "linear-gradient(90deg, #00d4ff, #a855f7)" }} /></div></div>
          <div className="space-y-1 pt-2 border-t border-white/5">
            <h4 className="text-[10px] font-bold tracking-widest text-gray-500" style={{ fontFamily: "var(--font-family-orbitron)" }}>JOINT ANGLES</h4>
            {[{ l: "Base", v: robotData.baseAngle }, { l: "Shoulder", v: robotData.shoulderAngle }, { l: "Elbow", v: robotData.elbowAngle }, { l: "Wrist", v: robotData.wristAngle }].map(j => (
              <div key={j.l} className="flex justify-between"><span className="text-xs text-gray-500">{j.l}</span><span className="stat-value !text-sm">{j.v.toFixed(1)}°</span></div>
            ))}
          </div>
          <div className="pt-2 border-t border-white/5">
            <h4 className="text-[10px] font-bold tracking-widest text-gray-500 mb-1" style={{ fontFamily: "var(--font-family-orbitron)" }}>END EFFECTOR</h4>
            <div className="grid grid-cols-3 gap-2">{(["x","y","z"] as const).map(a => (
              <div key={a} className="text-center"><div className="text-[10px] text-gray-600 uppercase">{a}</div><div className="stat-value !text-xs">{robotData.position[a]}</div></div>
            ))}</div>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/5"><span className="text-xs text-gray-500">Gripper</span>
            <span className={`text-xs font-bold ${robotData.gripperOpen ? "text-green-400" : "text-neon-pink"}`} style={{ fontFamily: "var(--font-family-orbitron)" }}>{robotData.gripperOpen ? "OPEN" : "CLOSED"}</span></div>
        </div>
      </motion.div>

      {/* RIGHT: Controls */}
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }} className="absolute top-24 right-4 z-20 w-64">
        <div className="dashboard-panel space-y-3">
          <h3 className="text-sm font-bold tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)", color: "#a855f7" }}>CONTROL PANEL</h3>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => call("startPickPlace")} className="control-btn success !text-[10px] !p-2">▶ Start</button>
            <button onClick={() => call("stop")} className="control-btn danger !text-[10px] !p-2">⏸ Stop</button>
            <button onClick={() => call("reset")} className="control-btn !text-[10px] !p-2">↺ Reset</button>
          </div>
          <div className="space-y-2 pt-2 border-t border-white/5">
            {[{ l: "Base Rotation", min: -180, max: 180, def: 0, fn: "setBaseRotation" },
              { l: "Shoulder", min: -90, max: 45, def: -17, fn: "setShoulderAngle" },
              { l: "Elbow", min: -30, max: 120, def: 29, fn: "setElbowAngle" }].map(s => (
              <div key={s.l}><label className="text-[10px] text-gray-500 block mb-1">{s.l}</label>
                <input type="range" min={s.min} max={s.max} defaultValue={s.def} onChange={e => call(s.fn, Number(e.target.value))} /></div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
            <button onClick={() => call("setGripper", true)} className="control-btn success !text-[10px] !p-2">Open Grip</button>
            <button onClick={() => call("setGripper", false)} className="control-btn danger !text-[10px] !p-2">Close Grip</button>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="absolute bottom-4 left-4 right-4 z-20">
        <div className="glass px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${robotData.status.includes("Running") ? "bg-neon-blue animate-pulse" : "bg-gray-400"}`} />
              <span className="text-xs text-gray-400">Robot Simulation</span></div>
            <span className="text-xs text-gray-500">Mode: <span className="text-neon-blue">Pick & Place</span></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
