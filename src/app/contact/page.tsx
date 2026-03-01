"use client";

import SectionReveal from "@/components/SectionReveal";
import NeumorphicCard from "@/components/NeumorphicCard";
import MagneticButton from "@/components/MagneticButton";

export default function ContactPage() {
  return (
    <div className="min-h-screen py-32 px-6 flex flex-col items-center justify-center max-w-7xl mx-auto bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full items-start">
        <div className="flex flex-col gap-8">
          <SectionReveal>
            <h3 className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Connect with us</h3>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground">
              Initiate <br/> <span className="text-primary italic font-light">Contact.</span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-xl text-muted max-w-md font-light leading-relaxed">
              Reach out to our engineering team in Nashik to discuss custom environmental intelligence deployments for your organization.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.4}>
            <div className="flex flex-col gap-2 mt-8">
               <div className="text-foreground font-bold tracking-wide">HQ Address</div>
               <div className="text-muted font-light">Satturn Systems Pvt Ltd.</div>
               <div className="text-muted font-light">Ambad Industrial Area</div>
               <div className="text-muted font-light">Nashik, Maharashtra, India</div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.2} direction="left">
          <NeumorphicCard className="w-full flex flex-col gap-6 p-8 md:p-12 relative overflow-hidden bg-white border border-black/5 shadow-neu rounded-[2.5rem]">
             {/* Soft Glow decor behind form */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-mint/40 blur-[80px] rounded-full pointer-events-none mix-blend-multiply" />
             
             <div className="flex flex-col gap-2 relative z-10">
               <label className="text-xs font-bold tracking-widest text-muted uppercase">Entity Name</label>
               <input type="text" className="w-full bg-card border border-black/5 rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/30 focus:bg-white transition-all duration-300 shadow-inner placeholder:text-muted/50" placeholder="e.g. Acme Corp" />
             </div>
             
             <div className="flex flex-col gap-2 relative z-10">
               <label className="text-xs font-bold tracking-widest text-muted uppercase">Comm Link (Email)</label>
               <input type="email" className="w-full bg-card border border-black/5 rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/30 focus:bg-white transition-all duration-300 shadow-inner placeholder:text-muted/50" placeholder="system@acme.com" />
             </div>

             <div className="flex flex-col gap-2 relative z-10">
               <label className="text-xs font-bold tracking-widest text-muted uppercase">Signal Data (Message)</label>
               <textarea rows={4} className="w-full bg-card border border-black/5 rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/30 focus:bg-white transition-all duration-300 shadow-inner resize-none placeholder:text-muted/50" placeholder="Transmission details..."></textarea>
             </div>

             <MagneticButton className="w-full mt-6">
               <button className="w-full py-4 bg-primary text-white font-bold text-lg rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 hover:bg-primary/90 transition-all duration-300">
                 Transmit Signal
               </button>
             </MagneticButton>
          </NeumorphicCard>
        </SectionReveal>
      </div>
    </div>
  );
}
