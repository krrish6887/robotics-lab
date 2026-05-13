"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

const stats = [
  { value: 6, suffix: "-DOF", label: "Articulated Robot Arms", icon: "🦾" },
  { value: 360, suffix: "°", label: "Full Range of Motion", icon: "🔄" },
  { value: 120, suffix: "+", label: "Student Labs Conducted", icon: "🎓" },
  { value: 24, suffix: "/7", label: "Cloud Access Available", icon: "☁️" },
  { value: 15, suffix: "ms", label: "Real-time Latency", icon: "⚡" },
  { value: 3, suffix: "", label: "XR Modes (VR/AR/3D)", icon: "🥽" },
];

export default function StatsSection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background effects */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.02) 50%, transparent 100%)",
        }}
      />
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.2) 50%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.2) 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="holo-label inline-block mb-4">
            Platform Metrics
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #fff 30%, #a855f7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Built for Performance
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass-card p-5 text-center group relative overflow-hidden"
            >
              {/* Top glow on hover */}
              <div
                className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #00d4ff, #a855f7, transparent)",
                }}
              />

              <div className="text-2xl mb-3">{stat.icon}</div>
              <div
                className="text-2xl md:text-3xl font-bold mb-1"
                style={{
                  fontFamily: "var(--font-family-orbitron)",
                  background:
                    "linear-gradient(135deg, #00d4ff, #06ffd0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div
                className="text-xs text-gray-500 leading-relaxed"
                style={{ fontFamily: "var(--font-family-exo)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
