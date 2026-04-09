import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Hammer, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, PROCESS_STEPS, ServiceEntry } from "@/lib/constants";
import getSrcsetsFor from '@/lib/imageSrcsets';
import { TrustSection } from "@/components/TrustSection";

type ServiceTemplateProps = {
  title?: string;
  description?: string;
  heroImage?: string;
  highlights?: string[];
  bullets?: string[];
  service?: ServiceEntry;
};

export function ServiceTemplate({ title, description, heroImage, highlights, bullets, service }: ServiceTemplateProps) {
  const titleFinal = service?.title ?? title ?? "Service";
  const descriptionFinal = service?.description ?? description ?? "";
  const heroImageFinal = service?.image ?? heroImage ?? "/images/hero-default.jpg";
  const highlightsFinal = highlights ?? (service ? [service.cta] : []);
  const bulletsFinal = bullets ?? service?.whatWeDo ?? [];

  return (
    <div className="container space-y-12 pb-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Service</p>
          <h1 className="text-4xl font-semibold leading-tight text-primary sm:text-5xl">{titleFinal}</h1>
          <p className="text-lg text-accent">{descriptionFinal}</p>
          <div className="flex flex-wrap gap-3">
            {highlightsFinal.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-4 py-2 text-sm">
                <CheckCircle2 className="h-4 w-4" />
                {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-primary shadow-card">
          <div className="absolute inset-0">
            {(() => {
              // server-side canonical srcsets from manifest
              const key = heroImageFinal.replace(/^\/images\//, '');
              const entry = getSrcsetsFor(key);
              if (entry) {
                // preserve focal point by applying objectPosition inline
                const style = service?.focalPoint ? { objectPosition: `${service.focalPoint.x}% ${service.focalPoint.y}%` } : undefined;
                // use the manifest's webp and fallback srcset strings
                const largestFallback = entry.fallback ? entry.fallback.split(',').pop()?.trim().split(' ')[0] ?? heroImageFinal : heroImageFinal;
                return (
                  <>
                    <picture>
                      {entry.webp && <source type="image/webp" srcSet={entry.webp} sizes="(min-width: 1024px) 520px, 100vw" />}
                      <img src={largestFallback} srcSet={entry.fallback ?? undefined} alt={titleFinal} className="object-cover h-full w-full" style={style as any} />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/35 to-primary/70" />
                  </>
                );
              }
              return (
                <>
                  <Image
                    src={heroImageFinal}
                    alt={titleFinal}
                    fill
                    className="object-cover"
                    style={service?.focalPoint ? { objectPosition: `${service.focalPoint.x}% ${service.focalPoint.y}%` } : undefined}
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/35 to-primary/70" />
                </>
              );
            })()}
          </div>
          <div className="relative z-10 space-y-3 p-8 text-white">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/80">
              <Hammer className="h-4 w-4" /> Trusted Craft
            </div>
            <h3 className="text-2xl font-semibold">What to expect</h3>
            <ul className="space-y-2 text-white/85">
              {bulletsFinal.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <TrustSection />

      <div className="grid gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-card md:grid-cols-2">
        {/* Optional extended service content */}
        {service?.fullIntro || service?.process || service?.materials ? (
          <div className="space-y-6 md:col-span-2">
            {service?.fullIntro && (
              <div>
                <h2 className="text-2xl font-semibold text-primary">Overview</h2>
                <p className="text-accent">{service.fullIntro}</p>
              </div>
            )}
            {service?.whatWeDo && (
              <div>
                <h3 className="text-xl font-semibold text-primary">What we do</h3>
                <ul className="mt-3 space-y-2 text-sm text-accent">
                  {service.whatWeDo.map((w) => (
                    <li key={w} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {service?.process && (
              <div>
                <h3 className="text-xl font-semibold text-primary">Process</h3>
                <ol className="mt-3 list-decimal pl-5 text-sm text-accent">
                  {service.process.map((p) => (
                    <li key={p} className="mt-2">{p}</li>
                  ))}
                </ol>
              </div>
            )}
            {service?.materials && (
              <div>
                <h3 className="text-xl font-semibold text-primary">Materials & options</h3>
                <ul className="mt-3 space-y-2 text-sm text-accent">
                  {service.materials.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {service?.typicalTimeline && (
              <div>
                <h3 className="text-xl font-semibold text-primary">Typical timeline</h3>
                <p className="text-sm text-accent">{service.typicalTimeline}</p>
              </div>
            )}
            {service?.maintenance && (
              <div>
                <h3 className="text-xl font-semibold text-primary">Maintenance & warranty</h3>
                <ul className="mt-3 space-y-2 text-sm text-accent">
                  {service.maintenance.map((mm) => (
                    <li key={mm} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                      <span>{mm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : null}

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Why Us</p>
          <h3 className="text-2xl font-semibold text-primary">Clean sites, proactive updates, protected homes</h3>
          <p className="text-accent">
            Crew leads provide daily check-ins, photo updates, and keep landscaping safe with tarps, decking
            protection, and magnetic sweeps.
          </p>
          <div className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3 text-sm text-primary">
            <Clock3 className="h-4 w-4 text-secondary" />
            On-time starts with clear timelines
          </div>
        </div>
        <div className="grid gap-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-inner shadow-black/5">
              <p className="text-sm font-semibold text-secondary">{step.title}</p>
              <p className="text-sm text-accent">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
