import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Hammer,
  HelpCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS, ServiceEntry, SERVICES } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import getSrcsetsFor from "@/lib/imageSrcsets";
import { TrustBar } from "@/components/TrustBar"; // Swapped to your new slim TrustBar
import { SITE_URL } from "@/lib/seo";

type ServiceTemplateProps = {
  title?: string;
  description?: string;
  heroImage?: string;
  bullets?: string[];
  service?: ServiceEntry;
};

export function ServiceTemplate({
  title,
  description,
  heroImage,
  bullets,
  service,
}: ServiceTemplateProps) {
  const titleFinal = service?.title ?? title ?? "Service";
  const descriptionFinal = service?.description ?? description ?? "";
  const heroImageFinal =
    service?.image ?? heroImage ?? "/images/lucas-construction-main-hero.webp";
  const bulletsFinal = bullets ?? service?.whatWeDo ?? [];
  const relatedServices = service?.relatedServices
    ?.map((slug) => SERVICES.find((item) => item.slug === slug))
    .filter((item): item is ServiceEntry => Boolean(item));
  const key = heroImageFinal.replace(/^\/images\//, "");
  const entry = getSrcsetsFor(key);
  const largestFallback = entry?.webp
    ? (entry.webp.split(",").pop()?.trim().split(" ")[0] ?? heroImageFinal)
    : entry?.fallback
      ? (entry.fallback.split(",").pop()?.trim().split(" ")[0] ??
        heroImageFinal)
      : heroImageFinal;
  const serviceJsonLd = service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: descriptionFinal,
        provider: {
          "@type": "GeneralContractor",
          name: BUSINESS.name,
          telephone: BUSINESS.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: BUSINESS.address,
            addressLocality: BUSINESS.city,
            addressRegion: BUSINESS.state,
            postalCode: BUSINESS.zip,
            addressCountry: "US",
          },
        },
        areaServed: BUSINESS.serviceAreas.map((city) => ({
          "@type": "Place",
          name: city,
        })),
        url: `${SITE_URL}${service.href}`,
      }
    : null;
  const faqJsonLd = service?.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <div className="bg-background min-h-screen">
      {serviceJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <section className="relative w-full h-[65vh] min-h-[500px] flex items-end pb-16 pt-40 border-b border-white/10">
        <div className="absolute inset-0 z-0 bg-black overflow-hidden">
          {entry ? (
            <div className="relative h-full w-full">
              <Image
                src={largestFallback}
                alt={`${titleFinal} in Terre Haute`}
                fill
                className="object-cover opacity-60 object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={false}
              />
            </div>
          ) : (
            <Image
              src={heroImageFinal}
              alt={titleFinal}
              fill
              className="object-cover opacity-60 object-center"
              sizes="100vw"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="container relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-electric font-bold tracking-[0.3em] uppercase text-xs mb-4 flex items-center gap-2">
            <span className="w-8 h-[1px] bg-electric" /> Service Focus
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6 tracking-tight max-w-4xl leading-tight">
            {titleFinal}
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-light">
            {descriptionFinal}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-electric px-6 py-3 text-xs font-bold uppercase tracking-widest text-black transition-colors duration-300 hover:bg-electricDark"
            >
              Get Free Estimate
            </Link>
            <Link
              href={BUSINESS.phoneLink}
              className="inline-flex items-center justify-center rounded-sm border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-white/10"
            >
              Call {BUSINESS.phone}
            </Link>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="py-24 px-6">
        <div className="container max-w-7xl mx-auto grid gap-16 lg:grid-cols-[1fr_400px] items-start">
          <div className="space-y-16">
            {service?.fullIntro && (
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6 tracking-tight">
                  Overview
                </h2>
                <p className="text-muted leading-relaxed text-lg">
                  {service.fullIntro}
                </p>
              </div>
            )}

            {service?.whatWeDo && (
              <div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                  What we do
                </h3>
                <ul className="grid gap-4">
                  {service.whatWeDo.map((w) => (
                    <li
                      key={w}
                      className="flex items-start gap-4 text-muted bg-surface/50 p-4 rounded-xl border border-white/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-electric shrink-0" />
                      <span className="leading-relaxed">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service?.process && (
              <div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                  Project Process
                </h3>
                <div className="space-y-6 pl-2 border-l border-white/10">
                  {service.process.map((p, idx) => (
                    <Reveal key={p} delay={idx * 0.1} direction="left">
                      <div className="relative pl-8">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-electric shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                        <p className="text-muted leading-relaxed">
                          <span className="text-foreground font-bold mr-2">
                            Phase {idx + 1}:
                          </span>
                          {p}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {service?.localConsiderations && (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-electric" />
                  <h2 className="text-3xl font-heading font-bold text-foreground tracking-tight">
                    Local Terre Haute Considerations
                  </h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {service.localConsiderations.map((item) => (
                    <p
                      key={item}
                      className="rounded-xl border border-white/5 bg-surface/50 p-5 text-muted leading-relaxed"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {service?.pricingNotes && (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-electric" />
                  <h2 className="text-3xl font-heading font-bold text-foreground tracking-tight">
                    Budget and Value Guidance
                  </h2>
                </div>
                <ul className="grid gap-4">
                  {service.pricingNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-4 text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-electric shrink-0" />
                      <span className="leading-relaxed">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service?.maintenance && (
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6 tracking-tight">
                  Maintenance and Handoff
                </h2>
                <ul className="grid gap-4">
                  {service.maintenance.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 text-muted bg-surface/50 p-4 rounded-xl border border-white/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-electric shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service?.faqs && (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <HelpCircle className="h-6 w-6 text-electric" />
                  <h2 className="text-3xl font-heading font-bold text-foreground tracking-tight">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-surface/50">
                  {service.faqs.map((faq) => (
                    <details key={faq.question} className="group p-6">
                      <summary className="cursor-pointer list-none text-lg font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-electric/50">
                        <span className="flex items-center justify-between gap-4">
                          {faq.question}
                          <ArrowRight className="h-4 w-4 text-electric transition-transform group-open:rotate-90" />
                        </span>
                      </summary>
                      <p className="mt-4 text-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {relatedServices && relatedServices.length > 0 && (
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6 tracking-tight">
                  Related Services
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {relatedServices.map((related) => (
                    <Link
                      key={related.slug}
                      href={related.href}
                      className="group rounded-xl border border-white/10 bg-surface/50 p-5 transition-colors hover:border-electric/40"
                    >
                      <p className="font-semibold text-foreground">
                        {related.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {related.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-electric">
                        Explore
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="sticky top-32 space-y-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-8 shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-electric/10 blur-[50px] pointer-events-none" />
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-electric font-bold mb-6">
                <Hammer className="h-4 w-4" /> Trusted Craft
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What to expect
              </h3>
              <ul className="space-y-4">
                {bulletsFinal.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-electric shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(service?.typicalTimeline || service?.materials) && (
              <div className="rounded-2xl border border-white/5 bg-surface/50 p-8">
                {service?.typicalTimeline && (
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-2 font-bold">
                      Typical Timeline
                    </p>
                    <div className="flex items-center gap-3 text-foreground">
                      <Clock3 className="h-5 w-5 text-electric" />
                      <p className="font-semibold">{service.typicalTimeline}</p>
                    </div>
                  </div>
                )}
                {service?.materials && (
                  <div className="pt-6 border-t border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-3 font-bold">
                      Premium Materials
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.materials.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-muted"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
