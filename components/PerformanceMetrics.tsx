"use client";

import { useEffect } from "react";
import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from "web-vitals";

const sendWebVitals = (metric: Metric) => {
  const payload = {
    name: metric.name,
    value: metric.value,
    delta: metric.delta,
    id: metric.id,
    page: window.location.pathname,
    href: window.location.href,
    timestamp: Date.now(),
  };

  if (process.env.NODE_ENV !== "production") {
    console.debug("Web Vitals:", payload);
  }

  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/web-vitals", blob);
  } else {
    void fetch("/api/web-vitals", {
      body,
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};

export function PerformanceMetrics() {
  useEffect(() => {
    onCLS(sendWebVitals);
    onINP(sendWebVitals);
    onLCP(sendWebVitals);
    onFCP(sendWebVitals);
    onTTFB(sendWebVitals);
  }, []);

  return null;
}
