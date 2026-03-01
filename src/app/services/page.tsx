import SectionReveal from "@/components/SectionReveal";

export default function ServicesPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 bg-background">
      <SectionReveal>
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-center text-foreground">
          Core <span className="text-primary italic font-light">Solutions</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl text-center mx-auto font-light leading-relaxed">
          Explore our suite of aerospace-grade monitoring instruments and predictive analytics platforms.
        </p>
      </SectionReveal>
    </div>
  );
}
