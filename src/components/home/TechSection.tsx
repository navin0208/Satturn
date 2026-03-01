"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionReveal from "../SectionReveal";

export default function TechSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={containerRef} className="relative w-full py-40 overflow-hidden bg-[#0a0a0a] z-10 border-y border-white/5">
      
      {/* Animated Network Grid Background */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(#1f8f5f 1px, transparent 1px), linear-gradient(90deg, #1f8f5f 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Interactive Node Visual */}
        <div className="relative h-[500px] w-full flex items-center justify-center">
          <motion.div style={{ y: y1 }} className="absolute w-64 h-64 border border-primary/30 rounded-full animate-spin-slow" />
          <motion.div style={{ y: y2 }} className="absolute w-48 h-48 border border-white/10 rounded-full" />
          
          {/* Central Hub */}
          <div className="absolute w-24 h-24 bg-card rounded-full shadow-neu flex items-center justify-center border border-white/10 z-20">
            <div className="w-12 h-12 bg-primary rounded-full shadow-glow animate-pulse-slow" />
          </div>

          {/* Floating Nodes */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full bg-white shadow-glow opacity-60"
              animate={{
                x: [Math.cos(i) * 150, Math.cos(i) * 120, Math.cos(i) * 150],
                y: [Math.sin(i) * 150, Math.sin(i) * 120, Math.sin(i) * 150],
              }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          {/* Connective Lines (Visual Fake for Aesthetic) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="#1f8f5f" strokeWidth="1" />
             <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="#1f8f5f" strokeWidth="1" />
             <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="white" strokeWidth="0.5" />
             <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Right Text */}
        <div className="flex flex-col gap-6">
          <SectionReveal>
            <h3 className="text-secondary text-primary font-bold uppercase tracking-widest text-sm mb-2">Decentralized Intelligence</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight leading-tight">
              A Living Network of Data Nodes
            </h2>
          </SectionReveal>
          
          <SectionReveal delay={0.2}>
            <p className="text-gray-400 text-lg">
              Our sensors don&apos;t just record data; they communicate, adapt, and predict. Operating on proprietary low-latency mesh networks, every device contributes to a global nervous system of environmental awareness.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <div className="flex gap-12 mt-8 border-t border-white/10 pt-8">
               <div>
                  <div className="text-3xl font-heading font-bold text-white mb-1">99.9%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Uptime</div>
               </div>
               <div>
                  <div className="text-3xl font-heading font-bold text-white mb-1">{"<"}10ms</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Latency</div>
               </div>
            </div>
          </SectionReveal>
        </div>

      </div>
    </section>
  );
}
