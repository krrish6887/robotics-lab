"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🤖",
    title: "Robot Simulation",
    desc: "Control and simulate industrial robotic arms with realistic physics and joint dynamics.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: "🥽",
    title: "VR Experience",
    desc: "Immerse yourself in a virtual robotics lab with full WebXR VR headset support.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: "📱",
    title: "AR Robot Placement",
    desc: "Place and interact with robotic arms in your real environment using mobile AR.",
    gradient: "from-cyan-400 to-green-400",
  },
  {
    icon: "🏗️",
    title: "Pick & Place Training",
    desc: "Practice industrial pick-and-place operations with realistic object handling.",
    gradient: "from-orange-400 to-yellow-400",
  },
  {
    icon: "💻",
    title: "Robot Programming",
    desc: "Write and test robot control programs with an integrated visual code editor.",
    gradient: "from-indigo-500 to-blue-400",
  },
  {
    icon: "📐",
    title: "Kinematics Visualization",
    desc: "Visualize forward and inverse kinematics with real-time 3D coordinate transforms.",
    gradient: "from-pink-500 to-purple-400",
  },
  {
    icon: "📡",
    title: "Sensor Simulation",
    desc: "Simulate proximity, force, and vision sensors attached to robotic manipulators.",
    gradient: "from-teal-400 to-blue-400",
  },
  {
    icon: "🏭",
    title: "Industrial Workcells",
    desc: "Explore pre-configured industrial robotic workcell environments and layouts.",
    gradient: "from-rose-500 to-orange-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  },
};

export default function FeaturesSection() {
  return (
    <section className="relative py-32 px-4" id="features">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(168,85,247,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="holo-label inline-block mb-4">
            Platform Capabilities
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #fff 30%, #00d4ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Explore Features
          </h2>
          <p
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            style={{ fontFamily: "var(--font-family-exo)" }}
          >
            A comprehensive suite of tools for immersive robotics education and
            industrial training
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="glass-card p-6 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 60%)`,
                }}
              />

              {/* Icon */}
              <div className="text-3xl mb-4 relative z-10">{feature.icon}</div>

              {/* Title */}
              <h3
                className="text-lg font-bold mb-2 relative z-10"
                style={{
                  fontFamily: "var(--font-family-orbitron)",
                  fontSize: "14px",
                }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className="text-gray-400 text-sm leading-relaxed relative z-10"
                style={{ fontFamily: "var(--font-family-exo)" }}
              >
                {feature.desc}
              </p>

              {/* Bottom accent line */}
              <div
                className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${feature.gradient}`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
