import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-plex-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md Kaif Nezami | UAV Systems Engineering",
  description:
    "Md Kaif Nezami builds, integrates and flight-tests drones at the Drone Electronics Laboratory, IIT (ISM) Dhanbad: multirotor and VTOL builds, flight-log analysis, and indoor LiDAR mapping with ROS 2. B.Tech ECE, BIT Sindri.",
  authors: [{ name: "Md Kaif Nezami" }],
  keywords: ["Md Kaif Nezami", "ROS 2", "SLAM", "Cartographer", "UAV", "drone", "robotics", "Python", "Gazebo", "PX4", "ArduPilot"],
  openGraph: {
    title: "Md Kaif Nezami | UAV Systems Engineering",
    description: "Drone builds, flight testing, flight-log analysis and LiDAR mapping with ROS 2.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0C0B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable} ${plexSerif.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.rv-word>span,.rv-fade,.rv-rule,.rv-photo .rv-clip,.rv-photo .rv-media{transform:none!important;opacity:1!important;clip-path:none!important;filter:none!important}.redact-bar{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
