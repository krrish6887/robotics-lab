"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Choose Your Mode",
    desc: "Select from VR headset, AR mobile, or desktop 3D mode to start your session.",
    gradient: "from-neon-blue to-cyan-400",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Explore the Lab",
    desc: "Walk through a virtual industrial workspace with robotic arms, conveyors, and control stations.",
    gradient: "from-neon-purple to-pink-400",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.3 7 12 12 20.7 7" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Control & Simulate",
    desc: "Manipulate joint angles, run pick-and-place sequences, and study kinematics in real time.",
    gradient: "from-cyan-400 to-neon-cyan",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <polyline points="7 10 10 7 13 10 17 6" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Learn & Assess",
    desc: "Track performance metrics on the dashboard, monitor telemetry, and review task completion.",
    gradient: "from-green-400 to-neon-blue",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-28 px-4 overflow-hidden" id="how-it-works">
      {/* Background decorations */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(0,212,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="holo-label inline-block mb-4">How It Works</span>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #fff 30%, #06ffd0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Four Steps to Mastery
          </h2>
          <p
            className="text-gray-400 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-family-exo)" }}
          >
            From login to lab report — here&apos;s how students engage with the platform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-[72px] left-[12.5%] right-[12.5%] h-px z-0"
            style={{
              background:
                "linear-gradient(90deg, #00d4ff, #a855f7, #06ffd0, #00d4ff)",
              opacity: 0.2,
            }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative z-10"
            >
              <div className="glass-card p-6 h-full relative overflow-hidden group">
                {/* Step number */}
                <div
                  className="absolute top-4 right-4 text-4xl font-black opacity-5 group-hover:opacity-10 transition-opacity"
                  style={{ fontFamily: "var(--font-family-orbitron)" }}
                >
                  {step.number}
                </div>

                {/* Icon circle */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 relative"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.08))",
                    border: "1px solid rgba(0,212,255,0.15)",
                  }}
                >
                  <div className="text-neon-blue">{step.icon}</div>
                  {/* Animated ring */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: "0 0 20px rgba(0,212,255,0.2)",
                    }}
                  />
                </div>

                {/* Content */}
                <div
                  className="text-xs font-bold tracking-widest mb-2 text-neon-blue"
                  style={{ fontFamily: "var(--font-family-orbitron)" }}
                >
                  STEP {step.number}
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "var(--font-family-orbitron)", fontSize: "14px" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-gray-400 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-family-exo)" }}
                >
                  {step.desc}
                </p>

                {/* Bottom gradient line */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r ${step.gradient}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
