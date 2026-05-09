"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const active = TESTIMONIALS[index];

  return (
    <section className="section relative overflow-hidden bg-surface/70">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container px-6">
        <div className="grid gap-8 rounded-lg border border-white/10 bg-black/35 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-8 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:p-10">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-electric" />
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
                Testimonials
              </p>
            </div>
            <h3 className="text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
              Clean jobs, clear timelines, and communication homeowners remember.
            </h3>
            <p className="max-w-2xl text-lg font-light leading-relaxed text-white/70">
              Lucas Construction earns trust by protecting the home, documenting
              progress, and walking every client through the finish details.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-electric">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-electric text-electric" />
              ))}
              <span className="ml-1 text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
                5-star local reputation
              </span>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-white/10 bg-background/95 p-7 text-white shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:border-electric/35 sm:p-8">
            <Quote className="absolute -left-4 -top-3 h-20 w-20 text-electric/10" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent opacity-70" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative z-10 space-y-7"
              >
                <p className="text-xl font-light leading-relaxed text-white/90 sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <div className="border-t border-white/10 pt-5">
                  <p className="text-xl font-semibold tracking-normal text-white">
                    {active.name}
                  </p>
                  <p className="mt-1 text-sm font-light uppercase tracking-[0.16em] text-white/60">
                    {active.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2" aria-hidden="true">
                {TESTIMONIALS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-10 bg-electric" : "w-3 bg-white/35"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous testimonial"
                  className="border-white/20 bg-white/10 text-white hover:border-electric/60 hover:bg-white/15"
                  onClick={() =>
                    setIndex(
                      (prev) =>
                        (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                    )
                  }
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next testimonial"
                  className="border-white/20 bg-white/10 text-white hover:border-electric/60 hover:bg-white/15"
                  onClick={() =>
                    setIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
