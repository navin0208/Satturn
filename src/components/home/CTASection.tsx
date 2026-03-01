"use client";

import SectionReveal from "../SectionReveal";
import MagneticButton from "../MagneticButton";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import Image from "next/image";

export default function CTASection() {
  return (
    <section className="relative w-full py-40 px-6 overflow-hidden flex items-center justify-center bg-card">
      
      {/* High-quality Photographic Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2775&auto=format&fit=crop"
          alt="Sustainable clean environment"
          fill
          className="object-cover opacity-80"
        />
        {/* Soft elegant gradient to merge cleanly with the section and frame the text box */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-card/50 to-white/90" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-4xl bg-white/80 backdrop-blur-xl p-12 md:p-24 rounded-[3rem] border border-black/5 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
         <SectionReveal>
           <h3 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Start the Deployment</h3>
           <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-foreground">
             Deploy the <span className="text-primary font-light italic">Future.</span>
           </h2>
         </SectionReveal>
         
         <SectionReveal delay={0.2}>
           <p className="text-xl text-muted max-w-2xl font-light leading-relaxed">
             Join the global network of industries and municipalities trusting SATTURN for high-accuracy, real-time environmental intelligence.
           </p>
         </SectionReveal>

         <SectionReveal delay={0.4}>
           <MagneticButton>
             <Link
               href="/contact"
               className="mt-8 flex items-center justify-center gap-3 px-12 py-6 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
             >
               Initiate Contact <ArrowRight size={20} />
             </Link>
           </MagneticButton>
         </SectionReveal>
      </div>

    </section>
  );
}
