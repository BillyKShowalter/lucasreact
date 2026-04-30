"use client";

import Link from "next/link";
import { PhoneCall, PenLine } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function LeadButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <Link
        href={BUSINESS.phoneLink}
        aria-label={`Call ${BUSINESS.name}`}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-electric text-black shadow-xl"
      >
        <PhoneCall className="h-6 w-6" />
        <span className="sr-only">Call Lucas Construction</span>
      </Link>

      <Link
        href="/contact"
        aria-label="Request a free estimate"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white shadow-xl"
      >
        <PenLine className="h-6 w-6" />
        <span className="sr-only">Request a free estimate</span>
      </Link>
    </div>
  );
}
