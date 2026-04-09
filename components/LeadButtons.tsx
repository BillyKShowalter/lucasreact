"use client";

import Link from "next/link";
import { PhoneCall, PenLine } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function LeadButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col gap-3 sm:right-6">
      <Link
        href="/contact"
        className="flex items-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-secondaryDark"
      >
        <PenLine className="h-4 w-4" />
        Get Free Estimate
      </Link>
      <Link
        href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}
        className="flex items-center justify-center rounded-full bg-primary p-3 text-white shadow-soft transition hover:bg-primaryLight"
        aria-label="Call now"
      >
        <PhoneCall className="h-5 w-5" />
      </Link>
    </div>
  );
}
