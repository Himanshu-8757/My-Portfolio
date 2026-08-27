"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateCorner } from "./OrnateCorner";
import { useAudio } from "@/context/AudioContext";

const categories = [
  {
    name: "Core Languages",
    tag: "CORE_SYSTEMS",
    skills: [
      { name: "C++", level: "Advanced", streak: 342, useCase: "Competitive Programming (Codeforces)" },
      { name: "Java", level: "Intermediate", streak: 120, useCase: "Object-Oriented Design & DSA" },
      { name: "TypeScript", level: "Advanced", streak: 215, useCase: "Strict-Typed Web Architectures" },
    ]
  },
  {
    name: "Web Matrix",
    tag: "WEB_ARCHITECTURE",
    skills: [
      { name: "Next.js", level: "Advanced", streak: 180, useCase: "Full-Stack React Applications" },
      { name: "Tailwind CSS", level: "Advanced", streak: 200, useCase: "Utility-First Styling & Design Systems" },
      { name: "React Three Fiber", level: "Learning", streak: 45, useCase: "Creative 3D Web Experiences" },
    ]
  }
];

const tools = ["Git", "Linux (Ubuntu)", "Docker", "Figma", "Postman", "Vercel", "GSAP", "Framer Motion", "Neovim"];

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const { playHover, playClick } = useAudio();

  return (
    <section id="skills" className="py-32 overflow-hidden border-t border-concrete">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="heading-section">The Tech Matrix</h2>
          <div className="h-[1px] bg-concrete flex-grow hidden md:block"></div>
          <span className="text-meta">02 // ARSENAL</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {categories.map((category) => (
            <div key={category.name}>
              <h3 className="font-mono text-acid text-sm tracking-widest uppercase mb-8 border-l-2 border-acid pl-4">
                {category.name}
              </h3>
              <div className="flex flex-col gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="relative border-double border-4 border-concrete bg-obsidian p-6 group cursor-pointer overflow-hidden transition-all duration-300 md:hover:border-acid active:border-acid md:hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] active:shadow-[0_0_30px_rgba(212,255,0,0.4)] magnetic"
                    onMouseEnter={() => { setHoveredSkill(skill.name); playHover(); }}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onClick={playClick}
                  >
                    {/* Ornate Corner Accents */}
                    <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20" />
                    <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1]" />
                    <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-y-[-1]" />
                    <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />
                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex items-center gap-3">
                        <span className="font-syne font-bold text-xl md:text-2xl uppercase transition-colors md:group-hover:text-[#0a0a0c] group-active:text-[#0a0a0c]">{skill.name}</span>
                        <span className="font-mono text-[9px] bg-acid/10 text-acid border border-acid/30 px-2 py-0.5 md:group-hover:bg-obsidian group-active:bg-obsidian md:group-hover:text-acid group-active:text-acid md:group-hover:border-obsidian group-active:border-obsidian transition-all duration-300 shadow-[0_0_0px_rgba(212,255,0,0)] md:group-hover:shadow-[0_0_15px_rgba(10,10,12,0.4)] group-active:shadow-[0_0_15px_rgba(10,10,12,0.4)] whitespace-nowrap hidden sm:block">
                          {category.tag}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-chalk/50 md:group-hover:text-obsidian group-active:text-obsidian transition-colors duration-300">
                        {skill.level}
                      </span>
                    </div>

                    <AnimatePresence>
                      {hoveredSkill === skill.name && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="relative z-10 mt-6 pt-4 border-t border-obsidian/20 flex flex-col gap-2"
                        >
                          <div className="flex justify-between font-mono text-xs text-obsidian">
                            <span className="font-bold">Use Case:</span>
                            <span className="text-right">{skill.useCase}</span>
                          </div>
                          <div className="flex justify-between font-mono text-xs text-obsidian">
                            <span className="font-bold">Active Streak:</span>
                            <span>{skill.streak} Days</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hover Fill Effect */}
                    <div className="absolute inset-0 bg-acid translate-y-full md:group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Marquee for Tools */}
      <div className="w-full border-y border-concrete py-6 bg-concrete/5 overflow-hidden flex relative group">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[...tools, ...tools, ...tools].map((tool, idx) => (
            <div key={idx} className="flex items-center mx-8 font-syne text-2xl md:text-4xl uppercase font-bold text-chalk/20 hover:text-acid transition-colors cursor-default magnetic">
              {tool}
              <span className="mx-8 text-acid/50 text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
