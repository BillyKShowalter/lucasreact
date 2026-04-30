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
    <section className="section bg-background/5">
      <div className="container grid gap-8 rounded-3xl border border-white/10 bg-surface/95 p-8 shadow-[0_25px_45px_rgba(0,0,0,0.18)] lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-electric">
            Testimonials
          </p>
          <h3 className="text-3xl font-semibold text-white sm:text-4xl">
            Homeowners trust our clean jobs, fast timelines, and communication.
          </h3>
          <p className="text-lg text-accent">
            We treat every home like our own—documented progress, protected
            landscaping, and final walkthroughs with zero punch list surprises.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-electric">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-electric text-electric" />
            ))}
            <span className="text-sm font-semibold text-white">
              5-star local reputation
            </span>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-background/95 border border-white/10 text-white p-8 shadow-soft">
          <Quote className="absolute -left-4 -top-2 h-16 w-16 text-white/10" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <p className="text-lg leading-relaxed text-white/90">
                “{active.quote}”
              </p>
              <div>
                <p className="text-xl font-semibold">{active.name}</p>
                <p className="text-sm text-white/70">{active.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-10 bg-electric" : "w-3 bg-white/40"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="border-white/30 bg-white/10 text-white hover:border-white/60"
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
                className="border-white/30 bg-white/10 text-white hover:border-white/60"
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
    </section>
  );
}
