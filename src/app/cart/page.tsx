"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  return (
    <div className="pt-32 pb-32 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10"
        >
          <ShoppingBag className="w-12 h-12 text-white/30" />
        </motion.div>
        
        <h1 className="text-4xl md:text-5xl font-black mb-4">Your cart is empty.</h1>
        <p className="text-white/40 text-lg mb-10">
          The absolute frontier of high-fidelity audio awaits. Add some gear to your cart to experience sonic perfection.
        </p>
        
        <Link 
          href="/products" 
          className="inline-flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform"
        >
          Explore Catalogue <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
