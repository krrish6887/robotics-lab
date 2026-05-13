"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import FeaturesSection from "@/components/FeaturesSection";
import StatsSection from "@/components/StatsSection";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const ParticleField = dynamic(() => import("@/components/ParticleField"), {
  ssr: false,
});
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <ParticleField />
      <Navbar />

      <main className="relative z-10">
        {/* ============ HERO SECTION ============ */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Grid Background */}
          <div className="absolute inset-0 grid-bg opacity-40" />

          {/* Radial glow */}
          <div
            className="absolute top-1/3 left-1/4 w-[800px] h-[600px]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[400px]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(168,85,247,0.05) 0%, transparent 70%)",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-24 pb-16">
            {/* Left - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 }}
                className="inline-block mb-6"
              >
                <span className="holo-label">
                  🚀 Next-Gen Engineering Education
                </span>
              </motion.div>

              {/* Title */}
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                style={{ fontFamily: "var(--font-family-orbitron)" }}
              >
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #e0e8ff 50%, #00d4ff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  AR/VR Virtual
                </span>
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Robotics
                </span>
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #a855f7 0%, #ff2eae 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Laboratory
                </span>
              </h1>

              {/* Subtitle */}
              <p
                className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed"
                style={{ fontFamily: "var(--font-family-exo)" }}
              >
                Experience Industrial Robotics in an Immersive Virtual
                Environment. Learn, simulate, and master robotic systems with
                cutting-edge AR/VR technology.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href="/lab">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                    Enter Virtual Lab
                  </motion.button>
                </Link>

                <Link href="/ar">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-outline flex items-center gap-2"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8M12 17v4" />
                    </svg>
                    Start AR Experience
                  </motion.button>
                </Link>

                <Link href="/simulation">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-glow flex items-center gap-2"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Demo
                  </motion.button>
                </Link>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 }}
                className="mt-12 flex gap-8"
              >
                {[
                  { value: "6-DOF", label: "Robot Arms" },
                  { value: "WebXR", label: "VR/AR Ready" },
                  { value: "Real-time", label: "Simulation" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div
                      className="text-lg font-bold"
                      style={{
                        fontFamily: "var(--font-family-orbitron)",
                        color: "#00d4ff",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs text-gray-500 mt-1"
                      style={{ fontFamily: "var(--font-family-exo)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - 3D Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
              className="h-[450px] lg:h-[600px] relative"
            >
              {/* Glow behind robot */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 60%)",
                }}
              />
              <div className="relative z-10 w-full h-full">
                <HeroScene />
              </div>

              {/* Floating labels */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-8 right-4 holo-label hidden md:block"
              >
                ● LIVE SIMULATION
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-16 left-4 holo-label hidden md:block"
              >
                6-DOF ARTICULATED
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-gray-500 tracking-widest" style={{ fontFamily: "var(--font-family-exo)" }}>
              SCROLL
            </span>
            <div className="w-5 h-8 rounded-full border border-gray-600 flex justify-center pt-1.5">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-1 rounded-full bg-neon-blue"
              />
            </div>
          </motion.div>
        </section>

        {/* ============ FEATURES SECTION ============ */}
        <FeaturesSection />

        {/* ============ STATS SECTION ============ */}
        <StatsSection />

        {/* ============ HOW IT WORKS ============ */}
        <HowItWorks />

        {/* ============ TESTIMONIALS ============ */}
        <Testimonials />

        {/* ============ CTA SECTION ============ */}
        <section className="py-24 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center glass-card p-12 relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "radial-gradient(circle at 30% 50%, rgba(0,212,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(168,85,247,0.08) 0%, transparent 50%)",
              }}
            />
            <div className="relative z-10">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{
                  fontFamily: "var(--font-family-orbitron)",
                  background: "linear-gradient(135deg, #fff 30%, #00d4ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Ready to Enter the Lab?
              </h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto" style={{ fontFamily: "var(--font-family-exo)" }}>
                Step into the future of robotics education. No hardware required
                — just your browser.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/lab">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary"
                  >
                    Launch Virtual Lab
                  </motion.button>
                </Link>
                <Link href="/vr">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-outline"
                  >
                    Try VR Mode
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
