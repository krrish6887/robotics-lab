"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const VRScene = dynamic(() => import("@/components/three/VRScene"), { ssr: false });

export default function VRPage() {
  const [vrSupported, setVrSupported] = useState<boolean | null>(null);
  const [enterVR, setEnterVR] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      (navigator as Navigator & { xr: { isSessionSupported: (mode: string) => Promise<boolean> } })
        .xr.isSessionSupported("immersive-vr")
        .then(setVrSupported)
        .catch(() => setVrSupported(false));
    } else {
      setVrSupported(false);
    }
  }, []);

  return (
    <div className="w-screen h-screen bg-dark-900 overflow-hidden relative">
      <Navbar />

      {!enterVR ? (
        <div className="flex items-center justify-center h-full">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg text-center px-4">
            <div className="text-6xl mb-6">🥽</div>
            <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-family-orbitron)", background: "linear-gradient(135deg, #fff, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              VR Mode
            </h1>
            <p className="text-gray-400 mb-8" style={{ fontFamily: "var(--font-family-exo)" }}>
              Immerse yourself in the virtual robotics lab with WebXR. Explore, interact with robots, and learn in an immersive 3D environment.
            </p>

            <div className="glass-card p-6 mb-6 text-left space-y-3">
              <h3 className="text-sm font-bold text-neon-blue" style={{ fontFamily: "var(--font-family-orbitron)" }}>VR CAPABILITIES</h3>
              {["Explore the full robotics laboratory", "Walk around robotic arms", "Interact with control panels", "View kinematics in 3D space", "Realistic scale 1:1 environment"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-neon-cyan">✓</span> {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 items-center">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => setEnterVR(true)} className="btn-primary w-full max-w-xs">
                {vrSupported ? "Enter VR Experience" : "Launch 3D Preview"}
              </motion.button>
              {vrSupported === false && (
                <p className="text-xs text-yellow-500/70">
                  ⚠ WebXR VR not detected. Showing 3D preview mode. Use a VR headset for full immersion.
                </p>
              )}
              {vrSupported === true && (
                <p className="text-xs text-green-400/70">
                  ✓ WebXR VR supported! Connect your headset to enter.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="absolute inset-0">
          <VRScene />
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            onClick={() => setEnterVR(false)}
            className="absolute top-24 right-4 z-20 control-btn">
            Exit Preview
          </motion.button>
        </div>
      )}
    </div>
  );
}
