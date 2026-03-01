"use client";

import { motion } from "framer-motion";
import SectionReveal from "../SectionReveal";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const PRODUCTS = [
  {
    name: "Outdoor Arrays",
    desc: "Robust multi-sensor nodes built to withstand extreme industrial and weather conditions.",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2670&auto=format&fit=crop",
  },
  {
    name: "Indoor Sentinels",
    desc: "Sleek, wall-mounted air quality monitors for commercial offices, schools, and hospitals.",
    image: "https://images.unsplash.com/photo-1520699697851-3dc6e8810e20?q=80&w=2670&auto=format&fit=crop",
  },
  {
    name: "Wearable Elements",
    desc: "Discrete pocket monitors for personal exposure tracking and localized data mapping.",
    image: "https://images.unsplash.com/photo-1544716278-e513176f20b5?q=80&w=2574&auto=format&fit=crop",
  },
];

export default function ProductCategories() {
  return (
    <section className="w-full py-32 px-6 md:px-12 bg-background relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-8 border-b border-black/5">
          <SectionReveal>
            <h3 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Hardware Portfolio</h3>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-xl text-foreground">
              Precision <span className="text-primary italic font-light">Instruments.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-muted max-w-sm text-lg font-light leading-relaxed">
              From heavy industry stacks to commercial indoor spaces, our bespoke hardware ecosystems deliver uncompromised accuracy.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((prod, idx) => (
            <SectionReveal key={idx} delay={idx * 0.15}>
              <div className="group relative flex flex-col h-[550px] w-full bg-white rounded-3xl overflow-hidden border border-black/5 shadow-neu transition-all duration-500 hover:shadow-lg hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative h-2/3 w-full overflow-hidden rounded-b-[2rem]">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      className="object-cover transition-all duration-700"
                    />
                  </motion.div>
                </div>
                
                {/* Content */}
                <div className="p-8 h-1/3 flex flex-col justify-between bg-white relative z-20">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed font-light">
                      {prod.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm font-bold tracking-wider text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 cursor-pointer">
                    Explore Details <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
