"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/constants";

type HeroProps = {
  imageUrl: string;
};

export function Hero({ imageUrl }: HeroProps) {
  const [videoErrored, setVideoErrored] = useState(false);

  return (
    <section className="relative min-h-[80vh] overflow-hidden rounded-[28px] bg-primary text-white">
      <div className="absolute inset-0">
        {/* Poster image as fallback / poster */}
        <Image
          src={imageUrl}
          alt="Roofing and exteriors project"
          fill
          priority
          className={`object-cover transition-opacity duration-500 ${videoErrored ? 'opacity-100' : 'opacity-0'}`}
          sizes="100vw"
        />
        {/* Autoplaying background video (muted) — browsers allow autoplay when muted */}
        {!videoErrored && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={imageUrl}
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setVideoErrored(true)}
          >
            <source src="/videos/hero-loop.webm" type="video/webm" />
            <source src="/videos/hero-loop.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/55 to-primary/70" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-center px-6 pb-16 pt-28 sm:px-10 lg:px-14">
        <div className="mb-6 flex items-center gap-3">
          <div className="relative h-12 w-36">
            <Image src="/images/logo.svg" alt="Lucas Construction" fill sizes="200px" className="object-contain drop-shadow-lg" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-sm uppercase tracking-[0.28em] text-white/80"
          >
            Terre Haute • Wabash Valley
          </motion.p>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium"
        >
          Terre Haute, IN • Roofing • Exteriors • Remodels • Decks
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Terre Haute’s Exterior & Construction Experts
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mt-5 max-w-2xl text-lg text-white/85"
        >
          Roofing & exteriors are our top priority—plus remodels, additions, decks, and new construction built
          with clean job sites, clear communication, and zero shortcuts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <Button asChild size="lg" variant="dark" className="shadow-soft">
            <Link href="/contact">Get Free Estimate</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/30">
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
