import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type InnerPageHeroProps = {
  badge?: string;
  title: ReactNode;
  description: string;
  image: string;
};

export function InnerPageHero({ badge, title, description, image }: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-primary text-white shadow-soft">
      <div className="relative h-[420px] w-full sm:h-[520px]">
        <Image
          src={image}
          alt={typeof title === "string" ? title : "Page hero background"}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/40 to-transparent" />
      </div>
      <div className="container relative z-10 mx-auto px-6 py-12 sm:py-16">
        <div className="max-w-3xl rounded-[28px] border border-white/10 bg-black/40 p-8 shadow-[0_0_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          {badge && (
            <span className="inline-flex rounded-full border border-electric/30 bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-electric">
              {badge}
            </span>
          )}
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-light text-primaryDark sm:text-xl">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-electric text-black hover:bg-white">
              <Link href="/contact">Request Estimate</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:border-white">
              <Link href="/services/roofing">View Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
