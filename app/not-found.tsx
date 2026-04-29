"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-6">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.15, 0.25, 0.15],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-[400px] w-[400px] rounded-full bg-electric/20 blur-[120px]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="scale-125 md:scale-150">
            <Logo />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-md"
        >
          <h1 className="font-heading text-6xl md:text-8xl font-bold text-white tracking-tighter mb-4">
            404
          </h1>
          <p className="text-electric font-bold tracking-[0.3em] uppercase text-xs mb-6">
            Project Path Not Found
          </p>
          <p className="text-muted text-sm md:text-base leading-relaxed mb-12 font-light">
            The coordinate you are looking for doesn&apos;t exist in our current
            scope. Let&apos;s get you back to the main site.
          </p>

          <Link
            href="/"
            className="btn-electric-glass inline-flex items-center gap-3 px-8 py-4 text-[10px] font-bold tracking-widest uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </main>
  );
}
