import { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { LOCATIONS } from "@/lib/locations";
import { InnerPageHero } from "@/components/InnerPageHero";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Service Areas | Terre Haute & Wabash Valley Construction",
  description:
    "Lucas Construction provides premium roofing, remodeling, and construction services across the Wabash Valley, including Terre Haute, Brazil, Clinton, and surrounding areas.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Service Areas | Terre Haute & Wabash Valley Construction",
    description:
      "Lucas Construction provides premium roofing, remodeling, and construction services across the Wabash Valley, including Terre Haute, Brazil, Clinton, and surrounding areas.",
    url: `${SITE_URL}/locations`,
  },
};

export default function LocationsIndexPage() {
  return (
    <main className="min-h-screen bg-background pb-40">
      <InnerPageHero
        title="Areas We Serve"
        description="We are proud to serve homeowners across the Wabash Valley with premium construction and remodeling services. Find your local community below."
        image="/images/lucas-construction-main-hero.webp"
      />

      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl text-center mx-auto">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl mb-6">
              Wabash Valley Service Areas
            </h2>
            <p className="text-lg text-muted">
              From historic downtown Terre Haute to the expanding neighborhoods of the broader Wabash Valley, Lucas Construction is your trusted local contractor for projects big and small.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-electric/30 hover:shadow-[0_0_40px_rgba(0,0,0,0.5)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <MapPin className="h-6 w-6 text-electric" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted group-hover:text-electric transition-colors">
                    {loc.state}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {loc.name}
                </h3>
                <p className="text-sm text-muted mb-6 flex-grow">
                  {loc.county}
                </p>
                <div className="mt-auto flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-electric">
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-muted text-lg mb-6">
             Don&apos;t see your town listed? We frequently travel throughout Vigo, Clay, Vermillion, Sullivan, Putnam, and Edgar counties. 
          </p>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full bg-electric px-8 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-white"
          >
            Contact Us to Confirm
          </Link>
        </div>
      </section>
    </main>
  );
}
