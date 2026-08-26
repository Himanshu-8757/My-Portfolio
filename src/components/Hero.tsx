"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ThreeCanvas from "./ThreeCanvas";

export default function Hero() {
  const fullTitle = "HI, I'M HIMANSHU KUMAR";
  const [displayedTitle, setDisplayedTitle] = useState("");

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      if (currentIndex < fullTitle.length) {
        currentText += fullTitle[currentIndex];
        setDisplayedTitle(currentText);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col justify-center px-4 md:px-8 max-w-[100vw] overflow-hidden">
      <ThreeCanvas />

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-40 md:pt-48 flex flex-col items-start">
        <div className="mb-6 flex flex-col gap-2 text-meta text-acid/80">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            [SYSTEM_STATUS: ONLINE]
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            1ST YEAR B.TECH CSE (CORE) STUDENT AT FUTURE INSTITUTE OF ENGINEERING AND MANAGEMENT
          </motion.div>
        </div>

        <h1 className="heading-massive flex -ml-1 md:-ml-2 mix-blend-difference z-20 pointer-events-none mt-2 min-h-[1em] max-w-4xl leading-[1.1]">
          <span>{displayedTitle}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="inline-block w-4 md:w-8 h-[0.8em] bg-acid ml-2 mt-auto mb-2"
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-6"
        >
          <a
            href="#work"
            className="magnetic group relative px-8 py-4 bg-transparent border border-concrete hover:border-acid transition-colors overflow-hidden font-mono uppercase text-sm tracking-widest"
          >
            <div className="absolute inset-0 bg-acid translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            <span className="relative z-10 group-hover:text-obsidian transition-colors duration-500">
              Explore Work
            </span>
          </a>
          
          <a
            href="#contact"
            className="magnetic group relative px-8 py-4 bg-chalk text-obsidian overflow-hidden font-mono uppercase text-sm tracking-widest"
          >
            <div className="absolute inset-0 bg-acid translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            <span className="relative z-10 group-hover:text-obsidian transition-colors duration-500">
              Get in Touch
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-4 text-meta z-10 hidden md:flex"
      >
        <div className="tracking-[0.2em]" style={{ writingMode: 'vertical-rl' }}>SCROLL</div>
        <div className="w-[1px] h-16 bg-concrete relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-acid"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
