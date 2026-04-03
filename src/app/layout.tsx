import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Headphones } from "lucide-react";

export const metadata: Metadata = {
  title: "Resonance | Headless Audio Store",
  description: "Next-generation sonic excellence. Headless E-commerce built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-white selection:text-black min-h-screen flex flex-col">
        {/* Navigation Bar */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-white/5">
          <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Resonance.</span>
            </Link>
            
            <nav className="hidden md:flex gap-8 text-sm font-medium text-white/70">
              <Link href="#" className="hover:text-white transition-colors">Products</Link>
              <Link href="#" className="hover:text-white transition-colors">Technology</Link>
              <Link href="#" className="hover:text-white transition-colors">Support</Link>
            </nav>
            
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium hover:text-white/70 transition-colors">
                Cart (0)
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 mt-20">
          {children}
        </div>
      </body>
    </html>
  );
}
