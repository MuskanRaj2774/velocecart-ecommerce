"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/db";
import { motion } from "framer-motion";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section id="featured" className="py-32 w-full relative z-10">
      <div className="container px-6 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex justify-between items-end mb-20"
        >
          <div>
            <h2 className="text-5xl font-black tracking-tight mb-4 gradient-text">Featured Excellence</h2>
            <p className="text-xl text-white/50 font-light">Discover our flagship audio equipment.</p>
          </div>
          <Link href="/products" className="text-sm uppercase tracking-widest font-semibold hover:text-white/70 transition-colors border-b border-white/20 pb-1">
            View All Series
          </Link>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link href={`/product/${product.id}`} className="group relative block rounded-[2.5rem] overflow-hidden glass-panel transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_20px_80px_-20px_rgba(255,255,255,0.15)] hover:border-white/20">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative h-[500px] w-full flex items-center justify-center p-12 bg-white/[0.01]">
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    width={450}
                    height={450}
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-[1s] ease-out select-none"
                  />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-10 z-20 transform transition-transform duration-500">
                  <div className="flex justify-between items-end">
                    <div className="pr-4">
                      <h3 className="text-3xl font-bold mb-3 tracking-tight">{product.name}</h3>
                      <p className="text-white/50 font-light line-clamp-2 leading-relaxed">{product.description}</p>
                    </div>
                    <div className="text-2xl font-bold tracking-tight bg-white text-black px-4 py-2 rounded-2xl group-hover:scale-110 transition-transform">
                      ${product.price}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
