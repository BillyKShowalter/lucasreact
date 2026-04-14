"use client";

import Link from "next/link";
import { PhoneCall, PenLine } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function LeadButtons() {
  const phoneHref = BUSINESS.phoneLink || `tel:${BUSINESS.phone.replace(/-/g, "")}`;

  return (
    <div className="fixed bottom-6 right-4 z-[100] flex flex-col items-end gap-3 sm:right-6 sm:bottom-8">
      <Link
        href="/contact"
  className="group flex items-center gap-3 rounded-sm bg-surface/80 backdrop-blur-xl border border-white/10 px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-foreground shadow-2xl transition-all hover:border-electric/50 hover:bg-surface"
      >
        <PenLine className="h-4 w-4 text-electric group-hover:scale-110 transition-transform" />
        <span className="hidden sm:inline">Get Estimate</span>
      </Link>

      <Link
        href={phoneHref}
  className="group flex h-14 w-14 items-center justify-center rounded-sm bg-electric text-black shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 hover:bg-electricDark hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
        aria-label="Call now"
      >
        <PhoneCall className="h-6 w-6" />
      </Link>
    </div>
  );
}
