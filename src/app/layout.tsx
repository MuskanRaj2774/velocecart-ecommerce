import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Footer from "@/components/Footer";

// Use premium Outfit font
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "700", "900"] });

export const metadata: Metadata = {
  title: "VeloceCart | Headless Commerce",
  description: "B.Tech level Headless E-commerce with ISR and Bento Box Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.className} antialiased min-h-screen flex flex-col animated-gradient-bg selection:bg-white selection:text-black`}>
        {/* Navigation Bar */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/40 backdrop-blur-xl border-b border-white/5 transition-all duration-500">
          <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                <span className="font-black text-xl">V</span>
              </div>
              <span className="font-bold text-2xl tracking-tighter shadow-white drop-shadow-md text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">VeloceCart</span>
            </Link>
            
            <nav className="hidden md:flex gap-10 text-sm font-medium text-white/60">
              <Link href="/products" className="hover:text-white transition-colors py-2 relative group">
                Products
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/technology" className="hover:text-white transition-colors py-2 relative group">
                Technology
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/about" className="hover:text-white transition-colors py-2 relative group">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </nav>
            
            <div className="flex gap-4">
              <Link href="/cart" className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white hover:text-black transition-all text-sm font-semibold flex items-center gap-2 border border-white/5 shadow-lg backdrop-blur-md">
                Cart <span className="opacity-50">(0)</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="min-h-screen flex flex-col relative flex-1">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
