"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, VolumeX, Radio } from "lucide-react";

export default function TechnologyPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">
            Acoustic perfection,<br/> mathematically proven.
          </h1>
          <p className="text-xl text-white/40 font-light leading-relaxed">
            Our proprietary spatial modeling processes millions of audio points per second to deliver an expanding soundstage that defies physical limitations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-12 rounded-[2.5rem] flex flex-col justify-center border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110">
               <Cpu className="w-32 h-32 text-blue-500" />
            </div>
            <h3 className="text-3xl font-bold mb-4 z-10 relative">Quantum DAC Engine</h3>
            <p className="text-white/50 leading-relaxed z-10 relative">
              The heart of VeloceCart Audio. Our custom silicon DAC decodes audio at 32-bit/384kHz, ensuring zero artifacting and absolute purity from the digital source to your analog driver.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-12 rounded-[2.5rem] flex flex-col justify-center border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110">
               <VolumeX className="w-32 h-32 text-emerald-500" />
            </div>
            <h3 className="text-3xl font-bold mb-4 z-10 relative">Adaptive Isolation Phase</h3>
            <p className="text-white/50 leading-relaxed z-10 relative">
              Using a six-microphone array reading external ambiance 1,000 times a second, VeloceCart generates an inverse acoustic footprint that completely nullifies ambient reality.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
