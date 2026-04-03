"use client";

import { motion } from "framer-motion";
import { Sparkles, MessageSquare, Send } from "lucide-react";

export default function StylingAssistant() {
  return (
    <section className="py-20 w-full relative z-10 px-6">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {/* Main Bento Box - AI Chat */}
          <div className="md:col-span-2 glass-panel rounded-[2rem] p-8 flex flex-col h-[400px] border border-white/10 relative overflow-hidden bg-white/[0.02]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl">Veloce AI Stylist</h3>
                <p className="text-sm text-white/50">Powered by advanced embeddings & vector search</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              <div className="bg-white/5 p-4 rounded-2xl rounded-tl-sm self-start max-w-[80%] border border-white/5">
                <p className="text-sm">Hi! I'm your personal Veloce AI Stylist. Looking for the perfect audiophile setup for your home office?</p>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 rounded-2xl rounded-tr-sm self-end max-w-[80%] ml-auto shadow-lg">
                <p className="text-sm">Yes! I need something with great active noise cancellation and a DAC for later.</p>
              </div>
            </div>

            <div className="mt-4 relative">
              <input type="text" placeholder="Type your prompt..." className="w-full bg-black/50 border border-white/10 rounded-full py-3 pl-5 pr-12 text-sm focus:outline-none focus:border-blue-500/50 transition-colors" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-black rounded-full hover:bg-white/90">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Secondary Bento Boxes */}
          <div className="flex flex-col gap-6">
            <div className="glass-panel rounded-[2rem] p-6 flex-1 border border-white/10 flex flex-col justify-center items-center text-center group hover:bg-white/[0.05] transition-colors cursor-pointer">
              <MessageSquare className="w-8 h-8 text-white/40 group-hover:text-white transition-colors mb-4" />
              <h4 className="font-bold mb-2">Saved Configurations</h4>
              <p className="text-xs text-white/50">Access your previously generated setups stored via Redis queues.</p>
            </div>
            
            <div className="glass-panel rounded-[2rem] p-6 flex-1 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 flex flex-col justify-end">
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">New Feature</span>
              <h4 className="font-bold mb-1">Vector Search</h4>
              <p className="text-xs text-white/50 leading-relaxed">Instantly retrieve semantic product matches using high-dimensional embeddings.</p>
            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
