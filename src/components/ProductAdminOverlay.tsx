"use client";

import { useState, useTransition } from "react";
import { simulateCMSPriceUpdate } from "@/app/actions";
import { Edit2, Save, RefreshCw } from "lucide-react";

export default function ProductAdminOverlay({ productId, currentPrice }: { productId: string, currentPrice: number }) {
  const [price, setPrice] = useState(currentPrice);
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(true);

  const handleSave = () => {
    startTransition(async () => {
      await simulateCMSPriceUpdate(productId, price);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-24 right-6 z-50 w-72 bg-black/90 backdrop-blur-xl border border-blue-500/30 p-5 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.15)] text-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-white flex items-center gap-2">
          CMS Admin Simulation
        </h3>
        <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
          ×
        </button>
      </div>
      
      <p className="text-white/50 mb-4 text-xs">
        Change the price here to simulate a Headless CMS webhook firing an ISR revalidation without rebuilding the site.
      </p>

      <div className="mb-4">
        <label className="block text-white/70 mb-1 text-xs uppercase tracking-wider">Price ($)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">$</span>
          <input 
            type="number" 
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-7 pr-3 text-white focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>
      
      <button 
        onClick={handleSave}
        disabled={isPending || price === currentPrice}
        className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {isPending ? "Revalidating Cache..." : "Update DB & Revalidate"}
      </button>
    </div>
  );
}
