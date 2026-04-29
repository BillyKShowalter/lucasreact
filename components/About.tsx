"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PROCESS_STEPS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { MapPin } from "lucide-react";

export function About() {
  // A moody, high-end shot of craftsmanship/woodworking tools
  const craftImage = "/images/terre-haute-custom-cabinets-service-1024.webp";

  return (
    <>
      <section className="section py-24 relative z-10">
        <div className="container max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* ========================================= */}
          {/* LEFT SIDE: Craftsmanship & Owner's Promise */}
          {/* ========================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] bg-white/10 text-white shadow-[0_0_35px_rgba(0,0,0,0.25)] min-h-[600px] flex flex-col justify-end"
          >
            <div className="absolute inset-0 z-0">
              <Image
                src={craftImage}
                alt="Lucas Construction Craftsmanship in Terre Haute"
                fill
                className="object-cover saturate-[0.7]"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/5" />
            </div>

            {/* The "Owner's Commitment" Card (Swap background image with Owner portrait later) */}
            <div className="relative z-10 p-8 sm:p-10 w-[95%] sm:w-[85%] mx-auto mb-8 liquid-glass border border-white/10 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-4 w-4 text-electric" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-electric font-bold">
                  Locally Rooted
                </p>
              </div>
              <h3 className="text-2xl sm:text-3xl font-light leading-tight tracking-tight text-white mb-4">
                {`"We don't just work in the Wabash Valley. We live here. Our reputation is built on every nail we drive."`}
              </h3>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                <div>
                  <p className="text-white font-bold tracking-wide">
                    The Lucas Standard
                  </p>
                  <p className="text-xs text-foreground font-light uppercase tracking-widest mt-1">
                    Founding Principle
                  </p>
                </div>
                <Button
                  asChild
                  variant="ghost"
                  className="text-xs tracking-widest text-foreground hover:text-electric transition-colors border border-white/10 bg-white/5"
                >
                  <Link href="/projects">View Our Work</Link>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* ========================================= */}
          {/* RIGHT SIDE: The Local Process */}
          {/* ========================================= */}
          <div className="space-y-10">
            <div className="border-b border-white/10 pb-8">
              <div className="flex items-center space-x-4 mb-4">
                <div className="h-[1px] w-8 bg-electric"></div>
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-electric">
                  Terre Haute&apos;s Choice
                </p>
              </div>
              <h3 className="text-4xl font-light tracking-tight text-white sm:text-5xl leading-tight">
                The Commission{" "}
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">
                  Process
                </span>
              </h3>
              <p className="mt-6 text-lg font-light text-foreground tracking-wide leading-relaxed">
                Whether managing local building codes or sourcing materials for
                a custom kitchen, we provide total transparency from concept to
                completion.
              </p>
            </div>

            <div className="grid gap-4">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.title} delay={0.1 * idx} direction="left">
                  <div className="group relative rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md p-6 transition-all duration-300 hover:border-electric/30 hover:bg-white/20 overflow-hidden">
                    {/* Subtle hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-electric/0 via-electric/0 to-electric/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10 flex gap-4">
                      <span className="text-xl font-bold text-electric/30 group-hover:text-electric transition-colors">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-bold tracking-widest uppercase text-white mb-2">
                          {step.title}
                        </p>
                        <p className="text-sm font-light leading-relaxed text-foreground group-hover:text-white transition-colors">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust section removed here to prevent duplication on the home page. */}
    </>
  );
}
