"use client";

import { motion } from "framer-motion";
import SectionReveal from "../SectionReveal";
import MagneticButton from "../MagneticButton";
import Link from "next/link";
import { ArrowRight, BarChart3, Activity, Globe } from "lucide-react";

export default function DataPlatform() {
  return (
    <section className="relative w-full py-32 px-6 md:px-12 bg-background z-10 overflow-hidden">
      
      {/* Background soft glow for the dashboard illusion */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-mint/50 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-8">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/10 bg-mint text-xs font-semibold tracking-widest uppercase mb-4 text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#2e7d5b]" />
              SATTURN OS Dashboard
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-foreground">
              Visualize the <br /> <span className="text-primary italic font-light">Invisible.</span>
            </h2>
          </SectionReveal>
          
          <SectionReveal delay={0.2}>
            <p className="text-muted text-lg font-light leading-relaxed">
              Hardware is only half the equation. The SATTURN cloud platform translates millions of raw environmental data points into a powerful, real-time command center accessible from any device anywhere in the world.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <div className="flex flex-col gap-6 mt-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white border border-black/5 shadow-neu group hover:-translate-y-1 transition-transform">
                  <BarChart3 className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Historical Analytics</h4>
                  <p className="text-sm text-muted">Compare year-over-year trends with AI-driven predictive modeling.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white border border-black/5 shadow-neu group hover:-translate-y-1 transition-transform">
                  <Globe className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Global Live Map</h4>
                  <p className="text-sm text-muted">Track all deployed sensor nodes on an interactive planetary dashboard.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white border border-black/5 shadow-neu group hover:-translate-y-1 transition-transform">
                  <Activity className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Automated Alerts</h4>
                  <p className="text-sm text-muted">Instant SMS & Email triggers when pollution parameters exceed safety thresholds.</p>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.6}>
             <MagneticButton className="mt-8">
               <Link href="/services" className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                 Explore Dashboard Features <ArrowRight size={18} />
               </Link>
             </MagneticButton>
          </SectionReveal>
        </div>

        {/* Right: Clean UI Dashboard Visualizer */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <SectionReveal delay={0.4} direction="left" className="w-full h-full">
            <div className="relative w-full aspect-[4/3] bg-white rounded-3xl border border-black/5 shadow-neu overflow-hidden p-6 flex flex-col gap-6">
              
              {/* Fake UI Header */}
              <div className="flex items-center justify-between border-b border-black/5 pb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] font-sans tracking-widest text-muted uppercase font-bold">LIVE FEED • AQI SENSOR 04</div>
              </div>

              {/* Fake UI Body */}
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl border border-black/5 p-5 flex flex-col justify-between relative overflow-hidden group">
                   <div className="text-xs text-muted font-semibold uppercase tracking-wider">PM2.5 Level</div>
                   <div className="text-4xl font-heading font-bold text-foreground">12.4 <span className="text-sm text-primary font-sans">µg/m³</span></div>
                   {/* Soft mini graph */}
                   <svg className="absolute bottom-0 left-0 w-full h-12 opacity-20 text-primary group-hover:opacity-40 transition-opacity" viewBox="0 0 100 30" preserveAspectRatio="none">
                     <path d="M0,30 L0,20 Q10,25 20,15 T40,10 T60,20 T80,5 T100,10 L100,30 Z" fill="currentColor" />
                   </svg>
                </div>
                
                <div className="bg-card rounded-2xl border border-black/5 p-5 flex flex-col justify-between">
                   <div className="text-xs text-muted font-semibold uppercase tracking-wider">CO2 Concentration</div>
                   <div className="text-4xl font-heading font-bold text-foreground">412 <span className="text-sm text-yellow-600 font-sans">ppm</span></div>
                   <div className="w-full h-1.5 bg-background rounded-full mt-2 overflow-hidden shadow-inner">
                     <motion.div 
                       className="h-full bg-yellow-500 rounded-full" 
                       initial={{ width: "0%" }}
                       whileInView={{ width: "40%" }}
                       transition={{ duration: 1.5, ease: "easeOut" }}
                     />
                   </div>
                </div>
                
                <div className="col-span-2 bg-card rounded-2xl border border-black/5 p-5 flex flex-col relative overflow-hidden">
                   <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-4">Historical Air Quality Index (AQI)</div>
                   <svg className="w-full h-24 text-primary opacity-60 mix-blend-multiply" viewBox="0 0 200 50" preserveAspectRatio="none">
                     <motion.path 
                       d="M0,35 Q20,15 40,35 T80,35 T120,35 T160,35 T200,35" 
                       fill="none" 
                       stroke="currentColor" 
                       strokeWidth="3"
                       strokeLinecap="round"
                       animate={{ 
                         d: [
                           "M0,35 Q20,15 40,35 T80,35 T120,35 T160,35 T200,35",
                           "M0,35 Q20,45 40,35 T80,35 T120,35 T160,35 T200,35",
                           "M0,35 Q20,15 40,35 T80,35 T120,35 T160,35 T200,35"
                         ] 
                       }}
                       transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                     />
                     {/* Second softer wave for depth */}
                     <motion.path 
                       d="M0,25 Q20,5 40,25 T80,25 T120,25 T160,25 T200,25" 
                       fill="none" 
                       stroke="currentColor" 
                       strokeWidth="1.5"
                       className="opacity-40"
                       strokeLinecap="round"
                       animate={{ 
                         d: [
                           "M0,25 Q20,35 40,25 T80,25 T120,25 T160,25 T200,25",
                           "M0,25 Q20,5 40,25 T80,25 T120,25 T160,25 T200,25",
                           "M0,25 Q20,35 40,25 T80,25 T120,25 T160,25 T200,25"
                         ] 
                       }}
                       transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                     />
                   </svg>
                   <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-card to-transparent" />
                </div>
              </div>

            </div>
          </SectionReveal>
        </div>

      </div>
    </section>
  );
}
