"use client";

import React, { createContext, useContext, useEffect, useState, useRef } from "react";

type AudioContextType = {
  isAudioEnabled: boolean;
  toggleAudio: () => void;
  playClick: () => void;
  playHover: () => void;
};

const AudioContext = createContext<AudioContextType>({
  isAudioEnabled: false,
  toggleAudio: () => {},
  playClick: () => {},
  playHover: () => {},
});

export const useAudio = () => useContext(AudioContext);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const isAudioEnabledRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Enable audio on first user interaction automatically
    const handleInteraction = () => {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      setIsAudioEnabled(true);
      isAudioEnabledRef.current = true;
      window.removeEventListener("click", handleInteraction);
    };
    
    // Only listen if not already enabled
    if (!isAudioEnabled) {
      window.addEventListener("click", handleInteraction);
    }
    
    return () => window.removeEventListener("click", handleInteraction);
  }, [isAudioEnabled]);

  const toggleAudio = () => {
    setIsAudioEnabled((prev) => {
      const nextState = !prev;
      isAudioEnabledRef.current = nextState;
      if (nextState) {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
      } else {
        if (audioCtxRef.current && audioCtxRef.current.state === "running") {
          audioCtxRef.current.suspend();
        }
      }
      return nextState;
    });
  };

  const playSound = (type: OscillatorType, frequency: number, duration: number, vol = 0.1) => {
    if (!isAudioEnabledRef.current || !audioCtxRef.current) return;
    
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    if (type === "square") {
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.1, ctx.currentTime + duration);
    }
    
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playClick = () => playSound("square", 400, 0.1, 0.05);
  const playHover = () => playSound("sine", 800, 0.05, 0.02);

  return (
    <AudioContext.Provider value={{ isAudioEnabled, toggleAudio, playClick, playHover }}>
      {children}
    </AudioContext.Provider>
  );
};
