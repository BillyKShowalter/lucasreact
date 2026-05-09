import { InnerPageHero } from "@/components/InnerPageHero";
import { ContactForm } from "@/components/ContactForm";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Award } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { Metadata } from "next";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Contact Us | Free Estimate | Lucas Construction | Terre Haute",
  description:
    "Contact Lucas Construction for a free, no-obligation estimate on roofing, remodeling, additions, decks, or new construction. We respond within 24 hours to schedule your site visit.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Contact Us | Free Estimate | Lucas Construction | Terre Haute",
    description:
      "Contact Lucas Construction for a free, no-obligation estimate on roofing, remodeling, additions, decks, or new construction.",
    images: [
      {
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
        width: 1600,
        height: 900,
        alt: "Lucas Construction contact",
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pb-40">
        <InnerPageHero
          title="Get Your Free Estimate"
          description="Ready to start your project without the typical contractor run-around? Tell us what you're looking for, and we'll be in touch within 24 hours to schedule a walk-through."
          image="/images/remodel-mid-terre-haute-1024.webp"
        />

        <section className="relative z-10 px-6 py-24">
          <div className="container mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Contact Form */}
              <div className="rounded-2xl border border-white/10 bg-surface p-8 shadow-2xl sm:p-12">
                <h2 className="mb-2 text-3xl font-light text-white">
                  Request a Site Visit
                </h2>
                <p className="mb-8 text-white/80">
                  No sales pitches. Just an honest look at your project and a
                  transparent bid you can rely on.
                </p>
                <ContactForm />
              </div>

              {/* Contact Information Sidebar */}
              <div className="space-y-8">
                {/* Quick Contact Info */}
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-8">
                  <h3 className="mb-6 text-xl font-bold text-foreground">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <a
                      href={BUSINESS.phoneLink}
                      className="flex items-center gap-3 text-muted transition-colors hover:text-electric"
                    >
                      <Phone className="h-5 w-5 text-electric" />
                      <span>{BUSINESS.phone}</span>
                    </a>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="flex items-center gap-3 text-muted transition-colors hover:text-electric"
                    >
                      <Mail className="h-5 w-5 text-electric" />
                      <span>{BUSINESS.email}</span>
                    </a>
                    <div className="flex items-start gap-3 text-muted">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                      <span>
                        {BUSINESS.address}
                        <br />
                        {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Response Time */}
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <Clock className="h-5 w-5 text-electric" />
                    <h3 className="text-xl font-bold text-foreground">
                      Response Time
                    </h3>
                  </div>
                  <p className="font-light leading-relaxed text-muted">
                    We respond to all inquiries within 24 hours on business
                    days. For urgent matters, call us directly at{" "}
                    <a
                      href={BUSINESS.phoneLink}
                      className="text-electric hover:underline"
                    >
                      {BUSINESS.phone}
                    </a>
                    .
                  </p>
                </div>

                {/* Service Areas */}
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-8">
                  <h3 className="mb-4 text-xl font-bold text-foreground">
                    Service Areas
                  </h3>
                  <p className="mb-4 font-light leading-relaxed text-muted">
                    We proudly serve Terre Haute and the surrounding Wabash
                    Valley:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/10 bg-background/50 px-3 py-1 text-xs text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-6 w-6 text-electric" />
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          Licensed & Insured
                        </p>
                        <p className="text-xs text-muted">Full coverage</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="h-6 w-6 text-electric" />
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          A+ BBB Rating
                        </p>
                        <p className="text-xs text-muted">Trusted since 2012</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What to Expect Section */}
        <section className="container relative z-10 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="border-t border-white/10 pt-12">
              <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
                What to Expect
              </h2>
              <div className="space-y-4 font-light leading-relaxed text-muted">
                <p>
                  When you contact Lucas Construction, you&apos;ll receive a prompt,
                  professional response. We&apos;ll schedule a convenient time to
                  visit your property, discuss your project goals, and take
                  measurements. There&apos;s no obligation—just an honest assessment
                  and transparent pricing.
                </p>
                <p>
                  Our estimates include a detailed scope of work, material
                  specifications, timeline projections, and a firm price. No
                  hidden fees, no surprises. If you decide to move forward,
                  we&apos;ll handle permits, scheduling, and all aspects of the
                  project from start to finish.
                </p>
                <p>
                  Have questions before filling out the form? Call us at{" "}
                  <a
                    href={BUSINESS.phoneLink}
                    className="text-electric hover:underline"
                  >
                    {BUSINESS.phone}
                  </a>
                  . We&apos;re here to help you make informed decisions about your
                  home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container relative z-10 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="border-t border-white/10 pt-12">
              <h2 className="mb-8 font-heading text-2xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    How quickly can you provide an estimate?
                  </h3>
                  <p className="font-light leading-relaxed text-muted">
                    We typically respond within 24 hours to schedule your site
                    visit. Most estimates are completed within 3-5 business
                    days, depending on project complexity and our current
                    schedule.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    Is the estimate really free?
                  </h3>
                  <p className="font-light leading-relaxed text-muted">
                    Yes, all estimates are completely free with no obligation.
                    We believe in earning your business through transparent
                    pricing and quality work, not high-pressure sales tactics.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    What areas do you serve?
                  </h3>
                  <p className="font-light leading-relaxed text-muted">
                    We serve Terre Haute and the entire Wabash Valley, including
                    Brazil, Clinton, West Terre Haute, Seelyville, Paris (IL),
                    Sullivan, and Greencastle. If you&apos;re outside these areas,
                    call us to discuss your project.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    Are you licensed and insured?
                  </h3>
                  <p className="font-light leading-relaxed text-muted">
                    Yes, Lucas Construction is fully licensed and carries
                    comprehensive liability and workers&apos; compensation insurance.
                    We&apos;re happy to provide proof of insurance upon request.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    Do you offer financing?
                  </h3>
                  <p className="font-light leading-relaxed text-muted">
                    We work with several financing partners to help make your
                    project affordable. Ask us about financing options when we
                    discuss your project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
