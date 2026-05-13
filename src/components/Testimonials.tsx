"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    name: "Prof. Sarah Chen",
    role: "Robotics Department, MIT",
    quote:
      "This platform has transformed how we teach robotics. Students can now experiment with 6-DOF arms without risk of damaging expensive equipment.",
    avatar: "SC",
    color: "#00d4ff",
  },
  {
    name: "Dr. James Rivera",
    role: "Industrial Automation, Stanford",
    quote:
      "The kinematics visualization module alone is worth it. Seeing FK and IK in real-time 3D makes abstract concepts click instantly.",
    avatar: "JR",
    color: "#a855f7",
  },
  {
    name: "Aisha Patel",
    role: "Graduate Student, IIT Delhi",
    quote:
      "Being able to practice pick-and-place operations in VR before touching a real KUKA arm gave me so much more confidence in the lab.",
    avatar: "AP",
    color: "#06ffd0",
  },
  {
    name: "Dr. Marcus Wei",
    role: "EdTech Research, CMU",
    quote:
      "The WebXR integration is seamless. Students can go from a desktop session to a VR headset without any context loss — brilliant design.",
    avatar: "MW",
    color: "#ff2eae",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="holo-label inline-block mb-4">What Educators Say</span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #fff 30%, #ff2eae 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Trusted by Leading Institutions
          </h2>
        </motion.div>

        {/* Main testimonial card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-8 md:p-12 text-center mb-10 relative overflow-hidden"
        >
          {/* Quote decoration */}
          <div
            className="absolute top-6 left-8 text-6xl font-bold opacity-5 pointer-events-none"
            style={{ fontFamily: "Georgia, serif" }}
          >
            &ldquo;
          </div>

          {/* Avatar */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-lg font-bold"
            style={{
              background: `linear-gradient(135deg, ${testimonials[active].color}20, ${testimonials[active].color}10)`,
              border: `1px solid ${testimonials[active].color}30`,
              color: testimonials[active].color,
              fontFamily: "var(--font-family-orbitron)",
            }}
          >
            {testimonials[active].avatar}
          </div>

          {/* Quote */}
          <p
            className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8"
            style={{ fontFamily: "var(--font-family-exo)" }}
          >
            &ldquo;{testimonials[active].quote}&rdquo;
          </p>

          {/* Name */}
          <div
            className="text-sm font-bold mb-1"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              color: testimonials[active].color,
            }}
          >
            {testimonials[active].name}
          </div>
          <div
            className="text-xs text-gray-500"
            style={{ fontFamily: "var(--font-family-exo)" }}
          >
            {testimonials[active].role}
          </div>
        </motion.div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative group"
              aria-label={`View testimonial from ${t.name}`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  i === active
                    ? "scale-110"
                    : "opacity-40 hover:opacity-70"
                }`}
                style={{
                  background:
                    i === active
                      ? `linear-gradient(135deg, ${t.color}30, ${t.color}10)`
                      : "rgba(255,255,255,0.05)",
                  border: `1px solid ${i === active ? t.color + "40" : "rgba(255,255,255,0.1)"}`,
                  color: t.color,
                  fontFamily: "var(--font-family-orbitron)",
                }}
              >
                {t.avatar}
              </div>
              {i === active && (
                <motion.div
                  layoutId="testimonial-indicator"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                  style={{ background: t.color }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
