"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionReveal from "../SectionReveal";
import Image from "next/image";

const INDUSTRIES = [
  {
    title: "Smart Cities",
    desc: "Deploying high-density PM networks for urban air quality indexing and traffic emission mapping.",
    img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2670&auto=format&fit=crop",
  },
  {
    title: "Heavy Processing & Refineries",
    desc: "Stack compliance tracking ensuring emissions stay well within EPA and global regulatory limits.",
    img: "https://images.unsplash.com/photo-1542382103348-73eb23c8a901?q=80&w=2485&auto=format&fit=crop",
  },
  {
    title: "Healthcare & Education",
    desc: "Indoor IAQ sensors maintaining pathogen-free, healthy breathing zones in sensitive commercial hubs.",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2653&auto=format&fit=crop",
  }
];

export default function Industries() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xOffset = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section ref={containerRef} className="py-32 bg-card overflow-hidden z-10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <SectionReveal>
          <h3 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Application Areas</h3>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-2xl text-foreground">
            Where Context Meets <span className="text-primary italic font-light">Action.</span>
          </h2>
        </SectionReveal>
      </div>

      {/* Horizontal Scroller */}
      <motion.div style={{ x: xOffset }} className="flex gap-8 px-6 md:px-12 pb-12 w-max cursor-grab active:cursor-grabbing">
        {INDUSTRIES.map((industry, i) => (
          <div key={i} className="relative w-[85vw] md:w-[600px] h-[450px] rounded-[2.5rem] overflow-hidden group shadow-neu border border-black/5">
            <Image 
              src={industry.img} 
              alt={industry.title} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90" 
            />
            {/* Elegant Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
            
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl font-heading font-bold text-white mb-3">{industry.title}</h3>
                <p className="text-white/80 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-light leading-relaxed">
                  {industry.desc}
                </p>
              </div>
            </div>
            
            {/* Soft Outline Glow on Hover */}
            <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-primary/30 rounded-[2.5rem] transition-colors duration-500 pointer-events-none shadow-[inset_0_0_50px_rgba(46,125,91,0)] group-hover:shadow-[inset_0_0_50px_rgba(46,125,91,0.15)]" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
