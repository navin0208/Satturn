"use client";

import { motion } from "framer-motion";

export default function FloatingSphere() {
  return (
    <div className="relative w-72 h-72 md:w-[500px] md:h-[500px] flex items-center justify-center">
      {/* Outer Glow */}
      <motion.div
        className="absolute inset-0 bg-primary/20 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Sphere Base */}
      <motion.div
        className="relative w-3/4 h-3/4 bg-black rounded-full shadow-[inset_0_0_100px_rgba(31,143,95,0.4),0_0_50px_rgba(0,0,0,0.8)] border border-white/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        {/* SVG Texture / Grid inside sphere */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full opacity-30 text-primary mix-blend-screen"
          style={{ transform: "scale(1.1)" }}
        >
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>

        {/* Inner Highlight to give 3D spherical look */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-transparent to-white/10" />
      </motion.div>

      {/* Orbiting Elements */}
      <motion.div
        className="absolute w-full h-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute -top-4 left-1/2 w-4 h-4 bg-primary rounded-full shadow-glow" />
        <div className="absolute bottom-10 right-10 w-2 h-2 bg-white rounded-full shadow-glow" />
      </motion.div>
    </div>
  );
}
