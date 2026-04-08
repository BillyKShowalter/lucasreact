import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Hammer, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, PROCESS_STEPS } from "@/lib/constants";

type ServiceTemplateProps = {
  title: string;
  description: string;
  heroImage: string;
  highlights: string[];
  bullets: string[];
};

export function ServiceTemplate({ title, description, heroImage, highlights, bullets }: ServiceTemplateProps) {
  return (
    <div className="container space-y-12 pb-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Service</p>
          <h1 className="text-4xl font-semibold leading-tight text-primary sm:text-5xl">{title}</h1>
          <p className="text-lg text-accent">{description}</p>
          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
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
            <Image
              src={heroImage}
              alt={title}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 520px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/35 to-primary/70" />
          </div>
          <div className="relative z-10 space-y-3 p-8 text-white">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/80">
              <Hammer className="h-4 w-4" /> Trusted Craft
            </div>
            <h3 className="text-2xl font-semibold">What to expect</h3>
            <ul className="space-y-2 text-white/85">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-card md:grid-cols-2">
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
