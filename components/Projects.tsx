"use client";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Hammer, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type ShowcaseEntry = {
  id: string;
  title: string;
  description: string;
  tags: string;
  stat: string;
  statIcon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  before: string;
  after: string;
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
    align: "left",
  },
];

export function Projects() {
  return (
    <section className="py-24 relative bg-background border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-electric" />
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-electric">
                Project Case Studies
              </p>
              <span className="h-[1px] w-8 bg-electric" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white mb-6">
              Proof of{" "}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">
                Execution.
              </span>
            </h2>

            <p className="text-white/80 font-light text-lg leading-relaxed">
              We don’t just talk about quality. We document it. Slide to reveal
              the dramatic difference professional engineering makes.
            </p>
          </div>
        </Reveal>

        <div className="space-y-28">
          {SHOWCASE_DATA.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.15}>
              <div
                className={`flex flex-col ${item.align === "right" ? "md:flex-row-reverse" : "md:flex-row"} gap-12 md:gap-20 items-center`}
              >
                <div className="w-full md:w-3/5">
                  <BeforeAfterSlider before={item.before} after={item.after} />
                </div>

                <div className="w-full md:w-2/5 space-y-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric mb-3">
                    {item.tags}
                  </p>
                  <h3 className="text-3xl font-light text-white mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/80 font-light leading-relaxed mb-8">
                    {item.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-t border-white/10 pt-6">
                    <span className="inline-flex items-center gap-2 rounded-sm bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white uppercase tracking-wider shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                      <item.statIcon className="h-4 w-4 text-electric" />
                      {item.stat}
                    </span>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-xs font-bold text-electric hover:text-white transition-colors uppercase tracking-widest group"
                    >
                      Request Similar Build{" "}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
