import { BUSINESS } from "@/lib/constants";
import HeroSection from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import Showcase from "@/components/Showcase";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { CTA } from "@/components/CTA";
import { TrustSection } from "@/components/TrustSection";
import { Button } from "@/components/ui/button";
import { SplashScreen } from "@/components/SplashScreen"; // <-- Imported Splash Screen
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* The cinematic logo animation overlay */}
      <SplashScreen />

      <div className="space-y-24 pb-24">
        {/* Your existing Hero Section */}
        <HeroSection videoSrc="/videos/hero-loop.mp4" poster="/images/hero-poster-hq.jpg" />
        
        <TrustBar />
        <Services />
        <Showcase />
        <TrustSection />
        <About />
        <Testimonials />
        <ServiceArea />
        <CTA />
        
        {/* Final Bottom CTA Section */}
        <section className="section">
          <div className="container relative z-10">
            <div className="relative overflow-hidden rounded-[32px] liquid-glass p-12 text-center shadow-[0_0_40px_rgba(0,0,0,0.3)] border border-white/10">
              <div className="absolute inset-0 bg-logo-watermark pointer-events-none opacity-5"></div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-electric">Commission a Project</p>
              <h2 className="mt-4 text-3xl font-light text-white sm:text-5xl tracking-tight">Reserve a strategy session</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-primaryDark font-light">
                We respond within 24 hours, walk the site, and deliver a transparent scope so you’re never left wondering
                what comes next.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact" className="btn-electric-glass px-8 py-4 text-xs font-bold tracking-widest uppercase">
                  REQUEST CONSULTATION
                </Link>
                <Button asChild size=\"lg\" variant=\"ghost\" className=\"text-primaryLight hover:text-electric transition-colors border border-white/10 bg-white/5 backdrop-blur-md px-8 py-4 h-auto\">
                  <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className=\"tracking-wide text-xs font-bold uppercase\">Call {BUSINESS.phone}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
