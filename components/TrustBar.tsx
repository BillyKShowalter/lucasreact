"use client";

import { motion } from "framer-motion";
import { TRUST_POINTS } from "@/lib/constants";

export function TrustBar() {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white/80 p-5 shadow-soft backdrop-blur md:grid-cols-4">
      {TRUST_POINTS.map((item, idx) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 * idx }}
          className="flex items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-soft">
            <item.icon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-primary">{item.title}</p>
            <p className="text-xs text-accent">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
