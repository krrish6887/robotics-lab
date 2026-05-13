"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const KinematicsScene = dynamic(() => import("@/components/three/KinematicsScene"), { ssr: false });

export default function KinematicsPage() {
  const [mode, setMode] = useState<"forward" | "inverse">("forward");
  const [j1, setJ1] = useState(0);
  const [j2, setJ2] = useState(45);
  const [j3, setJ3] = useState(-30);
  const [targetX, setTargetX] = useState(1.5);
  const [targetY, setTargetY] = useState(1.0);

  return (
    <div className="w-screen h-screen bg-dark-900 overflow-hidden relative">
      <Navbar />
      <div className="absolute inset-0">
        <KinematicsScene mode={mode} j1={j1} j2={j2} j3={j3} targetX={targetX} targetY={targetY} />
      </div>

      {/* Mode selector */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="absolute top-24 left-1/2 -translate-x-1/2 z-20">
        <div className="glass flex p-1 gap-1">
          {(["forward", "inverse"] as const).map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${mode === m ? "bg-neon-blue/20 text-neon-blue border border-neon-blue/30" : "text-gray-500 hover:text-gray-300"}`}
              style={{ fontFamily: "var(--font-family-orbitron)", fontSize: "11px" }}>
              {m === "forward" ? "Forward Kinematics" : "Inverse Kinematics"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
        className="absolute top-40 left-4 z-20 w-72">
        <div className="dashboard-panel space-y-3">
          <h3 className="text-sm font-bold tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)", color: mode === "forward" ? "#00d4ff" : "#a855f7" }}>
            {mode === "forward" ? "JOINT SPACE" : "CARTESIAN TARGET"}
          </h3>
          {mode === "forward" ? (
            <>
              {[{ l: "Joint 1 (θ₁)", v: j1, set: setJ1, min: -180, max: 180 },
                { l: "Joint 2 (θ₂)", v: j2, set: setJ2, min: -90, max: 90 },
                { l: "Joint 3 (θ₃)", v: j3, set: setJ3, min: -120, max: 120 }].map(s => (
                <div key={s.l}>
                  <div className="flex justify-between mb-1">
                    <label className="text-[10px] text-gray-500">{s.l}</label>
                    <span className="text-xs text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>{s.v}°</span>
                  </div>
                  <input type="range" min={s.min} max={s.max} value={s.v} onChange={e => s.set(Number(e.target.value))} />
                </div>
              ))}
              <div className="pt-2 border-t border-white/5">
                <h4 className="text-[10px] text-gray-500 mb-1 tracking-widest" style={{ fontFamily: "var(--font-family-orbitron)" }}>COMPUTED POSITION</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center"><div className="text-[10px] text-gray-600">X</div><div className="stat-value !text-sm">{(Math.cos((j1*Math.PI)/180) * (Math.cos((j2*Math.PI)/180) + Math.cos(((j2+j3)*Math.PI)/180) * 0.7)).toFixed(2)}</div></div>
                  <div className="text-center"><div className="text-[10px] text-gray-600">Y</div><div className="stat-value !text-sm">{(Math.sin((j2*Math.PI)/180) + Math.sin(((j2+j3)*Math.PI)/180) * 0.7 + 0.5).toFixed(2)}</div></div>
                </div>
              </div>
            </>
          ) : (
            <>
              {[{ l: "Target X", v: targetX, set: setTargetX, min: -2, max: 2, step: 0.1 },
                { l: "Target Y", v: targetY, set: setTargetY, min: 0, max: 2.5, step: 0.1 }].map(s => (
                <div key={s.l}>
                  <div className="flex justify-between mb-1">
                    <label className="text-[10px] text-gray-500">{s.l}</label>
                    <span className="text-xs text-neon-purple" style={{ fontFamily: "var(--font-family-orbitron)" }}>{s.v.toFixed(1)}m</span>
                  </div>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={e => s.set(Number(e.target.value))} />
                </div>
              ))}
              <div className="pt-2 border-t border-white/5">
                <h4 className="text-[10px] text-gray-500 mb-1 tracking-widest" style={{ fontFamily: "var(--font-family-orbitron)" }}>COMPUTED JOINTS</h4>
                <div className="grid grid-cols-3 gap-2">
                  {["θ₁", "θ₂", "θ₃"].map((label, i) => (
                    <div key={label} className="text-center"><div className="text-[10px] text-gray-600">{label}</div>
                      <div className="stat-value !text-sm">{(Math.atan2(targetY - 0.5, targetX) * 180 / Math.PI * (i === 0 ? 0.5 : i === 1 ? 1 : -0.7)).toFixed(1)}°</div></div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="pt-2 border-t border-white/5 space-y-1">
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-red-500" /><span className="text-[10px] text-gray-500">X-Axis</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-green-500" /><span className="text-[10px] text-gray-500">Y-Axis</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-blue-500" /><span className="text-[10px] text-gray-500">Z-Axis</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-neon-cyan" /><span className="text-[10px] text-gray-500">Motion Path</span></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
