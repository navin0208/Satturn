"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";

const LINKS = [
  { name: "Solutions", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerWidth = useTransform(scrollY, [0, 100], ["100%", "90%"]);
  const headerY = useTransform(scrollY, [0, 100], [0, 16]);

  return (
    <>
      <motion.div
        style={{ y: headerY }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center mt-2 px-4 pointer-events-none"
      >
        <motion.header
          style={{ width: headerWidth }}
          className="flex items-center justify-between px-6 py-4 transition-all duration-500 max-w-7xl bg-white/70 backdrop-blur-lg border border-black/5 rounded-full pointer-events-auto shadow-sm"
        >
          <Link href="/" className="z-50 relative">
            <span className="font-heading font-bold text-xl tracking-wider text-foreground">
              SATTURN<span className="text-primary text-2xl">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => (
              <MagneticButton key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-muted hover:text-primary transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
                </Link>
              </MagneticButton>
            ))}
            <MagneticButton>
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                Get in touch
              </Link>
            </MagneticButton>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.header>
      </motion.div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: "-100%" }}
        className="fixed top-0 left-0 w-full h-screen bg-background/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden z-40 border-b border-black/5"
      >
        {LINKS.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-3xl font-heading font-medium text-foreground hover:text-primary transition-colors"
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setIsOpen(false)}
          className="px-10 py-4 rounded-full bg-foreground text-background font-semibold mt-4 shadow-lg hover:shadow-xl transition-shadow"
        >
          Get in touch
        </Link>
      </motion.div>
    </>
  );
}
