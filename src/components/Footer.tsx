import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-card py-24 px-6 md:px-12 border-t border-black/5 relative overflow-hidden">
      {/* Background soft organic glow decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-1/2 bg-mint/50 blur-[150px] pointer-events-none rounded-[100%]" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16 relative z-10">
        <div className="flex flex-col gap-6">
          <Link href="/" className="inline-block">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
              SATTURN<span className="text-primary text-[1.2em]">.</span>
            </h2>
          </Link>
          <p className="text-muted font-light max-w-sm leading-relaxed text-lg">
            Engineering the Future of Environmental Intelligence from Nashik, India.
          </p>
        </div>

        <div className="flex flex-wrap gap-16 md:gap-24">
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-foreground tracking-widest uppercase text-xs">Menu</h4>
            <Link href="/services" className="text-muted hover:text-primary transition-colors font-medium">Solutions</Link>
            <Link href="/projects" className="text-muted hover:text-primary transition-colors font-medium">Projects</Link>
            <Link href="/about" className="text-muted hover:text-primary transition-colors font-medium">About</Link>
          </div>
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-foreground tracking-widest uppercase text-xs">Connect</h4>
            <a href="#" className="flex items-center gap-1.5 text-muted hover:text-primary transition-colors font-medium group">
              LinkedIn <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="#" className="flex items-center gap-1.5 text-muted hover:text-primary transition-colors font-medium group">
              Twitter <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="#" className="flex items-center gap-1.5 text-muted hover:text-primary transition-colors font-medium group">
              Instagram <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-sm text-black/40 relative z-10 font-medium">
        <p>&copy; {new Date().getFullYear()} Satturn Systems. All rights reserved.</p>
        <div className="flex gap-8 mt-6 md:mt-0">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
