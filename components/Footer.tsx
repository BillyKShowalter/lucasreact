import Link from "next/link";
import Logo from "@/components/Logo";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/95 text-gray-200">
      <div className="container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Link href="/" aria-label="Return to home" className="relative block h-12 w-36 sm:h-14 sm:w-48">
            <div className="relative h-full w-full">
              <Logo fill variant="white" className="object-contain" />
            </div>
          </Link>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-300">Lucas Construction</p>
          <p className="text-lg font-semibold text-gray-100">{BUSINESS.location}</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
            <PhoneCall className="h-4 w-4" />
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="font-semibold text-gray-100">
              {BUSINESS.phone}
            </Link>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-300 hover:text-white focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-3">
          <Link href="/#" aria-label="Social link 1" className="rounded-full border border-white/10 p-3 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-primary">
            <ArrowUpRight className="h-4 w-4 text-gray-200" />
          </Link>
          <Link href="/#" aria-label="Social link 2" className="rounded-full border border-white/10 p-3 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-primary">
            <ArrowUpRight className="h-4 w-4 text-gray-200" />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/6 bg-black/90">
        <div className="container flex flex-col gap-2 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="text-gray-400">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="text-gray-400">Licensed • Insured • Free Estimates</p>
        </div>
      </div>
    </footer>
  );
}
