"use client";

import { motion } from "framer-motion";

const processSteps = [
  {
    id: "01",
    title: "Site visit & assessment",
    description: "Walk-through with measurements, moisture checks, and aerial capture if needed.",
  },
  {
    id: "02",
    title: "Design & proposal",
    description: "Options for materials, timelines, and warranty in a clean, itemized estimate.",
  },
  {
    id: "03",
    title: "Build & protect",
    description: "Protected landscaping, tidy work zones, and proactive updates each day.",
  },
  {
    id: "04",
    title: "Final walk-through",
    description: "Punch list completed, photos delivered, and warranty registered.",
  },
];

export function ProcessTimeline() {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="relative">
        <div className="absolute left-[28px] md:left-[42px] top-0 bottom-0 w-[2px] bg-white/10" />

        <div className="space-y-12 md:space-y-16">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex items-start gap-6 md:gap-10"
            >
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-14 w-14 md:h-20 md:w-20 items-center justify-center rounded-full bg-background border border-white/10 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                  <span className="text-lg md:text-2xl font-heading font-extrabold text-electric">
                    {step.id}
                  </span>
                </div>
              </div>

              <div className="flex-1 pt-2 md:pt-4">
                <div className="bg-surface border border-white/5 rounded-2xl p-6 md:p-8 hover:border-electric/30 transition-colors duration-500 shadow-lg">
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm md:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
