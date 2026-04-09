import { HERO_IMAGES, BUSINESS } from "@/lib/constants";
import HeroSection from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { CTA } from "@/components/CTA";
import { TrustSection } from "@/components/TrustSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const heroImage = HERO_IMAGES[0];
  return (
    <div className="space-y-12 pb-16">
      <HeroSection poster={heroImage} />
      <TrustBar />
      <Services />
      <Projects />
      <TrustSection />
      <About />
      <Testimonials />
      <ServiceArea />
      <CTA />
      <section className="section">
        <div className="container">
          <div className="rounded-[32px] border border-secondary/20 bg-gradient-to-br from-secondary/10 via-white to-primary/5 p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-secondary/70">Let’s plan</p>
            <h2 className="mt-4 text-3xl font-semibold text-primary sm:text-4xl">Reserve a strategy session</h2>
            <p className="mt-3 max-w-3xl mx-auto text-lg text-accent">
              We respond within 24 hours, walk the site, and deliver a transparent scope so you’re never left wondering
              what comes next.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Book a strategy call</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`/contact`}>Call {BUSINESS.phone}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
