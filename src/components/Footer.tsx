import Link from "next/link";
import { Globe, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 pt-20 pb-10 relative z-20 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center">
                <span className="font-black text-xl">V</span>
              </div>
              <span className="font-bold text-2xl tracking-tighter">VeloceCart.</span>
            </Link>
            <p className="text-white/40 max-w-sm text-sm leading-relaxed mb-6">
              Engineering the absolute frontier of high-fidelity spatial audio and architectural sound design. Handcrafted for the purists.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white hover:text-black transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white hover:text-black transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white hover:text-black transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Categories</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><Link href="/products" className="hover:text-amber-300 transition-colors">Headphones</Link></li>
              <li><Link href="/products" className="hover:text-amber-300 transition-colors">Wireless Earbuds</Link></li>
              <li><Link href="/products" className="hover:text-amber-300 transition-colors">Amplifiers & DACs</Link></li>
              <li><Link href="/products" className="hover:text-amber-300 transition-colors">Home Theater</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><Link href="/technology" className="hover:text-white transition-colors">Technology</Link></li>
              <li><Link href="/admin/builder" className="hover:text-white transition-colors flex items-center gap-1">Admin Panel <ArrowUpRight className="w-3 h-3"/></Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Support & Warranty</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
          <p>© {new Date().getFullYear()} VeloceCart. All structural design patents reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
