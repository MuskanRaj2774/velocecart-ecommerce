"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer } from "lucide-react";

// For global sync simulation, we set a target 2 hours from when the component first mounts,
// but in a real app, this value would come from your real-time DB or WebSocket payload.
const INITIAL_TARGET = new Date().getTime() + 2 * 60 * 60 * 1000 + 45 * 60 * 1000; 

function FlipDigit({ digit }: { digit: string }) {
  return (
    <div className="relative w-10 md:w-16 h-14 md:h-20 bg-white/10 rounded-lg overflow-hidden flex items-center justify-center border border-white/20 shadow-inner">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={digit}
          initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute text-2xl md:text-5xl font-black tabular-nums tracking-tighter"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export default function SalesCountdown() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [targetTime] = useState(INITIAL_TARGET);

  useEffect(() => {
    const calcTime = () => Math.max(0, targetTime - new Date().getTime());
    setTimeLeft(calcTime());
    
    // Simulating Real-time Sync ticking
    const interval = setInterval(() => {
      setTimeLeft(calcTime());
    }, 1000);
    
    return () => clearInterval(interval);
  }, [targetTime]);

  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24).toString().padStart(2, "0");
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60).toString().padStart(2, "0");
  const seconds = Math.floor((timeLeft / 1000) % 60).toString().padStart(2, "0");

  return (
    <section className="w-full py-10 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="glass-panel border-red-500/30 bg-gradient-to-r from-red-900/40 via-black to-red-900/40 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_0_60px_rgba(220,38,38,0.15)]"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              <Timer className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl md:text-4xl font-black mb-1 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                Flash Drop Live
              </h3>
              <p className="text-white/60 font-medium">Global synchronization verified. Limited stock remaining.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4 font-mono">
            <div className="flex gap-1">
              <FlipDigit digit={hours[0]} />
              <FlipDigit digit={hours[1]} />
            </div>
            <span className="text-3xl md:text-5xl font-black text-white/30 animate-pulse">:</span>
            <div className="flex gap-1">
              <FlipDigit digit={minutes[0]} />
              <FlipDigit digit={minutes[1]} />
            </div>
            <span className="text-3xl md:text-5xl font-black text-white/30 animate-pulse">:</span>
            <div className="flex gap-1">
              <FlipDigit digit={seconds[0]} />
              <FlipDigit digit={seconds[1]} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
