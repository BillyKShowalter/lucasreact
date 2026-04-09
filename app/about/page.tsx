import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { BUSINESS, PROCESS_STEPS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { TrustSection } from "@/components/TrustSection";

export const metadata: Metadata = {
  title: `About | ${BUSINESS.name}`,
  description:
    "Lucas Construction is Terre Haute's trusted roofing, remodel, and exterior contractor. Learn how we protect homes, communicate clearly, and deliver premium craftsmanship.",
};

const VALUES = [
  {
    title: "Trusted by the Valley",
    detail: "Locally led crews, Indiana permits, and a clean work site are standard; homeowners recommend us for professionalism and photos-in-every-update.",
  },
  {
    title: "Transparent pricing",
    detail: "Every contract lists materials, labor, and timeline so you know what to expect—no surprises, no hidden allowances.",
  },
  {
    title: "Built for weather",
    detail: "Impact-rated shingles, stainless fasteners, and moisture-managed assemblies keep roofs, siding, and decks standing up to hail and humidity.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16 pt-8">
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.25em] text-secondary">About</p>
            <h1 className="text-4xl font-semibold text-primary sm:text-5xl">
              We build roofs, remodels, and outdoor living that Terre Haute trusts.
            </h1>
            <p className="mt-3 text-lg text-accent">
              {BUSINESS.name} started as a small crew doing residential roofing and now covers full remodels, new
              construction, and outdoor living additions while keeping the same values: clean sites, clear timelines,
              and crews that treat your home like their own.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Request a free estimate</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/projects">See our work</Link>
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-primary shadow-card">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=2000&q=80"
                alt="Lucas Construction crew"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 520px, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/85" />
            </div>
            <div className="relative z-10 space-y-3 p-10 text-white">
              <p className="text-sm uppercase tracking-[0.35em] text-white/75">Lucas Construction</p>
              <h2 className="text-3xl font-semibold">Serving Indiana since 2012</h2>
              <p className="text-sm text-white/80">
                Licensed, bonded, and insured crews focused on privacy fence and landscaping protection during every
                build.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <p className="text-2xl font-bold text-white">25+</p>
                  <p className="text-white/75">Years of collective experience</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">350+</p>
                  <p className="text-white/75">Projects completed in Indiana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Values</p>
            <h2 className="text-3xl font-semibold text-primary">What guides our work</h2>
            <p className="text-lg text-accent">
              Every estimate, inspection, and finish detail is filtered through craftsmanship, communication, and
              accountability. We show up with photo updates, material choices, and a cleanup plan before each phase.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => (
              <div key={value.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
                <h3 className="text-xl font-semibold text-primary">{value.title}</h3>
                <p className="mt-3 text-sm text-accent">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Process</p>
            <h2 className="text-3xl font-semibold text-primary">How a typical project flows</h2>
            <p className="text-lg text-accent">
              We document every step with specs, travel plans, and punch list confirmation so you feel confident from
              the first call to final walkthrough.
            </p>
          </div>
            <div className="grid gap-4 md:grid-cols-2">
              {PROCESS_STEPS.map((step) => (
                <div key={step.title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-secondary">{step.title}</p>
                  <p className="mt-2 text-sm text-accent">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      <TrustSection />

      <section className="section bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container flex flex-col gap-6 rounded-3xl border border-primary/20 bg-white/60 p-8 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-secondary">Get in touch</p>
          <h2 className="text-3xl font-semibold text-primary">Ready to plan your next remodel?</h2>
          <p className="text-base text-accent">
            Whether it’s a new roof, remodel, deck, or addition, we respond within 24 hours to confirm availability and
            next steps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Schedule a site visit</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
