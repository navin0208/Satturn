"use client";

import SectionReveal from "../SectionReveal";
import MagneticButton from "../MagneticButton";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import Image from "next/image";

const PROJECTS = [
  {
    title: "Apex Refinery",
    category: "Emission Tracking System",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2670&auto=format&fit=crop",
  },
  {
    title: "Project Hydros",
    category: "Smart Water Grid",
    image: "https://images.unsplash.com/photo-1542317148-8b4bdcc61b36?q=80&w=2670&auto=format&fit=crop",
  },
  {
    title: "Aero Mesh NV",
    category: "City-wide Air Quality Network",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2670&auto=format&fit=crop",
  },
];

export default function ProjectShowcase() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="relative w-full py-32 px-6 md:px-12 bg-white z-10 border-t border-black/5">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-black/5 pb-8">
          <SectionReveal>
            <h3 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Case Studies</h3>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
              Engineering <br />
              <span className="text-muted font-light italic">Deployments.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <MagneticButton>
              <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-black/10 text-foreground font-semibold hover:bg-card hover:border-primary/30 transition-all duration-300">
                View All Case Studies <ArrowUpRight size={18} />
              </Link>
            </MagneticButton>
          </SectionReveal>
        </div>

        <motion.div
           style={{ scale, opacity }}
           className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
           {PROJECTS.map((proj, idx) => (
             <Link href={`/projects/${idx}`} key={idx} className="group relative w-full h-[500px] rounded-[2.5rem] overflow-hidden block shadow-neu border border-black/5">
               {/* High-quality Photographic Background */}
               <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                 <Image 
                   src={proj.image} 
                   alt={proj.title} 
                   fill 
                   className="object-cover"
                 />
               </div>
               
               {/* Overlay to ensure text readability */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:opacity-90 transition-opacity duration-500" />

               {/* Overlay Content */}
               <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-10">
                  <div className="text-xs font-bold tracking-widest uppercase text-white/90 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {proj.category}
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-white group-hover:text-mint transition-colors duration-300">
                    {proj.title}
                  </h3>
               </div>
               
               {/* Outline glow */}
               <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/40 rounded-[2.5rem] transition-colors duration-500 pointer-events-none" />
             </Link>
           ))}
        </motion.div>

      </div>
    </section>
  );
}
