import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/db";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section id="featured" className="py-32 w-full">
      <div className="container px-6 mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">Featured Excellence</h2>
            <p className="text-muted-foreground">Discover our flagship audio equipment.</p>
          </div>
          <Link href="/products" className="text-sm uppercase tracking-widest font-medium hover:text-white/70 transition-colors">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group relative block rounded-3xl overflow-hidden glass-panel transition-all duration-500 hover:scale-[1.02] hover:border-white/20 z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="relative h-[450px] w-full flex items-center justify-center p-12 bg-zinc-900/50">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  width={400}
                  height={400}
                  className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-700 select-none"
                />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-white/60 line-clamp-1">{product.description}</p>
                  </div>
                  <div className="text-xl font-medium tracking-wide">
                    ${product.price}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
