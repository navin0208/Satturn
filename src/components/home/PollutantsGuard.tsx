"use client";

import { motion } from "framer-motion";
import SectionReveal from "../SectionReveal";

const THREAT_MATRIX = [
  { name: "PM 2.5", desc: "Fine Particulate Matter", level: "Critical", color: "text-red-500", bg: "bg-red-500" },
  { name: "NO2", desc: "Nitrogen Dioxide", level: "High", color: "text-orange-500", bg: "bg-orange-500" },
  { name: "SO2", desc: "Sulfur Dioxide", level: "Elevated", color: "text-yellow-600", bg: "bg-yellow-500" },
  { name: "O3", desc: "Ground-level Ozone", level: "Moderate", color: "text-yellow-600", bg: "bg-yellow-500" },
  { name: "CO", desc: "Carbon Monoxide", level: "High", color: "text-orange-500", bg: "bg-orange-500" },
  { name: "VOC", desc: "Volatile Organic Compounds", level: "Critical", color: "text-red-500", bg: "bg-red-500" },
];

export default function PollutantsGuard() {
  return (
    <section className="relative w-full py-24 bg-card overflow-hidden">
      
      {/* Top curved divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[calc(149%)] h-[40px] md:h-[60px] fill-background transform rotate-180">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full mt-12 md:mt-20 relative z-10">
        
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-center md:text-left">
          <SectionReveal className="w-full md:w-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-4">
              Comprehensive <span className="text-primary italic font-light">Analysis</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-muted max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
              We monitor a broad spectrum of atmospheric elements to ensure the safety and compliance of urban and industrial environments.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {THREAT_MATRIX.map((item, i) => (
            <SectionReveal key={item.name} delay={i * 0.1}>
              <div className="bg-white rounded-3xl p-8 h-full flex flex-col justify-between shadow-neu group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden border border-black/5">
                <div className="relative z-10 flex flex-col gap-6">
                  
                  <div className="flex justify-between items-start">
                    <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                    <div className="flex items-center gap-2 bg-card px-3 py-1 rounded-full">
                       <motion.div 
                         className={`w-2 h-2 ${item.bg} rounded-full`}
                         animate={{ opacity: [1, 0.4, 1] }} 
                         transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                       />
                       <span className={`text-[10px] uppercase font-bold tracking-wider ${item.color}`}>
                         {item.level}
                       </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span className="font-sans text-xs uppercase text-muted font-semibold tracking-wider">Classification</span>
                    <span className="font-sans text-base text-foreground bg-mint/50 py-2 px-4 rounded-xl inline-block border border-primary/10">
                      {item.desc}
                    </span>
                  </div>
                </div>
                
                {/* Soft ambient hover glow */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />
              </div>
            </SectionReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
