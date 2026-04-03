import { getProductById } from "@/lib/db";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ProductAdminOverlay from "@/components/ProductAdminOverlay";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const product = await getProductById(id);
  
  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen py-24 relative">
      <div className="container px-6 mx-auto">
        <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-white transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Store
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Gallery */}
          <div className="relative h-[600px] rounded-[3rem] glass-panel flex items-center justify-center p-12 overflow-hidden group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 rounded-full blur-[100px]" />
            <Image 
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              className="object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.4)] group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Product Details */}
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wide mb-6">
              In Stock
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">{product.name}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>
            
            <div className="flex items-end gap-4 mb-10">
              <span className="text-5xl font-medium tracking-tight">${product.price.toFixed(2)}</span>
            </div>
            
            <button className="w-full sm:w-auto px-12 py-5 rounded-full bg-white text-black font-semibold text-lg hover:bg-white/90 hover:scale-105 transition-all duration-300">
              Add to Cart
            </button>
            
            <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-white/80 mb-2">Free Delivery</h4>
                <p className="text-sm text-white/40">Within 2-3 business days.</p>
              </div>
              <div>
                <h4 className="font-semibold text-white/80 mb-2">2 Year Warranty</h4>
                <p className="text-sm text-white/40">Comprehensive coverage.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Admin Panel to showcase ISR */}
      <ProductAdminOverlay productId={product.id} currentPrice={product.price} />
    </main>
  );
}
