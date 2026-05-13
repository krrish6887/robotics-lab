"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "linear-gradient(135deg, #0a0a1a, #0f0f2a)" }}
        >
          {/* Grid Background */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Radial glow */}
          <div
            className="absolute w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Hex logo */}
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="relative mb-8"
          >
            <svg
              width="80"
              height="92"
              viewBox="0 0 80 92"
              fill="none"
              className="drop-shadow-lg"
            >
              <path
                d="M40 0L77.32 21.5V64.5L40 86L2.68 64.5V21.5L40 0Z"
                fill="url(#hexGrad)"
                stroke="url(#hexStroke)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="hexGrad" x1="0" y1="0" x2="80" y2="92">
                  <stop stopColor="rgba(0,212,255,0.15)" />
                  <stop offset="1" stopColor="rgba(168,85,247,0.1)" />
                </linearGradient>
                <linearGradient
                  id="hexStroke"
                  x1="0"
                  y1="0"
                  x2="80"
                  y2="92"
                >
                  <stop stopColor="#00d4ff" />
                  <stop offset="1" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              {/* Robot arm icon */}
              <path
                d="M30 55L35 40L45 35L55 40L50 55"
                stroke="#00d4ff"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="40" cy="30" r="4" fill="#00d4ff" opacity="0.8" />
              <circle cx="35" cy="40" r="2.5" fill="#a855f7" />
              <circle cx="45" cy="35" r="2.5" fill="#a855f7" />
            </svg>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold mb-2 tracking-widest uppercase"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #00d4ff, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Virtual Robotics Lab
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.4 }}
            className="text-sm mb-10 tracking-wider"
            style={{ fontFamily: "var(--font-family-exo)" }}
          >
            Initializing Systems...
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 h-1 rounded-full overflow-hidden bg-dark-700">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: "linear-gradient(90deg, #00d4ff, #a855f7)",
                boxShadow: "0 0 15px rgba(0,212,255,0.5)",
              }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          <motion.span
            className="mt-3 text-xs tracking-widest opacity-40"
            style={{ fontFamily: "var(--font-family-orbitron)" }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
