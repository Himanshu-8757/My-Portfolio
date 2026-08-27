"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Trophy, Code, Star, GitMerge } from "lucide-react";
import { OrnateCorner } from "./OrnateCorner";

function Counter({ from, to, suffix = "", duration = 2 }: { from: number, to: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(from, { damping: 50, stiffness: 100, duration: duration * 1000 });
  const display = useTransform(spring, (current) => Math.round(current) + suffix);
  
  useEffect(() => {
    if (inView) {
      spring.set(to);
    }
  }, [inView, spring, to]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

const stats = [
  { label: "Problems Solved", value: 500, suffix: "+", icon: Code },
  { label: "Hackathon Finals", value: 2, suffix: "x", icon: Trophy },
  { label: "GitHub Stars", value: 120, suffix: "+", icon: Star },
  { label: "OS Commits", value: 85, suffix: "+", icon: GitMerge },
];

const timeline = [
  {
    year: "2026",
    title: "Started B.Tech CS at FIEM",
    desc: "Began formal education in Computer Science. Dived into C++ and Data Structures.",
  },
  {
    year: "2026",
    title: "1st Hackathon Win",
    desc: "Built a decentralized voting system at CampusHack. Won Best Freshman Hack.",
  },
  {
    year: "2026",
    title: "Codeforces Specialist",
    desc: "Crossed the 1400 rating threshold through consistent contest participation.",
  },
  {
    year: "2026",
    title: "Open Source Contributor",
    desc: "First merged PR in a major web framework ecosystem.",
  }
];

export default function Achievements() {
  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-concrete">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="heading-section">Proof of Work</h2>
        <div className="h-[1px] bg-concrete flex-grow hidden md:block"></div>
        <span className="text-meta">04 // MILESTONES</span>
      </div>

      {/* Stat Counters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center p-8 border-double border-4 border-concrete md:hover:border-acid active:border-acid md:hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] active:shadow-[0_0_30px_rgba(212,255,0,0.4)] transition-all duration-300 group relative overflow-hidden bg-obsidian">
            <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20" />
            <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-y-[-1]" />
            <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />

            <stat.icon className="w-6 h-6 text-concrete mb-4 md:group-hover:text-obsidian group-active:text-obsidian transition-colors relative z-20" />
            <div className="font-syne font-bold text-4xl md:text-5xl text-chalk md:group-hover:text-obsidian group-active:text-obsidian transition-colors relative z-20">
              <Counter from={0} to={stat.value} suffix={stat.suffix} />
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-chalk/50 md:group-hover:text-obsidian group-active:text-obsidian mt-2 transition-colors text-center relative z-20">
              {stat.label}
            </div>
            <div className="absolute inset-0 bg-acid translate-y-full md:group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-concrete -translate-x-1/2 hidden md:block"></div>
        <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-concrete md:hidden"></div>

        <div className="flex flex-col gap-12 md:gap-24">
          {timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row items-start ${idx % 2 === 0 ? "md:flex-row-reverse" : ""} relative`}
            >
              {/* Center Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-acid -translate-x-[5px] md:-translate-x-1/2 mt-2 hidden md:block rounded-none rotate-45 border border-obsidian ring-4 ring-obsidian"></div>
              
              <div className="md:w-1/2 flex flex-col px-12 md:px-16 relative z-20">
                <span className="font-mono text-acid text-sm mb-2">{item.year}</span>
                <h3 className="font-syne font-bold text-2xl uppercase mb-3 text-chalk">{item.title}</h3>
                <p className="font-sans text-chalk/70 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
