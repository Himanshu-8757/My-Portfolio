// src/components/Cursor.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function Cursor() {
  const [isMobile, setIsMobile] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  // Extremely responsive spring physics for zero-latency feel
  const springX = useSpring(-100, { stiffness: 1500, damping: 40, mass: 0.05 });
  const springY = useSpring(-100, { stiffness: 1500, damping: 40, mass: 0.05 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    if (window.innerWidth <= 768 || 'ontouchstart' in window) {
      return () => window.removeEventListener("resize", checkMobile);
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [springX, springY]);

  if (isMobile) return null;

  return (
    <>
      {/* Central Crisp Neon Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[100] mix-blend-difference bg-acid"
        style={{
          transform: `translate3d(${mousePosition.x - 4}px, ${mousePosition.y - 4}px, 0)`,
          boxShadow: '0 0 10px 2px rgba(212, 255, 0, 0.8)',
        }}
      />
      
      {/* Outer Neon Glow Ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-acid rounded-full pointer-events-none z-[99] mix-blend-difference bg-transparent"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: '0 0 15px 1px rgba(212, 255, 0, 0.6), inset 0 0 10px 1px rgba(212, 255, 0, 0.4)',
        }}
      />
    </>
  );
}
