"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { SERVICES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

type Service = (typeof SERVICES)[number];

export function Services() {
  const buildSrcsets = (imagePath?: string | null) => {
    if (!imagePath) return null;
    // expect paths like /images/name.ext
    const m = imagePath.match(/^\/images\/(.+)\.(png|jpe?g|webp)$/i);
    if (!m) return null;
    const basename = m[1];
    const ext = m[2];
    const widths = [320, 640, 1024];
    const webp = widths.map((w) => `/images/${basename}-${w}.webp ${w}w`).join(', ');
    const fallback = widths.map((w) => `/images/${basename}-${w}.${ext} ${w}w`).join(', ');
    const largestFallback = `/images/${basename}-1024.${ext}`;
    return { webp, fallback, largestFallback };
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Services</p>
            <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">Specialized in exteriors first</h2>
            <p className="mt-3 max-w-2xl text-lg text-accent">
              Roofing & exteriors are priority one, backed by remodels, additions, new builds, and custom decks. Every
              scope is documented with daily photo updates, protected landscaping, and clear timelines so you know what’s
              happening at every milestone.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-primary text-white px-4 py-2 text-sm">
            <Sparkles className="h-4 w-4" />
            Roofing focus
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[32px] border border-gray-100 bg-gradient-to-br from-white via-primary/10 to-white p-1 shadow-xl">
          <div className="rounded-[28px] bg-white p-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service: Service, idx) => (
                <motion.article
                  key={service.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="relative h-40 w-full overflow-hidden">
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
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 320px, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent" />
                    {service.highlight && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-secondary text-white px-3 py-1 text-xs font-semibold shadow-soft">
                        Priority
                      </span>
                    )}
                  </div>
                  <div className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-primary">
                        <Link href={service.href}>{service.title}</Link>
                      </h3>
                      <ArrowUpRight className="h-5 w-5 text-secondary" />
                    </div>
                    <p className="line-clamp-3 text-sm leading-relaxed text-accent">{service.description}</p>
                    <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-background">
                      {(() => {
                        const s = buildSrcsets(service.thumbnail ?? service.image);
                        if (s) {
                          return (
                            <picture>
                              <source type="image/webp" srcSet={s.webp} sizes="(min-width: 1024px) 320px, 100vw" />
                              <img
                                src={s.largestFallback}
                                srcSet={s.fallback}
                                alt={`${service.title} project preview`}
                                width={640}
                                height={360}
                                className="h-36 w-full object-cover"
                              />
                            </picture>
                          );
                        }
                        return (
                          <Image
                            src={service.thumbnail ?? service.image}
                            alt={`${service.title} project preview`}
                            width={640}
                            height={360}
                            className="h-36 w-full object-cover"
                            sizes="(min-width: 1024px) 320px, 100vw"
                            priority={false}
                            style={
                              service.focalPoint
                                ? { objectPosition: `${service.focalPoint.x}% ${service.focalPoint.y}%` }
                                : undefined
                            }
                          />
                        );
                      })()}
                    </div>
                    <Button asChild variant="outline" size="sm" className="mt-auto">
                      <Link href={service.href}>{service.cta}</Link>
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="mt-6 text-sm text-accent">
              No matter the service, we pair protective measures with on-site documentation so you stay informed without
              chasing updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
