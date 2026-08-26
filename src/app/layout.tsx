import type { Metadata } from "next";
import { Syne, Space_Mono, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import TelemetryHUD from "@/components/TelemetryHUD";
import { AudioProvider } from "@/context/AudioContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Developer | Portfolio",
  description: "Portfolio of a 1st-Year B.Tech CS Student, Competitive Programmer & Creative Dev.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceMono.variable} ${inter.variable} antialiased`}>
      <body className="bg-obsidian text-chalk min-h-screen flex flex-col selection:bg-acid selection:text-obsidian font-sans">
        <SmoothScroll>
          <AudioProvider>
            <Cursor />
            <TelemetryHUD />
            {children}
          </AudioProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
