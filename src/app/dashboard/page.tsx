"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/Navbar";

function MiniChart({ data, color, height = 60 }: { data: number[]; color: string; height?: number }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const w = 200;

  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${height - ((v - min) / range) * (height - 8) - 4}`)
    .join(" ");
  const areaPoints = `0,${height} ${points} ${w},${height}`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#grad-${color.replace("#", "")})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RadialGauge({ value, max, label, color }: { value: number; max: number; label: string; color: string }) {
  const pct = Math.min(value / max, 1);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference * (1 - pct);

  return (
    <div className="flex flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
        <motion.circle
          cx="50" cy="50" r="40"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          transform="rotate(-90 50 50)"
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
        <text x="50" y="48" textAnchor="middle" dominantBaseline="middle"
          className="text-sm font-bold" fill={color} fontFamily="'Orbitron', sans-serif" fontSize="14">
          {Math.round(pct * 100)}%
        </text>
        <text x="50" y="65" textAnchor="middle" fill="#6b7280" fontFamily="'Exo 2', sans-serif" fontSize="8">
          {label}
        </text>
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const [jointAngles, setJointAngles] = useState([0, -17, 29, 0, 0, 0]);
  const [position, setPosition] = useState({ x: 0.45, y: 2.1, z: 0.12 });
  const [speed, setSpeed] = useState(50);
  const [status, setStatus] = useState("Idle");
  const [progress, setProgress] = useState(0);
  const [uptime, setUptime] = useState(0);
  const [history, setHistory] = useState<number[]>([50, 52, 48, 55, 53, 49, 51, 54, 50, 52, 48, 55, 53, 49, 51, 50]);
  const [posHistory, setPosHistory] = useState<number[]>([2.1, 2.12, 2.08, 2.15, 2.11, 2.09, 2.13, 2.14, 2.1, 2.12, 2.08, 2.15, 2.11, 2.09, 2.13, 2.1]);
  const [tasksDone, setTasksDone] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setJointAngles(prev => prev.map((a, i) => a + Math.sin(Date.now() / 1000 + i) * 0.5));
      const newX = +(0.45 + Math.sin(Date.now() / 2000) * 0.1).toFixed(2);
      const newY = +(2.1 + Math.cos(Date.now() / 1500) * 0.05).toFixed(2);
      const newZ = +(0.12 + Math.sin(Date.now() / 1800) * 0.08).toFixed(2);
      setPosition({ x: newX, y: newY, z: newZ });
      setUptime(prev => prev + 1);
      setHistory(prev => [...prev.slice(1), speed + Math.sin(Date.now() / 1000) * 5]);
      setPosHistory(prev => [...prev.slice(1), newY]);
    }, 1000);
    return () => clearInterval(interval);
  }, [speed]);

  const cards = [
    { label: "Robot Status", value: status, color: "#06ffd0", icon: "🤖" },
    { label: "Motion Speed", value: `${speed}%`, color: "#00d4ff", icon: "⚡" },
    { label: "Task Progress", value: `${progress}%`, color: "#a855f7", icon: "📊" },
    { label: "Uptime", value: `${Math.floor(uptime / 60)}m ${uptime % 60}s`, color: "#ff2eae", icon: "⏱️" },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <div className="pt-24 px-4 pb-12 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="holo-label inline-block mb-4">📡 Live Monitoring</span>
          <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-family-orbitron)", background: "linear-gradient(135deg, #fff, #00d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Educational Dashboard
          </h1>
        </motion.div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{card.icon}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest" style={{ fontFamily: "var(--font-family-exo)" }}>{card.label}</span>
              </div>
              <div className="stat-value !text-2xl" style={{ background: `linear-gradient(135deg, ${card.color}, ${card.color}88)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {card.value}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main panels: Joints + Position + Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Joint Angles */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="dashboard-panel lg:col-span-1">
            <h3 className="text-sm font-bold tracking-wider mb-4" style={{ fontFamily: "var(--font-family-orbitron)", color: "#00d4ff" }}>
              JOINT ANGLES (6-DOF)
            </h3>
            <div className="space-y-3">
              {["J1 Base", "J2 Shoulder", "J3 Elbow", "J4 Wrist1", "J5 Wrist2", "J6 Wrist3"].map((name, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-gray-400">{name}</span>
                    <span className="text-xs font-bold text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>{jointAngles[i].toFixed(1)}°</span>
                  </div>
                  <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div className="h-full rounded-full" animate={{ width: `${((jointAngles[i] + 180) / 360) * 100}%` }}
                      style={{ background: `linear-gradient(90deg, #00d4ff, #a855f7)` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center: XYZ Position + Controls */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="dashboard-panel lg:col-span-1">
            <h3 className="text-sm font-bold tracking-wider mb-4" style={{ fontFamily: "var(--font-family-orbitron)", color: "#a855f7" }}>
              CARTESIAN POSITION
            </h3>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {(["x", "y", "z"] as const).map((axis) => (
                <div key={axis} className="glass-card !rounded-xl p-3 text-center">
                  <div className="text-[10px] text-gray-500 uppercase mb-1">{axis}-axis</div>
                  <div className="stat-value !text-lg">{position[axis]}</div>
                  <div className="text-[9px] text-gray-600 mt-0.5">meters</div>
                </div>
              ))}
            </div>

            <h4 className="text-xs font-bold tracking-wider text-gray-500 mb-3" style={{ fontFamily: "var(--font-family-orbitron)" }}>
              SPEED CONTROL
            </h4>
            <div className="flex items-center gap-4 mb-5">
              <input type="range" min="0" max="100" value={speed} onChange={e => setSpeed(Number(e.target.value))} className="flex-1" />
              <span className="stat-value !text-lg w-16 text-right">{speed}%</span>
            </div>

            <div className="flex gap-2">
              <button onClick={() => { setStatus("Running"); setProgress(0); setTasksDone(t => t); const id = setInterval(() => setProgress(p => { if (p >= 100) { clearInterval(id); setStatus("Complete"); setTasksDone(t => t + 1); return 100; } return p + 5; }), 300); }}
                className="control-btn success flex-1">▶ Run Task</button>
              <button onClick={() => { setStatus("Idle"); setProgress(0); }} className="control-btn flex-1">↺ Reset</button>
            </div>
          </motion.div>

          {/* Right: Performance Gauges */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
            className="dashboard-panel lg:col-span-1">
            <h3 className="text-sm font-bold tracking-wider mb-4" style={{ fontFamily: "var(--font-family-orbitron)", color: "#06ffd0" }}>
              PERFORMANCE
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <RadialGauge value={speed} max={100} label="Speed" color="#00d4ff" />
              <RadialGauge value={progress} max={100} label="Progress" color="#a855f7" />
              <RadialGauge value={Math.min(tasksDone * 25, 100)} max={100} label="Tasks" color="#06ffd0" />
            </div>

            {/* Speed History Chart */}
            <div className="mt-3">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)" }}>Speed History</span>
                <span className="text-[10px] text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>LIVE</span>
              </div>
              <div className="glass-card !rounded-xl p-3">
                <MiniChart data={history} color="#00d4ff" height={50} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Task Pipeline */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="dashboard-panel mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)", color: "#06ffd0" }}>
              TASK PIPELINE
            </h3>
            <span className="holo-label text-[10px]">{status}</span>
          </div>
          <div className="flex items-center gap-2">
            {["Initialize", "Move to Pick", "Grip Object", "Transfer", "Place", "Return Home"].map((step, i) => (
              <div key={i} className="flex-1">
                <div className={`h-2 rounded-full ${progress > i * 17 ? "bg-gradient-to-r from-neon-blue to-neon-purple" : "bg-dark-700"} transition-all duration-500`} />
                <div className="text-[9px] text-gray-500 mt-1 text-center">{step}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Position History Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="dashboard-panel">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wider" style={{ fontFamily: "var(--font-family-orbitron)", color: "#a855f7" }}>
              Y-AXIS TRAJECTORY
            </h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: "#a855f7" }} />
              <span className="text-[10px] text-gray-500">Real-time tracking</span>
            </div>
          </div>
          <div className="glass-card !rounded-xl p-4">
            <MiniChart data={posHistory} color="#a855f7" height={80} />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[9px] text-gray-600">16 seconds ago</span>
            <span className="text-[9px] text-gray-600">Now</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
