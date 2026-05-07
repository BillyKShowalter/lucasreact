"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Home"
          className="relative z-50 h-14 w-52 sm:h-16 sm:w-60 lg:h-20 lg:w-80"
        >
          <Logo className="h-full w-full text-foreground" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/services"
            className="text-sm font-semibold text-white/70 hover:text-foreground transition-colors tracking-wide"
          >
            Services
          </Link>
          <Link
            href="/projects"
            className="text-sm font-semibold text-white/70 hover:text-foreground transition-colors tracking-wide"
          >
            Our Work
          </Link>
          <Link
            href="/blog"
            className="text-sm font-semibold text-white/70 hover:text-foreground transition-colors tracking-wide"
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="text-sm font-semibold text-white/70 hover:text-foreground transition-colors tracking-wide"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-electric text-black text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-electricDark transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)]"
          >
            Get Estimate
          </Link>
        </nav>

        <button
          className="md:hidden z-50 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Mobile Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {isOpen && (
          <div className="absolute top-0 left-0 w-full h-screen bg-background flex flex-col items-center justify-center gap-8 z-40">
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-heading font-bold text-foreground hover:text-electric transition-colors"
            >
              Services
            </Link>
            <Link
              href="/projects"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-heading font-bold text-foreground hover:text-electric transition-colors"
            >
              Our Work
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-heading font-bold text-foreground hover:text-electric transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-heading font-bold text-foreground hover:text-electric transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 px-8 py-4 bg-electric text-black text-lg font-bold tracking-widest uppercase rounded-sm"
            >
              Get Estimate
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
