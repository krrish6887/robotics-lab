import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AR/VR Virtual Robotics Laboratory | Immersive Engineering Education",
  description:
    "Experience industrial robotics in an immersive virtual environment. Learn robot programming, kinematics, and automation through AR/VR simulation.",
  keywords: [
    "robotics",
    "virtual lab",
    "AR",
    "VR",
    "engineering",
    "simulation",
    "WebXR",
    "3D",
  ],
  openGraph: {
    title: "AR/VR Virtual Robotics Laboratory",
    description:
      "Experience Industrial Robotics in an Immersive Virtual Environment",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
