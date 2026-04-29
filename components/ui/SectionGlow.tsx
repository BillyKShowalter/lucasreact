"use client";

import { motion } from "framer-motion";

export function SectionGlow() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{
          opacity: [0.05, 0.12, 0.05],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-electric/20 blur-[120px] rounded-full"
      />
    </div>
  );
}
