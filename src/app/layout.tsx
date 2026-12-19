import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

// One font family for the whole site. IBM Plex Sans: technical and very readable at small sizes (2026-12-19).
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Md Kaif Nezami | Portfolio",
  description:
    "Md Kaif Nezami builds, integrates and flight-tests drones at the Drone Electronics Laboratory, IIT (ISM) Dhanbad: multirotor and VTOL builds, flight-log analysis, and indoor LiDAR mapping with ROS 2. B.Tech ECE, BIT Sindri.",
  authors: [{ name: "Md Kaif Nezami" }],
  keywords: ["Md Kaif Nezami", "ROS 2", "SLAM", "Cartographer", "UAV", "drone", "Python", "Gazebo", "PX4", "ArduPilot"],
  openGraph: {
    title: "Md Kaif Nezami | Portfolio",
    description: "Drone builds, flight testing, flight-log analysis and LiDAR mapping with ROS 2.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#FFF8EC" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.rv-fade{transform:none!important;opacity:1!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
