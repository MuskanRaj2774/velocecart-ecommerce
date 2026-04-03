import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden w-full min-h-[80vh] flex items-center justify-center">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container relative z-10 px-6 mx-auto text-center max-w-4xl pt-20">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent transform transition-all duration-700 ease-out translate-y-0 opacity-100">
          The sound of <br /> tomorrow.
        </h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Experience transcendence with the world's most advanced spatial audio technology, designed for the purists.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="#featured" className="group relative inline-flex items-center justify-center px-8 py-4 font-medium transition-all duration-300 rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Explore Collection
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="#about" className="inline-flex items-center justify-center px-8 py-4 font-medium transition-all duration-300 rounded-full border border-white/10 hover:bg-white/5 text-white">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
