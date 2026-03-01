"use client";

import SectionReveal from "../SectionReveal";
import NeumorphicCard from "../NeumorphicCard";
import { Activity, Droplets, Wind, Cpu, BarChart } from "lucide-react";
import { motion } from "framer-motion";

const SOLUTIONS = [
  {
    icon: <Wind size={32} className="text-primary mb-4" />,
    title: "Air Quality Matrix",
    description: "Multi-parameter sensors detecting PM2.5, PM10, CO2, and VOCs with aerospace-grade precision.",
  },
  {
    icon: <Droplets size={32} className="text-primary mb-4" />,
    title: "Hydro Intelligence",
    description: "Continuous water quality monitoring for industrial effluents and municipal supply safety.",
  },
  {
    icon: <Activity size={32} className="text-primary mb-4" />,
    title: "Emission Control",
    description: "Stack emission tracking mechanisms integrated with predictive AI for regulatory compliance.",
  },
  {
    icon: <Cpu size={32} className="text-primary mb-4" />,
    title: "Smart IoT Sensors",
    description: "Ultra-low power remote sensors with autonomous mesh networking capabilities.",
  },
  {
    icon: <BarChart size={32} className="text-primary mb-4" />,
    title: "Real-time Analytics",
    description: "Cloud-native dashboards rendering complex environmental datasets into actionable intelligence.",
  },
];

export default function SolutionsGrid() {
  return (
    <section className="relative w-full py-32 px-6 md:px-12 bg-black/50 z-10">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <SectionReveal>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-lg">
              Precision Sensing <br/>
              <span className="text-primary text-glow">Architecture</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2} direction="left">
            <p className="text-gray-400 max-w-sm">
              Modular hardware ecosystems engineered to survive harsh industrial environments while delivering sub-millisecond data feeds.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {SOLUTIONS.map((sol, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <NeumorphicCard glowOnHover className="h-full group cursor-default">
                <motion.div
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8, ease: "anticipate" }}
                  className="w-16 h-16 rounded-full glass flex items-center justify-center shadow-neu mb-6 bg-black/40 border border-white/5"
                >
                  {sol.icon}
                </motion.div>
                <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                  {sol.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {sol.description}
                </p>
              </NeumorphicCard>
            </SectionReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
