"use client";

import { motion } from "framer-motion";
import SectionReveal from "../SectionReveal";
import Image from "next/image";
import { Cpu, Wifi, Shield, Server } from "lucide-react";

const HARDWARE_CATALOG = [
  {
    id: "Air Node Pro",
    class: "Monitor Node",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
    specs: ["Solar Autonomy: 14 Days", "Eco-friendly Aluminum Base", "Low-Energy Telemetry"],
  },
  {
    id: "Sensor Array V2",
    class: "Laser Sensor",
    img: "https://images.unsplash.com/photo-1618424181497-157f25b6ce54?q=80&w=2670&auto=format&fit=crop",
    specs: ["Micro-particulate Detection", "Auto-Calibration Engine", "Sustainable Lifecycle"],
  },
  {
    id: "Integration Hub",
    class: "Circuit Platform",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
    specs: ["Open Protocol Support", "Minimal Power Draw", "Compact Form Factor"],
  }
];

export default function SolutionsTabs() {
  return (
    <section className="py-24 bg-background relative z-10 overflow-hidden">
      
      {/* Soft Wave Divider Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[calc(149%)] h-[40px] md:h-[60px] fill-card">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12 relative z-10 pb-16">
        
        {/* Header */}
        <div className="flex flex-col items-center justify-center gap-4 text-center pb-8 border-b border-black/5">
          <SectionReveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
              Precision <span className="text-primary italic font-light">Hardware.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
             <p className="text-muted font-light max-w-2xl mx-auto">
               Built for extreme longevity and uncompromising accuracy, our proprietary sensor ecosystems seamlessly blend into both urban and natural landscapes.
             </p>
          </SectionReveal>
        </div>

        {/* Clean Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {HARDWARE_CATALOG.map((item, idx) => (
            <SectionReveal key={item.id} delay={idx * 0.1}>
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-neu flex flex-col group h-full border border-black/5">
                
                {/* Main Visual */}
                <div className="relative h-64 w-full bg-card overflow-hidden rounded-b-[2rem]">
                  <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.8, ease: "easeOut" }} className="w-full h-full">
                    <Image 
                      src={item.img} 
                      alt={item.id} 
                      fill 
                      className="object-cover opacity-90 transition-all duration-500"
                    />
                  </motion.div>
                </div>

                {/* Content Footer */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex flex-col mb-6">
                    <span className="font-sans text-primary text-[10px] uppercase font-bold tracking-widest mb-1">{item.class}</span>
                    <h3 className="font-heading text-2xl font-bold text-foreground">{item.id}</h3>
                  </div>

                  <ul className="flex flex-col gap-3 mt-auto">
                    {item.specs.map((spec, i) => (
                      <li key={i} className="font-sans text-sm text-muted flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Soft Features Line */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {[
            { icon: Cpu, t: "Proprietary Architecture" },
            { icon: Wifi, t: "Encrypted Telemetry" },
            { icon: Shield, t: "Weatherproof Design" },
            { icon: Server, t: "Edge Intelligence" }
          ].map((feat, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 flex items-center gap-4 group hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-black/5 text-left">
              <div className="bg-white p-3 rounded-full text-primary shadow-sm group-hover:scale-110 transition-transform">
                <feat.icon size={20} />
              </div>
              <span className="font-sans text-sm font-semibold text-foreground">{feat.t}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
