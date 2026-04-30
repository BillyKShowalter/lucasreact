import { InnerPageHero } from "@/components/InnerPageHero";
import { Projects as ProjectsShowcase } from "@/components/Projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background pb-40">
      <InnerPageHero
        title="Our Work."
        description="Explore our recent projects across the Wabash Valley. From custom kitchen remodels to complete exterior renovations, see the Lucas standard in action."
        image="/images/wabash-valley-new-residential-construction.webp"
      />
      <ProjectsShowcase />
    </main>
  );
}
