"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  width?: "w-full" | "w-fit";
  direction?: "up" | "down" | "left" | "right";
}

export function Reveal({
  children,
  delay = 0,
  width = "w-full",
  direction = "up",
}: RevealProps) {
  const initial = {
    opacity: 0,
    x: direction === "left" ? 30 : direction === "right" ? -30 : 0,
    y: direction === "up" ? 30 : direction === "down" ? -30 : 0,
    scale: 0.98,
  };
  return (
    <motion.div
      className={width}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
