import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface BlogCTAProps {
  title?: string;
  description?: string;
  href?: string;
  ctaText?: string;
}

export function BlogCTA({
  title = "Ready to start your project?",
  description = "Get a free, no-obligation estimate for your Terre Haute home. We respond within 24 hours.",
  href = "/contact",
  ctaText = "Get My Free Estimate",
}: BlogCTAProps) {
  return (
    <div className="group relative mb-8 mt-12 overflow-hidden rounded-3xl border border-electric/20 bg-gradient-to-br from-surface to-background p-8 shadow-2xl">
      <div className="absolute inset-0 bg-grid-light opacity-5" />
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-electric/10 blur-3xl transition-colors duration-500 group-hover:bg-electric/20" />

      <div className="relative space-y-4">
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="max-w-xl leading-relaxed text-muted">{description}</p>
        <div className="pt-2">
          <Button
            asChild
            className="h-12 rounded-full px-8 text-base font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]"
          >
            <Link href={href} className="flex items-center gap-2">
              {ctaText}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
