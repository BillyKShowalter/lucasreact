import Link from "next/link";
import Logo from "@/components/Logo";
import { ArrowRight, Phone, MapPin, Mail } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Subtle bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-electric/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* ========================================= */}
          {/* COLUMN 1: Branding & Mission */}
          {/* ========================================= */}
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              aria-label="Lucas Construction home"
              className="relative h-12 w-52 group transition-transform duration-300 hover:scale-105"
            >
              <Logo className="h-12 w-52 object-contain object-left drop-shadow-md" />
            </Link>
            <p className="text-white/70 text-sm font-light leading-relaxed max-w-xs">
              Precision engineered spaces across Terre Haute and the Wabash
              Valley. Zero compromises from foundation to finish.
            </p>
          </div>

          {/* COLUMN 2: Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-2">
              Explore
            </h4>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-electric transition-colors text-sm font-light w-fit"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* COLUMN 3: Contact & Address */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-2">
              Contact
            </h4>
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center gap-3 text-slate-300 hover:text-electric transition-colors text-sm font-light w-fit group"
            >
              <Phone className="h-4 w-4 group-hover:scale-110 transition-transform" />{" "}
              {BUSINESS.phone}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-3 text-slate-300 hover:text-electric transition-colors text-sm font-light w-fit group break-all"
            >
              <Mail className="h-4 w-4 shrink-0 group-hover:scale-110 transition-transform" />{" "}
              {BUSINESS.email}
            </a>
            <div className="flex items-start gap-3 text-slate-300 text-sm font-light mt-1">
              <MapPin className="h-4 w-4 shrink-0 mt-1" />
              <span>
                {BUSINESS.address} <br />
                {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
              </span>
            </div>
          </div>

          {/* ========================================= */}
          {/* COLUMN 4: Hardened CTA Layout */}
          {/* ========================================= */}
          <div className="flex flex-col gap-4 lg:items-end justify-start h-full">
            <div className="lg:text-right w-full">
              <h4 className="text-white text-2xl font-light tracking-tight mb-1">
                Ready to Build?
              </h4>
              <p className="text-white/70 text-sm font-light mb-4">
                Secure your project timeline today.
              </p>
            </div>

            <Link
              href="/contact"
              className="btn-electric-glass px-6 py-4 text-[11px] font-bold tracking-widest flex items-center justify-center gap-3 w-full sm:w-[240px] shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all group whitespace-nowrap"
            >
              REQUEST ESTIMATE{" "}
              <ArrowRight className="h-4 w-4 shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-white/5 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] uppercase tracking-widest">
            <p className="font-bold">
              © {new Date().getFullYear()} {BUSINESS.legalName} d/b/a{" "}
              {BUSINESS.name}. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-electric transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-electric transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
