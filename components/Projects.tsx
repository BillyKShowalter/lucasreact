import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Hammer, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectSpotlight } from "@/components/ProjectSpotlight";
import { PROJECTS } from "@/lib/constants";

type ShowcaseEntry = {
  id: string;
  title: string;
  description: string;
  tags: string;
  stat: string;
  statIcon: ComponentType<SVGProps<SVGSVGElement>>;
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  align?: "left" | "right";
};

const SHOWCASE_DATA: ShowcaseEntry[] = [
  {
    id: "roofing",
    title: "From Weathered to Watertight",
    description:
      "Old, worn roofing and faded siding replaced with a clean, durable exterior built to handle the toughest Indiana seasons.",
    tags: "ROOFING • SIDING • EXTERIOR",
    stat: "Completed in 3 Days",
    statIcon: Clock,
    before: "/images/terre-haute-weather-watertight-before.webp",
    after: "/images/terre-haute-weather-watertight-after.webp",
    beforeAlt: "Weathered roof shingles in Terre Haute before replacement",
    afterAlt: "New professional roofing installation in Terre Haute, Indiana",
    align: "left",
  },
  {
    id: "kitchen",
    title: "Custom Cabinets & Kitchen Overhaul",
    description:
      "A full interior transformation turning a cramped, dated layout into a modern, open kitchen featuring premium custom cabinetry and an oversized island.",
    tags: "CUSTOM CABINETS • INTERIOR • REMODEL",
    stat: "Full Architectural Transformation",
    statIcon: Hammer,
    before: "/images/terre-haute-custom-kitchen-overhaul-before.webp",
    after: "/images/terre-haute-custom-kitchen-overhaul-after.webp",
    beforeAlt:
      "Dated kitchen layout in a local Indiana home before transformation",
    afterAlt:
      "Custom kitchen remodel with black walnut cabinetry and quartz counters in Terre Haute",
    align: "right",
  },
  {
    id: "deck",
    title: "Premium Patio & Outdoor Escape",
    description:
      "A basic backyard footprint transformed into a high-end custom patio and deck system designed for relaxing and hosting year-round.",
    tags: "Patios • Decks • Outdoor Living",
    stat: "Custom Built Structure",
    statIcon: CheckCircle,
    before: "/images/terre-haute-premium-patio-before.webp",
    after: "/images/terre-haute-premium-patio-after.webp",
    beforeAlt: "Basic concrete patio area before construction",
    afterAlt:
      "Custom built outdoor living space with premium composite deck in the Wabash Valley",
    align: "left",
  },
];

export function Projects() {
  const spotlightProject = PROJECTS[0];

  return (
    <>
      <ProjectSpotlight
        project={spotlightProject}
        eyebrow="Signature Work"
        title="Exterior work that looks sharp and holds up."
        description="A whole-roof and exterior scope built for Midwest weather, clean curb appeal, and homeowner confidence from first tear-off to final sweep."
        features={[
          "Impact-resistant materials and documented protection details",
          "Clean gutters, flashing, and envelope coordination",
          "Daily cleanup standards with final magnetic sweeps",
        ]}
        ctaHref="/contact"
        ctaLabel="Request Similar Scope"
        imagePriority
      />

      <section className="relative overflow-hidden border-t border-white/5 bg-background py-20 sm:py-24 lg:py-28">
        <div className="container mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <div className="mb-5 flex items-center justify-center gap-4">
                <span className="h-px w-10 bg-electric" />
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
                  Before / After
                </p>
                <span className="h-px w-10 bg-electric" />
              </div>
              <h2 className="text-3xl font-semibold normal-case leading-tight tracking-normal text-white sm:text-5xl">
                Transformations with the process still visible.
              </h2>

              <p className="mt-5 text-lg font-light leading-relaxed text-white/75">
                Slide through real project comparisons to see how clean
                planning, durable materials, and careful finish work change the
                whole property.
              </p>
            </div>
          </Reveal>

          <div className="space-y-24 lg:space-y-28">
            {SHOWCASE_DATA.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 0.12}>
                <div
                  className={`flex flex-col ${item.align === "right" ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 md:gap-16 lg:gap-20`}
                >
                  <div className="w-full md:w-3/5">
                    <BeforeAfterSlider
                      label={item.title}
                      before={item.before}
                      after={item.after}
                      beforeAlt={item.beforeAlt}
                      afterAlt={item.afterAlt}
                    />
                  </div>

                  <div className="w-full space-y-6 md:w-2/5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-electric">
                      {item.tags}
                    </p>
                    <h3 className="mb-4 text-3xl font-semibold leading-tight tracking-normal text-white">
                      {item.title}
                    </h3>
                    <p className="mb-8 text-lg font-light leading-relaxed text-white/75">
                      {item.description}
                    </p>

                    <div className="flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                      <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_50px_rgba(0,0,0,0.35)]">
                        <item.statIcon className="h-4 w-4 text-electric" />
                        {item.stat}
                      </span>

                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-electric transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
                      >
                        Request Similar Build{" "}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery />
    </>
  );
}
