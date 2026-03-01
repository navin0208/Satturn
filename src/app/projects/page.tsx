import SectionReveal from "@/components/SectionReveal";

export default function ProjectsPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 bg-background">
      <SectionReveal>
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-center text-foreground">
          Global <span className="text-primary italic font-light">Deployments</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl text-center mx-auto font-light leading-relaxed">
          Review our successful implementations across smart cities, refineries, and ecological reserves.
        </p>
      </SectionReveal>
    </div>
  );
}
