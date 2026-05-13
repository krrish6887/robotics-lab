"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/lab", label: "Virtual Lab" },
  { href: "/simulation", label: "Simulation" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/kinematics", label: "Kinematics" },
  { href: "/vr", label: "VR Mode" },
  { href: "/ar", label: "AR Mode" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto glass px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <svg
              width="36"
              height="42"
              viewBox="0 0 80 92"
              fill="none"
              className="transition-transform group-hover:scale-110"
            >
              <path
                d="M40 0L77.32 21.5V64.5L40 86L2.68 64.5V21.5L40 0Z"
                fill="rgba(0,212,255,0.1)"
                stroke="url(#navHex)"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="navHex" x1="0" y1="0" x2="80" y2="92">
                  <stop stopColor="#00d4ff" />
                  <stop offset="1" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <circle cx="40" cy="35" r="5" fill="#00d4ff" opacity="0.8" />
              <path
                d="M30 55L35 42L45 38L55 42L50 55"
                stroke="#00d4ff"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <span
            className="text-sm font-bold tracking-wider hidden sm:block"
            style={{
              fontFamily: "var(--font-family-orbitron)",
              background: "linear-gradient(135deg, #00d4ff, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ROBOLAB
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-neon-blue transition-colors rounded-lg hover:bg-white/[0.03]"
              style={{ fontFamily: "var(--font-family-exo)" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/lab" className="btn-primary text-sm !py-2.5 !px-5">
            Enter Lab
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-neon-blue block"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-neon-blue block"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-neon-blue block"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 glass overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-gray-400 hover:text-neon-blue transition-colors rounded-lg hover:bg-white/[0.03]"
                    style={{ fontFamily: "var(--font-family-exo)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/lab"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-sm text-center mt-2"
              >
                Enter Lab
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
