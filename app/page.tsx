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

      <div className="space-y-32 pb-40">
        <TrustBar />

        <Services />

        <Showcase />

        <About />

        <Testimonials />

        <ServiceArea />

        {/* Final Bottom CTA Section */}
        <section className="container relative z-10 px-6">
          <div className="relative overflow-hidden rounded-[32px] bg-surface p-12 text-center shadow-2xl border border-border">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-electric">
                Commission a Project
              </p>
              <h2 className="mt-6 text-3xl font-heading font-bold text-foreground sm:text-5xl tracking-tight">
                Reserve a strategy session
              </h2>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-muted font-light leading-relaxed">
                We respond within 24 hours, walk the site, and deliver a
                transparent scope so you’re never left wondering what comes
                next.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-electric text-black text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-electricDark transition-all shadow-lg"
                >
                  REQUEST CONSULTATION
                </Link>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-border bg-transparent text-foreground hover:bg-white/5 px-8 py-4 h-auto"
                >
                  <Link
                    href={BUSINESS.phoneLink}
                    className="tracking-widest text-xs font-bold uppercase"
                  >
                    Call {BUSINESS.phone}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
