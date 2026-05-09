import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { LOCATIONS, getLocationBySlug } from "@/lib/locations";
import { InnerPageHero } from "@/components/InnerPageHero";
import { SERVICES } from "@/lib/constants";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

type LocationPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return LOCATIONS.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {};
  }

  return {
    ...defaultMetadata,
    title: location.title,
    description: location.description,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: location.title,
      description: location.description,
      url: `${SITE_URL}/locations/${slug}`,
      images: [
        {
          url: `${SITE_URL}${location.heroImage}`,
          width: 1600,
          height: 900,
          alt: `${location.name} Construction Services`,
        },
      ],
    },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pb-40">
      <InnerPageHero
        title={`${location.name}, ${location.state} Construction Services`}
        description={`Lucas Construction is proud to provide top-tier ${location.focus} to homeowners in ${location.name} and across ${location.county}.`}
        image={location.heroImage}
      />

      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center mb-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric mb-4 flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {location.name}, {location.state}
              </p>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl mb-6">
                Your Local {location.county} Experts
              </h2>
              <div className="space-y-4 font-light leading-relaxed text-muted text-lg">
                <p>
                  Finding a reliable contractor in {location.name} doesn&apos;t have to be a challenge. At Lucas Construction, we understand the local building codes, soil conditions, and weather patterns that specifically affect {location.county} homes.
                </p>
                <p>
                  Whether you are planning a full home remodel, needing emergency roof repairs after a severe Indiana storm, or looking to expand your living space with a custom addition or deck, our team brings precision and local expertise to every project. We handle the permitting, coordinate the trades, and deliver high-quality results.
                </p>
              </div>
              <ul className="mt-8 space-y-3">
                {[
                  "Fully Licensed & Insured",
                  `Familiar with ${location.county} Building Codes`,
                  "Transparent, Detailed Estimates",
                  "Premium Materials Built for Midwest Weather"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-electric flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-surface shadow-[0_0_50px_rgba(0,0,0,0.5)]">
               <div className="absolute inset-0 bg-gradient-to-tr from-electric/20 to-transparent mix-blend-overlay z-10" />
               <img src={location.heroImage} alt={`Construction in ${location.name}`} className="object-cover w-full h-full" />
            </div>
          </div>

          <div className="mb-12 max-w-3xl text-center mx-auto">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl mb-4">
              Our Services in {location.name}
            </h2>
            <p className="text-lg text-muted">
              We offer a comprehensive suite of interior and exterior construction services to transform your home.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-electric/30"
              >
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-electric mt-auto">
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="rounded-2xl border border-white/10 bg-surface p-12 shadow-[0_0_50px_rgba(0,0,0,0.45)] relative overflow-hidden">
             <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent" />
            <h2 className="text-3xl font-semibold text-foreground mb-6">
              Ready to Upgrade Your {location.name} Home?
            </h2>
            <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our team. We will walk your property in {location.name}, listen to your goals, and provide a detailed, no-obligation estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-electric px-8 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-white"
              >
                Get a Free Estimate
              </Link>
              <a
                href="tel:8122646743"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-transparent px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/5"
              >
                Call 812-264-6743
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
