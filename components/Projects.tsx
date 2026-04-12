"use client";

import { motion } from "framer-motion";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Hammer, CheckCircle } from "lucide-react";

type ShowcaseEntry = {
  id: string;
  title: string;
  description: string;
  tags: string;
  stat: string;
  statIcon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  before: string;
  after: string;
  align?: "left" | "right";
};

const SHOWCASE_DATA: ShowcaseEntry[] = [
  {
    id: "roofing",
    title: "From Weathered to Watertight",
    description: "Old, worn roofing and faded siding replaced with a clean, durable exterior built to handle the toughest Indiana seasons.",
    tags: "Roofing • Siding • Exterior",
    stat: "Completed in 3 Days",
    statIcon: Clock,
    before: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop",
    align: "left",
  },
  {
    id: "kitchen",
    title: "Custom Cabinets & Kitchen Overhaul",
    description: "A full interior transformation turning a cramped, dated layout into a modern, open kitchen featuring premium custom cabinetry and an oversized island.",
    tags: "Custom Cabinets • Interior • Remodel",
    stat: "Full Architectural Transformation",
    statIcon: Hammer,
    before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2000&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=2000&auto=format&fit=crop",
    align: "right",
  },
  {
    id: "deck",
    title: "Premium Patio & Outdoor Escape",
    description: "A basic backyard footprint transformed into a high-end custom patio and deck system designed for relaxing and hosting year-round.",
    tags: "Patios • Decks • Outdoor Living",
    stat: "Custom Built Structure",
    statIcon: CheckCircle,
    before: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?q=80&w=2000&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1524143469149-a29d665b1bc8?q=80&w=2000&auto=format&fit=crop",
    align: "left",
  },
];

export function Projects() {
  return (
    <section className="py-24 relative bg-background border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <span className="h-[1px] w-8 bg-electric" />
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-electric">Project Case Studies</p>
            <span className="h-[1px] w-8 bg-electric" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-light tracking-tight text-white mb-6"
          >
            Proof of <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">Execution.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primaryDark font-light text-lg leading-relaxed"
          >
            We don’t just talk about quality. We document it. Slide to reveal the dramatic difference professional engineering makes.
          </motion.p>
        </div>

        <div className="space-y-28">
          {SHOWCASE_DATA.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i }}
              className="grid items-center gap-10 lg:gap-16 lg:grid-cols-2"
            >
              {/* Image Slider */}
              <div className={`${item.align === 'left' ? 'order-1' : 'order-1 lg:order-2'} `}>
                <BeforeAfterSlider before={item.before} after={item.after} />
              </div>

              {/* Text Content */}
              <div className={`${item.align === 'left' ? 'order-2' : 'order-2 lg:order-1'} max-w-xl`}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric mb-3">{item.tags}</p>
                <h3 className="text-3xl font-light text-white mb-4 leading-tight">{item.title}</h3>
                <p className="text-primaryLight font-light leading-relaxed mb-8">{item.description}</p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-t border-white/10 pt-6">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white uppercase tracking-wider shadow-soft">
                    <item.statIcon className="h-4 w-4 text-electric" />
                    {item.stat}
                  </span>

                  <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold text-electric hover:text-white transition-colors uppercase tracking-widest group">
                    Request Similar Build <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
