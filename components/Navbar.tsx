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
  <div className="mx-auto mt-4 w-[95%] max-w-7xl rounded-full liquid-glass">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="relative transition-opacity hover:opacity-80">
              <div className="relative h-10 w-32 sm:h-12 sm:w-40 md:w-48">
                <Logo fill variant="white" className="object-contain" />
              </div>
            </Link>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-light tracking-wide text-gray-300 transition-colors hover:text-white",
                  pathname === link.href && "text-white font-medium",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="ghost" size="sm" className="text-primaryLight hover:text-electric transition-colors">
              <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="tracking-wider">
                <PhoneCall className="h-4 w-4 mr-2" />
                {BUSINESS.phone}
              </Link>
            </Button>
            <div className="btn-electric-glass text-sm">
              <Link href="/contact">INITIALIZE ESTIMATE</Link>
            </div>
          </div>

          <div className="flex md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-black/95 text-gray-200 p-6">
                <div className="mt-4 flex flex-col gap-6">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-lg font-light tracking-wide text-gray-200 hover:text-white",
                        pathname === link.href && "text-white font-medium",
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-3 mt-2">
                    <Button asChild className="w-full" variant="ghost">
                      <Link href="/contact" className="w-full text-center">Request Access</Link>
                    </Button>
                    <Button asChild variant="ghost" className="w-full text-gray-200">
                      <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="w-full text-center">{BUSINESS.phone}</Link>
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
