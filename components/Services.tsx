"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type ChatService = {
  title: string;
  hook: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  focalPoint?: { x: number; y: number };
  highlight?: boolean;
};

const CHATGPT_SERVICES: ChatService[] = [
  {
    title: "Roofing & Exteriors",
    hook: "Protect What Matters Most",
    description: "Your home’s first defense starts here. We install roofing and siding systems built to handle Indiana weather and look sharp doing it.",
    cta: "Explore Roofing & Exteriors",
    href: "/services/roofing",
    // Premium modern exterior shot
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "Remodels & Custom Cabinets",
    hook: "Upgrade the Way You Live",
    description: "Whether it’s a full kitchen overhaul or custom cabinetry, we turn ideas into functional, breathtaking living areas.",
    cta: "View Custom Remodels",
    href: "/services/kitchen-bath-remodels", // Updated route based on your sitemap
    // High-end custom kitchen cabinetry shot
    image: "https://images.unsplash.com/photo-1556910103-1c02745a828b?q=80&w=2000&auto=format&fit=crop",
    highlight: true, // Tagging this as "Priority" for margin
  },
  {
    title: "Patios & Outdoor Living",
    hook: "Bring the Inside Out",
    description: "Custom patios, decks, and outdoor spaces designed for relaxing, hosting, and making the most of your home year-round.",
    cta: "See Patio Projects",
    href: "/services/patios", // Updated route based on your sitemap
    // Stunning twilight patio shot
    image: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=2000&auto=format&fit=crop",
    highlight: true, // Tagging this as "Priority" for margin
  },
  {
    title: "New Construction",
    hook: "Built from the Ground Up",
    description: "From concept to completion, we deliver new builds with the same absolute precision and attention to detail as our remodels.",
    cta: "Start a New Build",
    href: "/services/new-construction",
    // Clean architectural framing/blueprint shot to build trust
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop",
  },
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container relative z-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-8">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-[1px] w-8 bg-electric"></div>
              <p className="text-xs font-light uppercase tracking-[0.4em] text-electric">Expertise</p>
            </div>
            <h2 className="text-3xl font-light tracking-tight text-white sm:text-5xl">
              Capabilities & <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">Execution</span>
            </h2>
            <p className="mt-4 text-lg font-light text-primaryDark tracking-wide">
              From premium exterior overhauls to complete custom kitchen and patio builds. We deliver flawless execution, backed by total pricing transparency.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-sm bg-white/5 border border-white/10 text-primaryLight px-4 py-2 text-xs font-light tracking-widest uppercase backdrop-blur-md shadow-soft">
            <Sparkles className="h-4 w-4 text-electric" />
            Comprehensive Build
          </div>
        </div>

        <div className="mt-12">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
              {CHATGPT_SERVICES.map((service: ChatService, idx) => (
                <motion.article
                  key={service.href ?? service.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx }}
                  className="group relative overflow-hidden rounded-2xl liquid-glass border border-white/10 hover:border-electric/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,210,255,0.1)] flex flex-col"
                >
                  <div className="relative h-48 w-full overflow-hidden">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    
                    {service.highlight && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-sm bg-black/60 border border-electric/50 backdrop-blur-md text-electric px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-lg z-20">
                        Priority Focus
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Link href={service.href} className="text-xl font-light text-white group-hover:text-electric transition-colors">
                        {service.title}
                      </Link>
                      <ArrowUpRight className="h-5 w-5 text-primaryDark group-hover:text-electric transition-colors" />
                    </div>
                    <p className="text-sm font-light leading-relaxed text-primaryDark mb-8">{service.description}</p>

                    <Button asChild variant="ghost" className="mt-auto w-full text-primaryLight hover:text-electric border border-white/5 bg-white/5 hover:border-electric/30 backdrop-blur-md transition-all">
                      <Link href={service.href} className="tracking-widest uppercase text-[10px] font-bold">{service.cta}</Link>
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
