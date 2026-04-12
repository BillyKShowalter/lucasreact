"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export function SplashScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock the scroll while loading
    document.body.style.overflow = "hidden";
    
    // The animation lasts 2.2 seconds before revealing the site
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 2200); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(15px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* The Logo, sized up for the center of the screen */}
            <Logo 
              className="h-16 w-64 sm:h-20 sm:w-80 object-contain text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" 
              wordmark={true} 
            />
            
            {/* A premium "laser line" that draws itself under the logo */}
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ delay: 0.6, duration: 1, ease: "easeInOut" }}
              className="h-[1px] bg-gradient-to-r from-transparent via-electric to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
