"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import MagneticButton from "../MagneticButton";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Layer 1: Background scaling
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  // Layer 4: Foreground text moving up slower
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-background z-10"
    >
      {/* LAYER 1: Background Image with Parallax */}
      <motion.div 
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 origin-center"
      >
        <Image 
          src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=2670&auto=format&fit=crop" 
          alt="Modern sustainable architecture and nature"
          fill
          priority
          className="object-cover object-center opacity-90 transition-opacity duration-1000"
        />
        {/* Soft elegant gradient to ensure text readability but keep image prominent */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-background/90" />
      </motion.div>

      {/* ATMOSPHERIC ENHANCEMENTS */}
      {/* Soft moving organic blob - reduced opacity to let image shine */}
      <motion.div 
        className="absolute inset-0 z-[1] bg-mint/20 mix-blend-multiply blur-[120px] pointer-events-none rounded-full top-[-20%] left-[-10%] w-[120%] h-[120%]"
        animate={{
          scale: [1, 1.02, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-background via-background/80 to-transparent z-[2]" />

      {/* LAYER 4: Foreground Text */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex flex-col items-center text-center px-6 mt-20 max-w-5xl"
      >
        {/* Top small label */}
        <div className="overflow-hidden mb-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="uppercase tracking-[0.2em] text-xs font-semibold text-primary/80 bg-mint/50 px-4 py-2 rounded-full border border-primary/10"
          >
            SATTURN — Environmental Intelligence
          </motion.div>
        </div>

        {/* Main Headline */}
        <div className="flex flex-col gap-2 mb-10">
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.5, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.1] tracking-tight text-foreground"
            >
              Monitoring
            </motion.h1>
          </div>
          <div className="overflow-hidden relative pb-6 flex flex-col items-center">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.5, delay: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70 relative"
            >
              Cities
            </motion.h1>
            {/* Elegant curved svg underline */}
            <motion.div 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 1.2, ease: "easeInOut" }}
              className="relative w-3/4 max-w-sm mt-2"
            >
              <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full text-primary/40 stroke-current">
                <motion.path 
                  d="M5 15Q100 0 195 15" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
                />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Sub text */}
        <div className="overflow-hidden mb-12">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted max-w-2xl font-light leading-relaxed"
          >
            Air. Water. Emissions. Data.
            <br />
            We measure the invisible to protect what matters.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6 shadow-sm"
        >
          <MagneticButton>
            <Link
              href="/about"
              className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              Discover How
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/services"
              className="px-8 py-4 text-foreground rounded-full font-semibold glass hover:bg-white transition-all duration-300"
            >
              Explore Solutions
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
