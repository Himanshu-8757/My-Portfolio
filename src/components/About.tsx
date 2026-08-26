"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Terminal } from "lucide-react";
import { OrnateCorner } from "./OrnateCorner";
import { useAudio } from "@/context/AudioContext";

export default function About() {
  // Tilt logic
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Interactive CLI logic
  const { playClick } = useAudio();
  const [history, setHistory] = useState<{ cmd: string; output: string }[]>([
    { cmd: "", output: "SYS.ONLINE // Type 'help' to view commands." }
  ]);
  const [inputVal, setInputVal] = useState("");
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      playClick();
      const cmd = inputVal.trim().toLowerCase();
      let output = "";
      
      switch (cmd) {
        case "help":
          output = "Commands: help, skills, education, contact, clear";
          break;
        case "skills":
          output = "Core: C++, Data Structures\nWeb: Next.js, React, TypeScript, Tailwind";
          break;
        case "education":
          output = "1st Year B.Tech CSE (Core) @ Future Institute of Engineering & Management";
          break;
        case "contact":
          output = "Initiating scroll to communication link...";
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          break;
        case "clear":
          setHistory([]);
          setInputVal("");
          return;
        case "":
          output = "";
          break;
        default:
          output = `ERR: Command not found: ${cmd}`;
      }
      
      setHistory((prev) => [...prev, { cmd, output }]);
      setInputVal("");
    }
  };

  return (
    <section id="about" className="py-32 px-4 md:px-8 max-w-7xl mx-auto relative border-t border-concrete">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="heading-section">ABOUT ME</h2>
        <div className="h-[1px] bg-concrete flex-grow hidden md:block"></div>
        <span className="text-meta">01 // IDENTITY</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        {/* Left Column - 3D Portrait */}
        <div className="lg:col-span-5 relative perspective-[1000px]">
          <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full aspect-[3/4] bg-neutral-900 border-double border-4 border-concrete p-4 flex flex-col justify-between group overflow-hidden transition-colors hover:border-acid"
          >
            <div className="absolute inset-0 z-0">
              <img
                src="/profile.jpg"
                alt="Himanshu Kumar"
                className="w-full h-full object-cover object-top rounded-lg border border-white/20 transition-all duration-700 pointer-events-none"
              />
            </div>
            
            {/* Overlay Removed for Brightness */}
            <div className="absolute inset-0 pointer-events-none z-0"></div>

            {/* Corner Accents */}
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1] scale-y-[-1]" />
          </motion.div>
        </div>

        {/* Right Column - Bento Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Card 1: Academic Matrix */}
          <div className="md:col-span-2 p-6 border-double border-4 border-concrete bg-neutral-900 relative group transition-colors hover:border-acid">
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1] scale-y-[-1]" />
            
            <div className="relative z-10">
              <div className="text-meta text-acid mb-4">[ACADEMIC MATRIX]</div>
              <h3 className="font-syne font-bold text-2xl md:text-3xl uppercase text-white mb-2 group-hover:text-acid transition-colors">
                B.Tech in CSE (Core)
              </h3>
              <p className="font-sans text-white font-semibold leading-relaxed text-sm md:text-base">
                Future Institute of Engineering & Management, Kolkata (2026 - Present) <br/>
                Focus: <span className="text-white font-bold">DSA, Systems & Web Architecture</span>
              </p>
            </div>
          </div>

          {/* Card 2: Identity & Stats */}
          <div className="p-6 border-double border-4 border-concrete bg-neutral-900 relative group transition-colors hover:border-acid">
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1] scale-y-[-1]" />

            <div className="relative z-10">
              <div className="text-meta text-acid mb-4">[IDENTITY & STATS]</div>
              <ul className="flex flex-col gap-3 font-sans text-white font-semibold text-sm md:text-base">
                <li><span className="font-mono text-acid text-xs uppercase mr-2">Age:</span> 20</li>
                <li><span className="font-mono text-acid text-xs uppercase mr-2">Location:</span> Sonarpur, Kolkata</li>
                <li><span className="font-mono text-acid text-xs uppercase mr-2">Discipline:</span> Problem Solver & Builder</li>
              </ul>
            </div>
          </div>

          {/* Card 3: Off-Screen / Hobbies */}
          <div className="p-6 border-double border-4 border-concrete bg-neutral-900 relative group transition-colors hover:border-acid">
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-10 scale-x-[-1] scale-y-[-1]" />

            <div className="relative z-10">
              <div className="text-meta text-acid mb-4">[OFF-SCREEN]</div>
              <div className="flex flex-col gap-3">
                <span className="inline-block border border-concrete/50 px-3 py-1 text-xs text-white font-semibold font-sans tracking-wide">
                  ⚡ BGMI & Chess Tactics
                </span>
                <span className="inline-block border border-concrete/50 px-3 py-1 text-xs text-white font-semibold font-sans tracking-wide">
                  🥋 Martial Arts & Calisthenics
                </span>
                <span className="inline-block border border-concrete/50 px-3 py-1 text-xs text-white font-semibold font-sans tracking-wide">
                  🎵 Vocal Arts
                </span>
                <span className="inline-block border border-concrete/50 px-3 py-1 text-xs text-white font-semibold font-sans tracking-wide">
                  🏏 Sports
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Terminal Widget */}
          <div className="md:col-span-2 border-double border-4 border-concrete bg-obsidian relative overflow-hidden group hover:border-acid transition-colors">
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />

            <div className="relative z-10 flex items-center gap-2 px-4 py-3 border-b border-concrete bg-concrete/20">
              <Terminal className="w-4 h-4 text-acid" />
              <span className="text-meta">dev_environment.sh</span>
            </div>
            
            <div ref={terminalRef} className="relative z-10 p-6 font-mono text-sm h-[200px] overflow-y-auto flex flex-col gap-2 scrollbar-none">
              {history.map((h, i) => (
                <div key={i} className="mb-2">
                  {h.cmd && <div className="text-white font-semibold">{">"} {h.cmd}</div>}
                  <div className="whitespace-pre-wrap text-acid/90 leading-relaxed">{h.output}</div>
                </div>
              ))}
              <div className="flex items-center gap-2 text-white font-semibold mt-2">
                <span>{">"}</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleCommand}
                  className="bg-transparent outline-none flex-grow text-white selection:bg-acid selection:text-obsidian"
                  autoFocus
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>
            </div>
            
            {/* Grid background effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(36,36,41,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(36,36,41,0.3)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity z-0"></div>
          </div>

        </div>

      </div>
    </section>
  );
}
