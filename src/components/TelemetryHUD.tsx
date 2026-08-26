"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function TelemetryHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Hide on touch devices
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
    }
  }, []);

  if (isTouch) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[9990] pointer-events-none flex flex-col items-end gap-2 font-mono text-[10px] uppercase tracking-widest text-acid mix-blend-difference opacity-70">
      <div className="flex items-center gap-2">
        <span className="text-chalk/50">SYS.LOC //</span>
        <span className="w-24 text-right">
          X:{mousePos.x.toString().padStart(4, "0")} Y:{mousePos.y.toString().padStart(4, "0")}
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-chalk/50">SCROLL //</span>
        <div className="w-24 h-[2px] bg-concrete relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 bottom-0 bg-acid" 
            style={{ width: "100%", scaleX, transformOrigin: "0%" }}
          />
        </div>
      </div>
    </div>
  );
}
