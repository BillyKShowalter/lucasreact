"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const hideTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    const restoreTimer = window.setTimeout(() => {
      document.body.style.overflow = "auto";
    }, 3000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(restoreTimer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          id="splash-screen"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <div className="relative flex w-full max-w-[1600px] flex-col items-center gap-6 px-6">
            <Logo className="w-full max-w-[1200px] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" />

            <div className="h-[1px] w-full max-w-xl bg-gradient-to-r from-transparent via-electric to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
