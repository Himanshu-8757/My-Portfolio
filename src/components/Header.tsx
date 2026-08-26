"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAudio } from "@/context/AudioContext";

export default function Header() {
  const [time, setTime] = useState("");
  const { isAudioEnabled, toggleAudio, playHover, playClick } = useAudio();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Kolkata", // Defaulting to IST based on 1st-Year B.Tech context
        }) + " IST"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 bg-neutral-950/90 backdrop-blur-md border-b border-white/10 text-chalk transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between font-mono text-xs md:text-sm uppercase tracking-widest">
        {/* Logo / Name */}
        <Link 
          href="/" 
          className="magnetic hover:text-acid transition-colors duration-300"
          onMouseEnter={playHover}
          onClick={playClick}
        >
          <span className="font-syne font-bold text-lg tracking-tighter">H.</span>
        </Link>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="relative group overflow-hidden magnetic"
              onMouseEnter={playHover}
              onClick={playClick}
            >
              <div className="transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                {link.name}
              </div>
              <div className="absolute top-0 left-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0 text-acid">
                {link.name}
              </div>
            </Link>
          ))}
        </nav>

        {/* Right Info */}
        <div className="flex items-center gap-6 text-right">
          <button 
            onClick={() => { toggleAudio(); playClick(); }}
            onMouseEnter={playHover}
            className="hover:text-acid transition-colors magnetic flex items-center gap-2"
          >
            [AUDIO: {isAudioEnabled ? "ON" : "OFF"}]
          </button>
          <div className="hidden lg:flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-acid"></span>
            </span>
            <span className="opacity-70">Available for Collabs</span>
          </div>
          <div className="w-[80px] opacity-70">
            {time}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
