"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* 1. CINEMATIC BACKGROUND REVEAL */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{
          delay: 1.8,
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/lucas-construction-main-hero.webp"
          alt="Lucas Construction Precision Build"
          fill
          priority
          quality={75}
          sizes="100vw"
          className="object-cover"
        />
        {/* AUDIT FIX: Added lightening overlay using mix-blend-overlay */}
        <div className="absolute inset-0 bg-white/10 mix-blend-overlay z-10" />
        {/* The "Dim" Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />
      </motion.div>

      {/* 2. TEXT & COPY REVEAL */}
      <div className="container relative z-10 h-full flex flex-col justify-center px-6">
        <div className="max-w-4xl">
          {/* Subtle Line Prefix */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 40, opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="h-[1px] bg-electric mb-6"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white tracking-tight leading-[0.9]"
          >
            Precision exterior <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-white/80">
              renovations.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 1 }}
            className="mt-8 max-w-xl text-lg md:text-xl text-white/70 font-light leading-relaxed"
          >
            Stop guessing on your remodel. Get exactly what you want, when you
            want it, from a local team with serious skin in the game.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.8 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Link
              href="/contact"
              className="btn-electric-glass px-10 py-5 text-xs"
            >
              Request Consultation
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Visual Bottom Shadow to blend into next section */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
