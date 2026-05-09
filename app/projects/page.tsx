import { InnerPageHero } from "@/components/InnerPageHero";
import { Projects as ProjectsShowcase } from "@/components/Projects";
import Link from "next/link";
import { Metadata } from "next";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Our Projects | Portfolio | Lucas Construction | Terre Haute",
  description:
    "View our portfolio of roofing, remodeling, additions, decks, and new construction projects across Terre Haute and the Wabash Valley. See the Lucas Construction standard of quality craftsmanship.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Our Projects | Portfolio | Lucas Construction | Terre Haute",
    description:
      "View our portfolio of roofing, remodeling, additions, decks, and new construction projects across Terre Haute and the Wabash Valley.",
    images: [
      {
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
        width: 1600,
        height: 900,
        alt: "Lucas Construction projects",
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background pb-40">
      <InnerPageHero
        title="Our Work"
        description="Explore our recent projects across the Wabash Valley. From custom kitchen remodels to complete exterior renovations, see the Lucas standard in action."
        image="/images/wabash-valley-new-residential-construction.webp"
      />
      <ProjectsShowcase />

      {/* Project Process Section */}
      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Our Process
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              How We Bring Projects to Life
            </h2>
          </div>
          <div className="space-y-6 font-light leading-relaxed text-muted">
            <p>
              Every project begins with a detailed consultation. We walk your
              property, listen to your goals, and take precise measurements to
              create an accurate scope of work. This initial meeting helps us
              understand your vision and provide a transparent, itemized
              estimate.
            </p>
            <p>
              Once approved, we handle all permits, material ordering, and trade
              coordination. Our project managers provide daily updates and photo
              documentation so you&apos;re always informed about progress. We
              maintain clean, organized job sites with daily cleanup and
              magnetic nail sweeps.
            </p>
            <p>
              At project completion, we conduct a thorough walkthrough to ensure
              everything meets our exacting standards. You&apos;ll receive warranty
              documentation, maintenance guides, and a final photo record of
              your project. Our commitment doesn&apos;t end at completion—we stand
              behind our work with comprehensive warranties.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container relative z-10 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-8 text-center shadow-2xl md:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent" />
            <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
              Ready to Start Your Project?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl font-light leading-relaxed text-muted">
              Let us bring the same level of quality and professionalism to your
              home improvement project. Contact us today for a free,
              no-obligation estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-md bg-electric px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-electricHover"
              >
                Request Estimate
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-white/20 bg-transparent px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all hover:bg-white/5"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
