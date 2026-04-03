import { getStoreData } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";

// Server component handling the full catalogue
export default async function ProductsCatalogue() {
  const data = await getStoreData();

  return (
    <div className="pt-32 pb-32 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-5xl font-black tracking-tight mb-4 text-white">Full Collection</h1>
          <p className="text-white/40 text-xl font-light">Explore every piece of the VeloceCart acoustic ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.products.map(product => (
            <Link href={`/product/${product.id}`} key={product.id} className="group glass-panel rounded-3xl overflow-hidden block border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
              <div className="p-8 bg-zinc-950 flex items-center justify-center h-[300px] relative">
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image src={product.image} alt={product.name} width={250} height={250} className="object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl z-10" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-white/40 text-sm line-clamp-2 md:h-10 mb-4">{product.description}</p>
                <div className="font-mono text-xl text-white font-bold tracking-tight">${product.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
