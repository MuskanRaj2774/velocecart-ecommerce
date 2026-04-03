"use client";

import { useState } from "react";
import MockStripeCheckout from "./MockStripeCheckout";

export default function CheckoutButton({ productName, price }: { productName: string, price: number }) {
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <>
      <button 
        onClick={() => setShowCheckout(true)}
        className="w-full sm:w-auto px-12 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
      >
        Buy Now
      </button>

      {showCheckout && (
        <MockStripeCheckout 
          productName={productName}
          price={price}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </>
  );
}
