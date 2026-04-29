"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { SERVICES } from "@/lib/constants";
const FEATURED_SERVICES = SERVICES.filter((service) =>
  ["roofing", "additions", "patios", "new-construction"].includes(service.slug),
);

export function Services() {
  return (
    <section id="services" className="section relative overflow-hidden">
      <SectionGlow />
      <div className="container relative z-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-8">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-[1px] w-8 bg-electric"></div>
              <p className="text-xs font-light uppercase tracking-[0.4em] text-electric">
                Expertise
              </p>
            </div>
            <h2 className="text-3xl font-light tracking-tight text-white sm:text-5xl">
              Capabilities &{" "}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">
                Execution
              </span>
            </h2>
            <p className="mt-4 text-lg font-light text-white/80 tracking-wide">
              From premium exterior overhauls to complete custom kitchen and
              patio builds. We deliver flawless execution, backed by total
              pricing transparency.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-sm bg-white/5 border border-white/10 text-white/70 px-4 py-2 text-xs font-light tracking-widest uppercase backdrop-blur-md shadow-soft">
            <Sparkles className="h-4 w-4 text-electric" />
            Comprehensive Build
          </div>
        </div>

        <div className="mt-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {FEATURED_SERVICES.map((service, idx) => (
              <motion.article
                key={service.href ?? service.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * idx }}
                className="group relative overflow-hidden rounded-2xl liquid-glass border border-white/10 hover:border-electric/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] flex flex-col"
              >
                <div className="relative w-full overflow-hidden aspect-[4/3] sm:aspect-[16/9]">
                  <Link
                    href={service.href}
                    className="absolute inset-0 z-10"
                    aria-label={`View ${service.title}`}
                  >
                    <span className="sr-only">View {service.title}</span>
                  </Link>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover saturate-[0.85] transition duration-700 group-hover:scale-105 group-hover:saturate-100"
                    sizes="(min-width: 1024px) 320px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent pointer-events-none" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Link
                      href={service.href}
                      className="text-xl font-light text-white group-hover:text-electric transition-colors"
                    >
                      {service.title}
                    </Link>
                    <ArrowUpRight className="h-5 w-5 text-white/70 group-hover:text-electric transition-colors" />
                  </div>
                  <p className="text-sm font-light leading-relaxed text-white/80 mb-8">
                    {service.description}
                  </p>

                  <Button
                    asChild
                    variant="ghost"
                    className="mt-auto w-full text-white hover:text-electric border border-white/5 bg-white/5 hover:border-electric/30 backdrop-blur-md transition-all"
                  >
                    <Link
                      href={service.href}
                      className="tracking-widest uppercase text-[10px] font-bold"
                    >
                      {service.cta}
                    </Link>
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
