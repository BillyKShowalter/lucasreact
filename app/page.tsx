import { BUSINESS } from "@/lib/constants";
import HeroSection from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import Showcase from "@/components/Showcase";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <HeroSection />

      <div className="pb-32">
        <TrustBar />

        <Services />

        <Showcase />

        <About />

        <Testimonials />

        <ServiceArea />

        {/* Final Bottom CTA Section */}
        <section className="container relative z-10 px-6 py-20 sm:py-24 lg:py-28">
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-surface p-8 text-center shadow-[0_28px_80px_rgba(0,0,0,0.42)] sm:p-12">
            <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 bg-electric/5 blur-[120px]" />

            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-electric">
                Commission a Project
              </p>
              <h2 className="mt-6 font-heading text-3xl font-bold normal-case tracking-normal text-foreground sm:text-5xl">
                Ready to Transform Your Home?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-muted">
                From roofing and exteriors to custom remodels and new
                construction, Lucas Construction delivers precision
                craftsmanship for Terre Haute homeowners. We respond within 24
                hours, walk the site, and deliver a transparent scope so you&apos;re
                never left wondering what comes next.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-md bg-electric px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-electricHover"
                >
                  REQUEST CONSULTATION
                </Link>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-auto border-border bg-transparent px-8 py-4 text-foreground hover:bg-white/5"
                >
                  <Link
                    href={BUSINESS.phoneLink}
                    className="text-xs font-bold uppercase tracking-widest"
                  >
                    Call {BUSINESS.phone}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Content Section - Local Authority Building */}
        <section className="container relative z-10 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="border-t border-white/10 pt-12">
              <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
                Terre Haute&apos;s Trusted Construction Partner
              </h2>
              <div className="space-y-4 font-light leading-relaxed text-muted">
                <p>
                  Lucas Construction has been serving the Wabash Valley since
                  2012, building a reputation for quality craftsmanship,
                  transparent communication, and reliable project completion. As
                  a locally owned and operated business, we understand the
                  unique challenges of Indiana construction—from frost-depth
                  footings to storm-resistant roofing.
                </p>
                <p>
                  Our team specializes in roofing, exteriors, kitchen and bath
                  remodels, home additions, deck building, patios, custom
                  cabinets, and new construction. Whether you&apos;re a homeowner in
                  Terre Haute, Brazil, Clinton, or throughout Vigo County, we
                  bring the same level of precision and care to every project.
                </p>
                <p>
                  We&apos;re licensed, insured, and committed to maintaining the
                  highest standards of construction excellence. Our A+ BBB
                  rating and 5-star reviews reflect our dedication to customer
                  satisfaction and quality workmanship.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
