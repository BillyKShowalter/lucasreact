"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type InnerPageHeroProps = {
  title: string;
  description: string;
  image: string;
};

export function InnerPageHero({
  title,
  description,
  image,
}: InnerPageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-center pt-32 sm:pt-40 pb-12 overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Overlay: subtle darkening for text legibility WITHOUT blur to keep image sharp */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container relative z-10 px-6 mt-12">
        <div className="max-w-3xl">
          {/* Animated Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            {title}
          </motion.h1>

          {/* Animated Description (Delayed slightly so it follows the title) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="text-xl text-white/80 font-light leading-relaxed"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
