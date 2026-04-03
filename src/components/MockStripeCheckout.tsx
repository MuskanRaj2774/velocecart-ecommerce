"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, CheckCircle2, Lock, X, RefreshCw } from "lucide-react";

export default function MockStripeCheckout({ 
  productName, 
  price,
  onClose
}: { 
  productName: string;
  price: number;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  const handlePayment = () => {
    setStatus("processing");
    setTimeout(() => setStatus("success"), 2500); // Simulate API latency
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      >
        <motion.div 
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="bg-white text-black rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative"
        >
          {status !== 'success' && (
            <button onClick={onClose} className="absolute top-4 right-4 text-black/50 hover:text-black z-20">
              <X className="w-5 h-5"/>
            </button>
          )}

          {status === "success" ? (
             <div className="p-10 flex flex-col items-center text-center">
               <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 transition={{ type: "spring", bounce: 0.5 }}
               >
                 <CheckCircle2 className="w-20 h-20 text-emerald-500 mb-6" />
               </motion.div>
               <h3 className="text-2xl font-bold mb-2">Payment Successful</h3>
               <p className="text-black/60 mb-8 leading-relaxed">
                 Thank you for your purchase of {productName}. Your receipt has been sent via email.
               </p>
               <button onClick={onClose} className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-black/90 transition-colors">
                 Return to Store
               </button>
             </div>
          ) : (
            <>
              <div className="bg-zinc-100 p-6 border-b border-zinc-200">
                <div className="flex items-center gap-2 text-blue-600 mb-2 font-semibold">
                  <CreditCard className="w-5 h-5" />
                  <span>Stripe Test Environment</span>
                </div>
                <h3 className="font-bold text-xl mb-1">{productName}</h3>
                <p className="text-3xl font-black">${price.toFixed(2)}</p>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Email</label>
                  <input type="email" defaultValue="customer@example.com" className="w-full border border-zinc-300 rounded-lg py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Card Information</label>
                  <div className="border border-zinc-300 rounded-lg overflow-hidden">
                    <input type="text" defaultValue="4242 4242 4242 4242" className="w-full border-b border-zinc-300 py-2.5 px-3 focus:outline-none placeholder-zinc-400" />
                    <div className="grid grid-cols-2">
                       <input type="text" defaultValue="12/28" className="w-full border-r border-zinc-300 py-2.5 px-3 focus:outline-none placeholder-zinc-400" />
                       <input type="text" defaultValue="123" className="w-full py-2.5 px-3 focus:outline-none placeholder-zinc-400" />
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={handlePayment}
                  disabled={status === 'processing'}
                  className="w-full bg-blue-600 text-white rounded-lg py-3 mt-4 font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  {status === 'processing' ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Lock className="w-4 h-4" /> }
                  {status === 'processing' ? "Processing..." : `Pay $${price.toFixed(2)}`}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
