# 🤖 AR/VR Virtual Robotics Laboratory

> **Experience Industrial Robotics in an Immersive Virtual Environment**

A next-generation, web-based immersive robotics education platform built with Next.js, Three.js, React Three Fiber, and WebXR. Engineering students can interact with industrial robots virtually through AR/VR experiences right in their browser.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![Three.js](https://img.shields.io/badge/Three.js-r184-black?style=flat-square&logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![WebXR](https://img.shields.io/badge/WebXR-Ready-00d4ff?style=flat-square)

---

## ✨ Features

### 🏠 Landing Page
- Animated 3D robotic arm hero section
- Glassmorphism UI with neon accents
- Floating holographic labels
- Background particle field
- Animated scroll indicator

### 🏭 Virtual Lab (3D)
- Full interactive 3D robotics laboratory
- 2 animated robotic arms
- Conveyor belt with moving objects
- Control panels with neon buttons
- Rotating mechanical parts
- Safety fence perimeter
- Neon grid floor
- Orbit camera controls (rotate, zoom, pan)

### 🤖 Robot Simulation
- Interactive robotic arm with animated joints
- **Pick & Place** automation sequence
- Real-time joint angle display
- End effector XYZ position (Forward Kinematics)
- Control Panel: Start, Stop, Reset
- Joint sliders: Base, Shoulder, Elbow
- Gripper: Open/Close

### 📊 Educational Dashboard
- Live joint angle monitoring (6-DOF)
- Cartesian position display (XYZ)
- Speed control slider
- Task pipeline visualization
- Status cards with live data
- Run Task / Reset controls

### 📐 Kinematics Visualization
- **Forward Kinematics** mode with joint sliders
- **Inverse Kinematics** mode with target position
- Coordinate axes at each joint (RGB)
- Workspace envelope visualization
- Real-time FK/IK computation
- IK target marker

### 🥽 VR Mode
- WebXR VR support detection
- Full 3D lab preview
- Capability listing
- Falls back to 3D preview on desktop

### 📱 AR Mode
- WebXR AR support detection
- Scale and rotation controls
- Surface placement indicator
- Auto-rotating preview

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | Framework (App Router, SSR/SSG) |
| **React 19** | UI Components |
| **Three.js r184** | 3D Graphics Engine |
| **React Three Fiber** | React renderer for Three.js |
| **@react-three/drei** | Useful helpers (OrbitControls, Environment, etc.) |
| **@react-three/xr** | WebXR integration |
| **Framer Motion** | Animations & transitions |
| **Tailwind CSS 4** | Utility-first styling |
| **TypeScript 5** | Type safety |

---

## 📁 Project Structure

```
robotics-lab/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx            # Root layout + fonts
│   │   ├── globals.css           # Design system
│   │   ├── lab/page.tsx          # Virtual Lab (3D)
│   │   ├── simulation/page.tsx   # Robot Simulation
│   │   ├── dashboard/page.tsx    # Educational Dashboard
│   │   ├── kinematics/page.tsx   # FK/IK Visualization
│   │   ├── vr/page.tsx           # VR Mode
│   │   └── ar/page.tsx           # AR Mode
│   └── components/
│       ├── Navbar.tsx             # Navigation bar
│       ├── Footer.tsx             # Footer
│       ├── LoadingScreen.tsx      # Animated loader
│       ├── ParticleField.tsx      # Background particles
│       ├── FeaturesSection.tsx    # Feature cards
│       └── three/
│           ├── RoboticArm.tsx     # 3D robotic arm model
│           ├── HeroScene.tsx      # Hero canvas
│           ├── LabScene.tsx       # Lab canvas wrapper
│           ├── LabEnvironment.tsx # Full lab 3D scene
│           ├── SimulationRobot.tsx # Interactive sim robot
│           ├── SimulationCanvas.tsx # Simulation canvas
│           ├── KinematicsScene.tsx # FK/IK scene
│           ├── VRScene.tsx        # VR preview scene
│           └── ARScene.tsx        # AR preview scene
├── vercel.json                   # Vercel deployment config
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript config
├── package.json                  # Dependencies
└── README.md                     # This file
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 20+ 
- **npm** 10+

### Installation

```bash
# Clone the repository
cd robotics-lab

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deployment (Vercel)

This project is configured for **one-click Vercel deployment**.

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Option 2: GitHub Integration
1. Push to GitHub
2. Connect repo on [vercel.com](https://vercel.com)
3. Deploy automatically

The `vercel.json` includes WebXR permission headers for AR/VR support.

---

## 🎮 Controls

### Virtual Lab
| Action | Control |
|---|---|
| Rotate View | Left Click + Drag |
| Pan | Right Click + Drag |
| Zoom | Scroll Wheel |

### Simulation
| Control | Function |
|---|---|
| ▶ Start | Begin pick & place sequence |
| ⏸ Stop | Pause robot |
| ↺ Reset | Return to home position |
| Sliders | Manual joint control |
| Open/Close Grip | Gripper control |

---

## 🎨 Design System

- **Theme**: Dark mode with neon blue (#00d4ff) and purple (#a855f7) accents
- **Fonts**: Orbitron (headings), Exo 2 (body), Inter (UI)
- **Effects**: Glassmorphism, neon glow, scan lines, floating animations
- **Style**: Apple + Tesla + Iron Man lab aesthetic

---

## 📄 License

MIT License - Built for educational purposes.
