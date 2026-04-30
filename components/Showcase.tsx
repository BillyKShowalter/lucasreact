"use client";

import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Showcase() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-[1px] w-8 bg-electric"></div>
            <p className="text-xs font-light uppercase tracking-[0.4em] text-electric">
              Visual Evidence
            </p>
            <div className="h-[1px] w-8 bg-electric"></div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white mb-6">
            See the{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">
              Transformation.
            </span>
          </h2>
          <p className="text-center max-w-2xl mx-auto text-lg text-white/80 font-light leading-relaxed">
            From worn-out exteriors to high-end custom cabinetry. Every project
            we commission is built to elevate the way your home looks, feels,
            and functions.
          </p>
        </div>

        <div className="space-y-16">
          <BeforeAfterSlider
            label="Roofing & Exterior Overhaul — From Weathered to Watertight"
            before="/images/terre-haute-weather-watertight-before.webp"
            after="/images/terre-haute-weather-watertight-after.webp"
          />

          <BeforeAfterSlider
            label="Custom Kitchen Remodel — From Outdated to Elevated"
            before="/images/terre-haute-custom-kitchen-overhaul-before.webp"
            after="/images/terre-haute-custom-kitchen-overhaul-after.webp"
          />

          <BeforeAfterSlider
            label="Patio & Outdoor Living — From Empty Space to Outdoor Escape"
            before="/images/terre-haute-premium-patio-before.webp"
            after="/images/terre-haute-premium-patio-after.webp"
          />
        </div>

        <div className="mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/projects"
            className="btn-electric-glass px-8 py-4 text-xs tracking-widest flex items-center gap-2"
          >
            VIEW FULL GALLERY <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 text-xs font-bold tracking-widest text-white/80 border border-white/10 rounded-sm bg-white/5 backdrop-blur-md hover:border-electric/30 hover:text-white transition-all uppercase"
          >
            Start Your Transformation
          </Link>
        </div>
      </div>
    </section>
  );
}
