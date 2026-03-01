"use client";

import SectionReveal from "../SectionReveal";
import MagneticButton from "../MagneticButton";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import Image from "next/image";

export default function AboutPreview() {
  return (
    <section className="relative w-full py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Visual: High-quality image asset */}
        <div className="w-full h-[500px] bg-card rounded-3xl shadow-neu relative overflow-hidden group">
          <Image 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop"
            alt="Mountains and clean environment"
            fill
            className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent mix-blend-multiply opacity-50" />
        </div>

        {/* Right Content */}
        <div className="flex flex-col gap-8">
          <SectionReveal>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
              Engineering <br/> <span className="text-primary font-light italic">sustainable</span> futures.
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="flex flex-col gap-4 text-muted text-lg font-light leading-relaxed">
              <p>
                Founded in Nashik, <strong className="text-foreground font-semibold">SATTURN</strong> is dedicated to delivering the world&apos;s most elegant, robust, and precise environmental monitoring systems.
              </p>
              <p>
                We merge thoughtful industrial design with advanced IoT intelligence, capturing the vital data needed to build cleaner, smarter, and more responsible cities.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <MagneticButton>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors uppercase tracking-widest text-sm font-semibold"
              >
                Discover Our Story <ArrowRight size={16} />
              </Link>
            </MagneticButton>
          </SectionReveal>
        </div>

      </div>
    </section>
  );
}
