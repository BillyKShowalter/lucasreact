"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { usePathname } from "next/navigation";
import { Menu, PhoneCall } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-3 w-[92%] max-w-6xl rounded-full border border-white/60 bg-white/80 backdrop-blur-lg shadow-soft">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex flex-col items-center gap-1 text-center">
            <Link href="/" className="relative w-32 transition-all duration-200 sm:w-40 md:w-48 lg:w-56">
              <div className="relative h-14 w-full sm:h-16 md:h-18 lg:h-20">
                <Logo fill variant="dark" className="object-contain" />
              </div>
            </Link>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Terre Haute, Indiana</p>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium text-accent transition hover:text-primary",
                  pathname === link.href && "text-primary",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="outline" size="sm">
              <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>
                <PhoneCall className="h-4 w-4" />
                Call {BUSINESS.phone}
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
          </div>

          <div className="flex md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="mt-10 flex flex-col gap-6">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-lg font-semibold text-primary",
                        pathname === link.href ? "text-secondary" : "",
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-3">
                    <Button asChild>
                      <Link href="/contact">Get Free Estimate</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
