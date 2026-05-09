"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneCall, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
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
          className="overflow-hidden rounded-3xl bg-background/95 text-white shadow-soft border border-white/10 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-electric/10 to-transparent pointer-events-none" />
          <div className="grid gap-8 px-8 py-12 lg:grid-cols-[1.2fr,0.8fr] lg:items-center relative z-10">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-electric flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Trusted in the Wabash Valley
              </p>
              <h3 className="text-3xl font-semibold sm:text-4xl text-foreground">
                {CTA_PRIMARY.title}
              </h3>
              <p className="text-lg text-muted">
                Stop living with a space that doesn&apos;t work for you. From emergency roof repairs to full custom remodels, we guarantee transparent pricing, zero high-pressure sales tactics, and craftsmanship that lasts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <span className="flex items-center gap-2 text-sm text-muted">
                  <CheckCircle2 className="h-4 w-4 text-electric" /> Fully Licensed & Insured
                </span>
                <span className="flex items-center gap-2 text-sm text-muted">
                  <CheckCircle2 className="h-4 w-4 text-electric" /> 1-Year Workmanship Warranty
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-col justify-center">
              <Button
                asChild
                size="lg"
                variant="dark"
                className="bg-electric text-black hover:bg-white hover:text-black w-full text-lg h-14"
              >
                <Link href="/contact">
                  Schedule Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/5 text-foreground hover:bg-white/10 hover:text-white w-full text-lg h-14"
              >
                <Link href={BUSINESS.phoneLink}>
                  <PhoneCall className="mr-2 h-5 w-5 text-electric" /> Call {BUSINESS.phone}
                </Link>
              </Button>
              <p className="text-center text-xs text-muted mt-2">
                Typically responds within 24 hours.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
