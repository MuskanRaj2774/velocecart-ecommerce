"use client";

import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero({ title, subtitle }: { title: string, subtitle: string }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: "blur(10px)" },
    visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.8 } }
  };

  return (
    <section className="relative overflow-hidden w-full min-h-[90vh] flex items-center justify-center">
      {/* Immersive animated background glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" 
      />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10 px-6 mx-auto text-center max-w-5xl pt-20"
      >
        <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-white/70">Next Gen Audio is Here</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-7xl md:text-9xl font-black tracking-tighter mb-8 gradient-text drop-shadow-2xl">
          {title || "The sound of tomorrow."}
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-white/50 mb-14 max-w-3xl mx-auto font-light leading-relaxed">
          {subtitle}
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="#featured" className="group relative inline-flex items-center justify-center px-10 py-5 font-semibold text-lg transition-all duration-500 rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
            Explore Collection
            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
          <Link href="#about" className="group flex items-center justify-center px-10 py-5 font-semibold text-lg transition-all duration-300 rounded-full border border-white/20 hover:bg-white/10 text-white backdrop-blur-sm">
            <Play className="w-5 h-5 mr-3 group-hover:text-blue-400 transition-colors" />
            Watch Film
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
