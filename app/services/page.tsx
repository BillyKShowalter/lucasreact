import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/InnerPageHero";
import { SERVICES } from "@/lib/constants";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Services | Lucas Construction",
  description:
    "Explore Lucas Construction services for roofing, remodels, decks, patios, new construction, and custom cabinetry across Terre Haute.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Services | Lucas Construction",
    description:
      "Explore Lucas Construction services for roofing, remodels, decks, patios, new construction, and custom cabinetry across Terre Haute.",
    images: [
      {
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
        width: 1600,
        height: 900,
        alt: "Lucas Construction services",
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background pb-40">
      <InnerPageHero
        title="Capabilities & Expertise"
        description="From weather-tight exterior envelopes to high-end interior remodels across the Wabash Valley, we build to a higher standard. Explore our core services below."
        image="/images/lucas-construction-main-hero.webp"
      />

      <section className="py-24 px-6 relative z-10">
        <div className="container max-w-7xl mx-auto">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-electric font-semibold">
              Our Services
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
              Premium service pages for every remodeling and exterior project.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Choose a service to see the full scope, process, and materials for
              roofing, additions, decks, patios, kitchens, custom cabinetry, and
              new builds.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-electric/30"
              >
                <div className="relative h-64 overflow-hidden bg-black">
                  <Image
                    src={service.thumbnail || service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 360px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="flex flex-col flex-grow gap-4 p-8 bg-background">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-electric">
                      {service.title}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.35em] text-electric">
                    <span>Explore service</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
