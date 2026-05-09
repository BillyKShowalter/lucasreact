import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/InnerPageHero";
import { SERVICES } from "@/lib/constants";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Construction Services | Roofing, Remodeling & More | Terre Haute",
  description:
    "Lucas Construction offers premium roofing, exteriors, kitchen & bath remodels, home additions, deck building, patios, custom cabinets, and new construction services for Terre Haute and the Wabash Valley.",
  keywords: [
    "Terre Haute roofing",
    "roof replacement",
    "home remodeling",
    "kitchen remodel",
    "bathroom remodel",
    "home additions",
    "deck builder",
    "patio installation",
    "custom cabinets",
    "new construction",
    "exterior contractor",
    "Vigo County construction",
  ],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Construction Services | Roofing, Remodeling & More | Terre Haute",
    description:
      "Lucas Construction offers premium roofing, exteriors, kitchen & bath remodels, home additions, deck building, patios, custom cabinets, and new construction services for Terre Haute and the Wabash Valley.",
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
        title="Our Services"
        description="Every project starts with a vision, and we're here to bring it to life. Lucas Construction specializes in remodeling, renovations, additions, kitchens, bathrooms, decks, and new construction projects designed to improve both functionality and style."
        image="/images/lucas-construction-main-hero.webp"
      />

      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Wabash Valley Capabilities
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
              Comprehensive Construction Services
            </h2>
            <p className="mt-4 text-xl leading-relaxed text-muted">
              We work closely with our clients from planning to completion,
              ensuring every detail reflects their goals, budget, and lifestyle
              while maintaining the highest standards of craftsmanship.
            </p>
          </div>

          {/* Service Overview Content */}
          <div className="mb-16 max-w-4xl">
            <h3 className="mb-6 font-heading text-2xl font-bold text-foreground">
              Full-Service Construction for Terre Haute Homeowners
            </h3>
            <div className="space-y-4 font-light leading-relaxed text-muted">
              <p>
                Lucas Construction provides a complete range of construction and
                remodeling services tailored to the unique needs of Indiana
                homeowners. From emergency roof repairs after Midwest storms to
                custom kitchen remodels that transform your daily living, we
                bring precision, transparency, and local expertise to every
                project.
              </p>
              <p>
                Our team understands the challenges of construction in the
                Wabash Valley—from managing Vigo County building permits to
                selecting materials that withstand Indiana&apos;s freeze-thaw cycles
                and severe weather. We handle all aspects of your project,
                coordinating trades, managing timelines, and maintaining clean,
                organized job sites.
              </p>
              <p>
                Whether you need a complete exterior overhaul, a room addition,
                or a new deck for entertaining, our licensed and insured crew
                delivers results that exceed expectations. We&apos;re committed to
                clear communication, documented scopes, and daily photo updates
                so you&apos;re always informed about your project&apos;s progress.
              </p>
            </div>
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
                    alt={`${service.title} in Terre Haute, Indiana`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 360px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="flex flex-grow flex-col gap-4 bg-background p-8">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-electric">
                      {service.title}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted">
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

      <section className="relative z-10 px-6 pb-24">
        <div className="container mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-8 shadow-[0_0_50px_rgba(0,0,0,0.45)] md:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent" />
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Our Approach
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Clear Communication. Quality Workmanship.
            </h2>
            <p className="mt-6 max-w-4xl text-xl leading-relaxed text-muted">
              We believe great construction starts with clear communication and
              quality workmanship. From the first consultation to the final
              walkthrough, our focus is delivering a smooth experience, reliable
              timelines, and results our clients can be proud of.
            </p>
          </div>
        </div>
      </section>

      {/* Local SEO Content Section */}
      <section className="container relative z-10 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="border-t border-white/10 pt-12">
            <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
              Serving Terre Haute and the Wabash Valley
            </h2>
            <div className="space-y-4 font-light leading-relaxed text-muted">
              <p>
                As a locally owned construction company, Lucas Construction
                understands the specific needs of homeowners in Terre Haute,
                Brazil, Clinton, West Terre Haute, Seelyville, Paris (IL),
                Sullivan, and Greencastle. We&apos;re familiar with local building
                codes, HOA requirements, and the unique soil and climate
                conditions that affect construction in Vigo County and
                surrounding areas.
              </p>
              <p>
                Our services are designed to enhance your home&apos;s value, comfort,
                and durability. From impact-resistant roofing that protects
                against Indiana hail storms to energy-efficient windows and
                siding that reduce utility bills, we offer solutions that make
                sense for our region.
              </p>
              <p>
                Ready to start your project? Contact us for a free,
                no-obligation estimate. We&apos;ll walk your property, discuss your
                goals, and provide a detailed scope of work with transparent
                pricing—no surprises, no hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
