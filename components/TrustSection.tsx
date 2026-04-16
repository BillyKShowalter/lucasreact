"use client";

import { motion } from "framer-motion";
import { TRUST_POINTS } from "@/lib/constants";

export function TrustSection() {
  return (
    <section className="section bg-primary/5">
      <div className="container space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Trust</p>
          <h2 className="text-3xl font-semibold text-primary sm:text-4xl">
            Trusted craftsmanship backed by transparent communication
          </h2>
          <p className="max-w-2xl text-lg text-accent">
            We document every project with daily photo updates, quality checklists, and crew leads that keep you in sync from
            the first consultation to final walkthrough.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TRUST_POINTS.map((point, idx) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.07 * idx }}
              className="rounded-2xl border border-white/10 bg-surface/95 p-5 shadow-[0_25px_55px_rgba(0,0,0,0.18)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 border border-white/10 text-electric shadow-[0_0_15px_rgba(245,158,11,0.18)]">
                  <point.icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-primary">{point.title}</p>
              </div>
              <p className="mt-3 text-sm text-white/70">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
