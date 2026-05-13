"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const ARScene = dynamic(() => import("@/components/three/ARScene"), { ssr: false });

export default function ARPage() {
  const [arSupported, setArSupported] = useState<boolean | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      (navigator as Navigator & { xr: { isSessionSupported: (mode: string) => Promise<boolean> } })
        .xr.isSessionSupported("immersive-ar")
        .then(setArSupported)
        .catch(() => setArSupported(false));
    } else {
      setArSupported(false);
    }
  }, []);

  return (
    <div className="w-screen h-screen bg-dark-900 overflow-hidden relative">
      <Navbar />

      {!showPreview ? (
        <div className="flex items-center justify-center h-full">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg text-center px-4">
            <div className="text-6xl mb-6">📱</div>
            <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-family-orbitron)", background: "linear-gradient(135deg, #fff, #06ffd0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              AR Mode
            </h1>
            <p className="text-gray-400 mb-8" style={{ fontFamily: "var(--font-family-exo)" }}>
              Place a virtual robotic arm on your table using your mobile device camera. Rotate and scale the model in augmented reality.
            </p>

            <div className="glass-card p-6 mb-6 text-left space-y-3">
              <h3 className="text-sm font-bold text-neon-cyan" style={{ fontFamily: "var(--font-family-orbitron)" }}>AR FEATURES</h3>
              {["Place robotic arm on any surface", "Rotate model 360°", "Scale model up or down", "View from any angle", "Real-time joint animation"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-neon-cyan">✓</span> {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 items-center">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => setShowPreview(true)} className="btn-primary w-full max-w-xs"
                style={{ background: "linear-gradient(135deg, #06ffd0, #00d4ff)" }}>
                {arSupported ? "Start AR Experience" : "Launch 3D Preview"}
              </motion.button>
              {arSupported === false && (
                <p className="text-xs text-yellow-500/70">
                  ⚠ WebXR AR not detected. Showing interactive 3D preview. Use a mobile device for full AR.
                </p>
              )}
              {arSupported === true && (
                <p className="text-xs text-green-400/70">✓ WebXR AR supported!</p>
              )}
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="absolute inset-0">
          <ARScene scale={scale} rotation={rotation} />

          {/* AR Controls overlay */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 z-20">
            <div className="glass p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold" style={{ fontFamily: "var(--font-family-orbitron)", color: "#06ffd0" }}>AR CONTROLS</h3>
                <button onClick={() => setShowPreview(false)} className="control-btn !text-[10px] !py-1">Exit</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-500 block mb-1">Scale: {scale.toFixed(1)}x</label>
                  <input type="range" min="0.3" max="3" step="0.1" value={scale} onChange={e => setScale(Number(e.target.value))} />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 block mb-1">Rotate: {rotation}°</label>
                  <input type="range" min="0" max="360" value={rotation} onChange={e => setRotation(Number(e.target.value))} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
