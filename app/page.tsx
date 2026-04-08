import { HERO_IMAGES } from "@/lib/constants";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { CTA } from "@/components/CTA";

export default function Home() {
  const heroImage = HERO_IMAGES[0];
  return (
    <div className="space-y-12 pb-16">
      <div className="container">
        <Hero imageUrl={heroImage} />
      </div>
      <div className="container">
        <TrustBar />
      </div>
      <Services />
      <Projects />
      <About />
      <Testimonials />
      <ServiceArea />
      <CTA />
    </div>
  );
}
