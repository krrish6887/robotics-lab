"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";

const LabScene = dynamic(() => import("@/components/three/LabScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>
        Loading Lab Environment...
      </div>
    </div>
  ),
});

export default function LabPage() {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="w-screen h-screen bg-dark-900 overflow-hidden relative">
      <Navbar />

      {/* 3D Lab Canvas - Full screen */}
      <div className="absolute inset-0">
        <LabScene />
      </div>

      {/* Overlay UI */}
      {showInfo && (
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-24 left-4 z-20 w-72"
        >
          <div className="glass p-5">
            <div className="flex items-center justify-between mb-3">
              <h3
                className="text-sm font-bold tracking-wider"
                style={{
                  fontFamily: "var(--font-family-orbitron)",
                  color: "#00d4ff",
                }}
              >
                LAB CONTROLS
              </h3>
              <button
                onClick={() => setShowInfo(false)}
                className="text-gray-500 hover:text-white text-xs"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-xs text-gray-400" style={{ fontFamily: "var(--font-family-exo)" }}>
              <p className="flex items-center gap-2">
                <span className="text-neon-blue">🖱️ Left Click + Drag</span> — Rotate View
              </p>
              <p className="flex items-center gap-2">
                <span className="text-neon-blue">🖱️ Right Click + Drag</span> — Pan
              </p>
              <p className="flex items-center gap-2">
                <span className="text-neon-blue">🖱️ Scroll</span> — Zoom In/Out
              </p>
              <p className="flex items-center gap-2">
                <span className="text-neon-purple">🤖 Robot Arms</span> — Auto-Animating
              </p>
              <p className="flex items-center gap-2">
                <span className="text-neon-cyan">📦 Conveyor</span> — Objects Moving
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Lab status */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-4 right-4 z-20"
      >
        <div className="glass px-5 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-gray-400" style={{ fontFamily: "var(--font-family-exo)" }}>
                Lab Active
              </span>
            </div>
            <div className="text-xs text-gray-500" style={{ fontFamily: "var(--font-family-exo)" }}>
              Robots: <span className="text-neon-blue">2 Online</span>
            </div>
            <div className="text-xs text-gray-500" style={{ fontFamily: "var(--font-family-exo)" }}>
              Conveyor: <span className="text-neon-cyan">Running</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {!showInfo && (
              <button
                onClick={() => setShowInfo(true)}
                className="control-btn text-xs"
              >
                Show Controls
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
