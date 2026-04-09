"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { BUSINESS, PROCESS_STEPS } from "@/lib/constants";
import { TrustSection } from "@/components/TrustSection";

export function About() {
  return (
    <>
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-primary text-white shadow-soft"
          >
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80"
                alt="Construction team"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/85" />
            </div>
            <div className="relative z-10 space-y-4 p-10">
              <p className="text-sm uppercase tracking-[0.25em] text-secondary">About</p>
              <h3 className="text-3xl font-semibold leading-tight">
                Built on clean job sites, clear communication, and craftsmanship.
              </h3>
              <p className="text-lg text-white/85">
                Every project gets a dedicated lead, photo updates, protected landscaping, and a tidy site at the end of
                each day.
              </p>
              <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:border-white/60">
                Why homeowners choose {BUSINESS.name}
              </Button>
            </div>
          </motion.div>

          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Process</p>
              <h3 className="mt-3 text-3xl font-semibold text-primary">Our proven build process</h3>
              <p className="mt-3 text-lg text-accent">
                No surprises. You’ll know the schedule, the crew on-site, and how we protect your property at each
                phase.
              </p>
            </div>
            <div className="grid gap-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
                  <p className="text-sm font-semibold text-secondary">{step.title}</p>
                  <p className="mt-1 text-sm text-accent">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <TrustSection />
    </>
  );
}
