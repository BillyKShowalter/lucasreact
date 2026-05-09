"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ClipboardCheck, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

const TRUST_ITEMS = [
  { label: "Licensed", icon: BadgeCheck },
  { label: "Insured", icon: ShieldCheck },
  { label: "Local", icon: MapPin },
  { label: "Free Estimates", icon: ClipboardCheck },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.15,
          duration: 1.4,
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
          className="contrast-110 object-cover saturate-[0.88]"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/35 to-black/20" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
      </motion.div>

      <div className="container relative z-10 flex min-h-[100svh] items-center px-6 pb-24 pt-36 sm:pt-40 lg:pb-28">
        <div className="max-w-5xl">
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 40, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mb-6 h-px bg-electric"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
            className="font-heading text-5xl font-bold leading-[0.95] tracking-normal text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Precision Remodeling <br />
            <span className="bg-gradient-to-r from-electric via-electricHover to-white bg-clip-text text-transparent">
              & Custom Exteriors.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/80 sm:text-xl md:text-2xl"
          >
            Stop guessing on your remodel. Get exactly what you want, when you
            want it, from a locally owned Terre Haute team with serious skin in
            the game.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.75 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-electric px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-black shadow-[0_18px_45px_rgba(245,158,11,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electricHover hover:shadow-[0_24px_60px_rgba(245,158,11,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              Request Consultation
            </Link>
            <Link
              href={BUSINESS.phoneLink}
              className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/15 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              Call {BUSINESS.phone}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.75 }}
            className="mt-8"
          >
            <ul
              className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
              aria-label="Lucas Construction trust indicators"
            >
              {TRUST_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 rounded-md border border-white/10 bg-black/25 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-md"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-electric" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 z-20 h-32 w-full bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
