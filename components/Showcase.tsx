import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ProjectSpotlight } from "@/components/ProjectSpotlight";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/constants";

export default function Showcase() {
  const featuredProject = PROJECTS.find((project) =>
    project.title.toLowerCase().includes("kitchen")
  );

  return (
    <>
      <ProjectSpotlight
        project={featuredProject}
        eyebrow="Project Spotlight"
        title="Proof that the details carry the whole room."
        description="A high-impact remodel built around clean sightlines, durable finishes, and the kind of documented execution homeowners can trust."
        features={[
          "Large-format visual proof with real local project media",
          "Finish planning for cabinetry, surfaces, trim, and lighting",
          "Clear milestones from site protection to final walkthrough",
        ]}
        ctaHref="/contact"
        ctaLabel="Request Similar Build"
      />

      <section className="relative z-10 overflow-hidden bg-background px-6 py-20 sm:py-24 lg:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px w-10 bg-electric" />
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
                  Visual Evidence
                </p>
              </div>
              <h2 className="text-3xl font-semibold normal-case leading-tight tracking-normal text-white sm:text-5xl">
                See one transformation without the sales gloss.
              </h2>
            </div>
            <p className="max-w-2xl text-lg font-light leading-relaxed text-white/75 lg:ml-auto">
              Before-and-after proof gives homeowners the clearest sense of
              planning, finish quality, and jobsite discipline before they book
              an estimate.
            </p>
          </div>

          <BeforeAfterSlider
            label="Roofing & Exterior Overhaul - From Weathered to Watertight"
            before="/images/terre-haute-weather-watertight-before.webp"
            after="/images/terre-haute-weather-watertight-after.webp"
            beforeAlt="Weathered residential roof in Terre Haute before professional replacement"
            afterAlt="New watertight architectural shingle roof installed by Lucas Construction in Terre Haute, Indiana"
          />

          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-electric px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-electricHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/10 bg-white/5 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              Start Your Transformation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
