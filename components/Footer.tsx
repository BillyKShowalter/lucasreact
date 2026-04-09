import Link from "next/link";
import Logo from "@/components/Logo";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Link href="/" aria-label="Return to home" className="relative block h-16 w-40 sm:h-18 sm:w-48">
            <div className="relative h-full w-full">
              <Logo fill variant="dark" className="object-contain" />
            </div>
          </Link>
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Lucas Construction</p>
          <p className="text-lg font-semibold text-primary">{BUSINESS.location}</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-accent">
            <PhoneCall className="h-4 w-4" />
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="font-semibold text-primary">
              {BUSINESS.phone}
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-accent">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex gap-3">
          <Link href="/#" aria-label="Social link 1" className="rounded-full border border-gray-200 p-2 hover:border-secondary">
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/#" aria-label="Social link 2" className="rounded-full border border-gray-200 p-2 hover:border-secondary">
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div className="border-t border-gray-200 bg-background">
        <div className="container flex flex-col gap-2 py-4 text-xs text-accent sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Licensed • Insured • Free Estimates</p>
        </div>
      </div>
    </footer>
  );
}
