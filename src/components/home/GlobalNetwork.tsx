"use client";

import { motion } from "framer-motion";
import SectionReveal from "../SectionReveal";

export default function GlobalNetwork() {
  return (
    <section className="relative w-full py-24 md:py-32 bg-card z-10 overflow-hidden">
      {/* Soft Wave Divider Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[calc(149%)] h-[40px] md:h-[60px] fill-background transform rotate-180">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Organic blob background element */}
      <div className="absolute -right-64 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mint/50 mix-blend-multiply blur-[100px] rounded-[100%] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col gap-16 mt-12 md:mt-20">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-primary/10 pb-8">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-4">
               <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#2e7d5b]" />
               <span className="font-sans text-xs tracking-wider text-primary font-bold">Global Presence</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
              A Network You <br className="hidden md:block"/> Can Breathe In.
            </h2>
          </SectionReveal>
          
          <SectionReveal delay={0.2} className="md:max-w-sm">
            <p className="font-sans text-sm text-muted mb-4 font-light leading-relaxed">
              Serving communities and enterprises globally. Over 4,000 active nodes ingesting complex air models to ensure cleaner operational environments.
            </p>
          </SectionReveal>
        </div>

        {/* Soft UI Data visualization */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SectionReveal delay={0.1} className="w-full">
            <div className="bg-white rounded-[2rem] p-8 flex flex-col justify-between gap-8 h-full shadow-neu group hover:-translate-y-1 transition-transform duration-300">
              <div className="font-sans text-[10px] text-primary tracking-widest uppercase flex justify-between font-bold">
                <span>Region 01</span>
                <span>Online</span>
              </div>
              <div>
                <div className="text-6xl font-heading font-bold text-foreground mb-2">1.2K</div>
                <div className="text-sm font-semibold text-muted">Urban Nodes</div>
              </div>
              <div className="h-1.5 w-full bg-card rounded-full overflow-hidden">
                <motion.div className="h-full bg-primary/80 rounded-full" initial={{ width: "0%" }} whileInView={{ width: "85%" }} transition={{ duration: 1.5, ease: "easeOut" }} />
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2} className="w-full">
            <div className="bg-white rounded-[2rem] p-8 flex flex-col justify-between gap-8 h-full shadow-neu group hover:-translate-y-1 transition-transform duration-300">
              <div className="font-sans text-[10px] text-primary tracking-widest uppercase flex justify-between font-bold">
                <span>Region 02</span>
                <span>Online</span>
              </div>
              <div>
                <div className="text-6xl font-heading font-bold text-foreground mb-2">850</div>
                <div className="text-sm font-semibold text-muted">Industrial Zones</div>
              </div>
              <div className="h-1.5 w-full bg-card rounded-full overflow-hidden">
                <motion.div className="h-full bg-primary/80 rounded-full" initial={{ width: "0%" }} whileInView={{ width: "65%" }} transition={{ duration: 1.5, ease: "easeOut" }} />
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.3} className="w-full lg:col-span-2">
            <div className="bg-mint/40 rounded-[2rem] p-8 flex flex-col md:flex-row justify-between h-full gap-8 border border-white/60 relative overflow-hidden">
               <div className="relative z-10 flex flex-col justify-between max-w-sm">
                 <div className="font-sans text-[10px] text-primary tracking-widest uppercase font-bold mb-4">Live Analytics</div>
                 <div className="font-sans text-sm text-foreground/80 font-medium leading-relaxed">
                   Ingesting millions of telemetry points per minute across our global mesh network. Built for scale, clarity, and precision.
                 </div>
               </div>
               
               {/* Soft organic waveform */}
               <div className="w-full md:w-1/2 flex items-center justify-center relative z-10">
                 <div className="flex items-end gap-1.5 h-20">
                   {[...Array(16)].map((_, i) => (
                     <motion.div 
                       key={i} 
                       className="w-2.5 bg-primary/40 rounded-t-full" 
                       animate={{ height: ["20%", `${Math.random() * 80 + 20}%`, "20%"] }}
                       transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut" }}
                     />
                   ))}
                 </div>
               </div>
               
               {/* Decorative subtle ring */}
               <div className="absolute top-[-50%] right-[-10%] w-[300px] h-[300px] border border-primary/10 rounded-full pointer-events-none" />
            </div>
          </SectionReveal>
        </div>

      </div>
    </section>
  );
}
