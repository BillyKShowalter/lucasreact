"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function ServiceArea() {
  return (
    <section className="section">
      <div className="container grid gap-8 rounded-2xl border border-white/10 bg-surface/95 p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-electric">
            Service Area
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Serving Terre Haute and the Wabash Valley
          </h3>
          <p className="mt-3 text-lg text-accent">
            Fast on-site estimates with crews familiar with local codes, HOAs,
            and weather patterns.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {BUSINESS.serviceAreas.map((city, idx) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx }}
                className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-background px-4 py-3"
              >
                <MapPin className="h-4 w-4 text-electric" />
                <p className="text-sm font-semibold text-foreground">{city}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-background/90 border border-white/10 text-white shadow-soft">
          <div className="absolute inset-0 bg-grid-light opacity-20" />
          <div className="relative flex flex-col gap-4 p-8">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em]">
                Fast response
              </span>
              <ArrowUpRight className="h-5 w-5 text-electric" />
            </div>
            <p className="text-2xl font-semibold leading-tight">
              We answer the phone, show up on time, and protect your property
              start to finish.
            </p>
            <p className="text-white/80">
              Expect boot covers, magnetic nail sweeps, protected landscaping,
              and a dedicated project lead on every job.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
