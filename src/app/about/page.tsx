import SectionReveal from "@/components/SectionReveal";

export default function AboutPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 bg-background">
      <SectionReveal>
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-center text-foreground">
          About <span className="text-primary italic font-light">SATTURN</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl text-center mx-auto font-light leading-relaxed">
          We are pioneers in environmental intelligence, building the hardware and software systems required to monitor the Earth&apos;s vital signs with unprecedented precision.
        </p>
      </SectionReveal>
    </div>
  );
}
