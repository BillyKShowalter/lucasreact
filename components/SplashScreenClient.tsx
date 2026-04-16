"use client";

import { useEffect } from "react";

export default function SplashScreenClient() {
  useEffect(() => {
    const splash = document.getElementById("splash-screen");

    document.body.style.overflow = "hidden";

    const hideTimer = window.setTimeout(() => {
      if (splash) {
        splash.style.opacity = "0";
      }
      document.body.style.overflow = "auto";
    }, 2200);

    const removeTimer = window.setTimeout(() => {
      if (splash) {
        splash.style.display = "none";
      }
    }, 3000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return null;
}
