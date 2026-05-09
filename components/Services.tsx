"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import Image from "next/image";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { SERVICES } from "@/lib/constants";

const FEATURED_SERVICES = SERVICES.filter((service) =>
  ["roofing", "additions", "patios", "new-construction"].includes(service.slug),
);

export function Services() {
  return (
    <section id="services" className="section relative overflow-hidden bg-background">
      <SectionGlow />
      <div className="container relative z-10">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-px w-10 bg-electric" />
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
                Expertise
              </p>
            </div>
            <h2 className="text-3xl font-semibold leading-tight tracking-normal text-white normal-case sm:text-5xl">
              Contractor services with a sharper finish.
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-white/75">
              From premium exterior overhauls to complete custom kitchen and
              patio builds. We deliver flawless execution, backed by total
              pricing transparency.
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 shadow-soft backdrop-blur-md sm:flex">
            <Sparkles className="h-4 w-4 text-electric" />
            Comprehensive Build
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {FEATURED_SERVICES.map((service, idx) => {
            const imagePosition = service.focalPoint
              ? `${service.focalPoint.x}% ${service.focalPoint.y}%`
              : "50% 50%";

            return (
              <motion.article
                key={service.href ?? service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  delay: 0.08 * idx,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <Link
                  href={service.href}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-surface/90 shadow-[0_18px_55px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-electric/45 hover:shadow-[0_28px_70px_rgba(0,0,0,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} by Lucas Construction in Terre Haute`}
                      fill
                      className="object-cover saturate-[0.88] transition duration-700 group-hover:scale-105 group-hover:saturate-100"
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      style={{ objectPosition: imagePosition }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-md border border-white/10 bg-black/45 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                      {service.highlight ? "Priority Trade" : "Custom Scope"}
                    </span>
                  </span>

                  <span className="flex flex-1 flex-col p-6">
                    <span className="mb-3 flex items-start justify-between gap-4">
                      <span className="text-2xl font-semibold leading-tight tracking-normal text-white transition-colors group-hover:text-electric">
                        {service.title}
                      </span>
                      <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/70 transition group-hover:border-electric/50 group-hover:text-electric">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </span>
                    <span className="text-sm font-light leading-relaxed text-white/70">
                      {service.description}
                    </span>

                    <span className="mt-6 space-y-2 border-t border-white/10 pt-5">
                      {(service.whatWeDo ?? []).slice(0, 2).map((item) => (
                        <span
                          key={item}
                          className="flex gap-2 text-sm font-light leading-snug text-white/65"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </span>

                    <span className="mt-auto pt-6 text-xs font-bold uppercase tracking-[0.2em] text-electric">
                      {service.cta}
                    </span>
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
