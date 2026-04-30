"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneCall, ArrowRight } from "lucide-react";
import { CTA_PRIMARY, BUSINESS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl bg-background/95 text-white shadow-soft border border-white/10"
        >
          <div className="grid gap-6 px-8 py-10 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-electric">
                Estimate
              </p>
              <h3 className="text-3xl font-semibold sm:text-4xl">
                {CTA_PRIMARY.title}
              </h3>
              <p className="text-lg text-white/80">{CTA_PRIMARY.description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button
                asChild
                size="lg"
                variant="dark"
                className="bg-electric hover:bg-electricDark"
              >
                <Link href="/contact">
                  Get Free Estimate <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:border-white/60"
              >
                <Link href={BUSINESS.phoneLink}>
                  <PhoneCall className="mr-2 h-5 w-5" /> Call {BUSINESS.phone}
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
