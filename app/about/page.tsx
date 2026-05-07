import Link from "next/link";
import Image from "next/image";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { Reveal } from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background pb-40 relative">
      {/* 1. HERO SECTION (pt-40 clears the fixed Navbar) */}
      <section className="pt-32 sm:pt-40 pb-24 px-6 relative overflow-hidden">
        <SectionGlow />
        <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <div className="space-y-8">
            <p className="text-electric font-bold tracking-[0.3em] uppercase text-xs flex items-center gap-2">
              <span className="w-6 h-[1px] bg-electric"></span> About
            </p>

            <Reveal>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground tracking-tight leading-tight">
                About{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">
                  Lucas Construction
                </span>
              </h1>
            </Reveal>

            <p className="text-white/75 text-xl leading-relaxed font-light max-w-xl">
              Lucas Construction started as a small crew doing residential
              roofing and now covers full remodels, new construction, and
              outdoor living additions while keeping the same values: clean
              sites, clear timelines, and crews that treat your home like their
              own.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              {/* Added bold, dark primary button for contrast */}
              <Link
                href="/contact"
                className="bg-electric text-black px-8 py-4 text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-electricHover transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)]"
              >
                Request a free estimate
              </Link>
              <Link
                href="/projects"
                className="px-8 py-4 rounded-sm border border-white/20 bg-surface text-white font-bold uppercase tracking-widest text-xs hover:bg-white/5 transition-colors duration-300"
              >
                See our work
              </Link>
            </div>
          </div>

          {/* Right Column: The Lucas Standard Image Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.7)] border border-white/10 group h-full min-h-[500px]">
            <SectionGlow />

            {/* Background Image: Using the new main hero */}
            <div className="absolute inset-0 bg-black z-0">
              <Image
                src="/images/lucas-construction-main-hero.webp"
                alt="Lucas Construction Indiana"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Cinematic Shadow: Heavy gradient ensures text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 p-10 md:p-12 h-full flex flex-col justify-end">
              <p className="text-white/50 font-bold tracking-[0.3em] uppercase text-[10px] mb-3">
                Lucas Construction
              </p>
              <h2 className="text-3xl font-heading font-bold text-white mb-4">
                Serving Indiana since 2012
              </h2>
              <p className="text-white/85 font-light leading-relaxed mb-5 text-base max-w-md">
                Proudly serving Indiana since 2012, Lucas Construction has built
                a reputation for dependable service, quality workmanship, and
                honest communication. We believe every project deserves careful
                planning, skilled execution, and a finished result that exceeds
                expectations.
              </p>
              <p className="text-white/80 font-light leading-relaxed mb-10 text-base max-w-md">
                Our team combines experience, creativity, and precision to
                deliver remodeling and construction solutions tailored to each
                client&apos;s needs. Whether it&apos;s a residential renovation,
                commercial improvement, or custom addition, we approach every
                project with professionalism and pride.
              </p>

              {/* Stats Grid with electric accents */}
              <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
                <div>
                  <p className="text-4xl font-heading font-bold text-electric mb-2">
                    25+
                  </p>
                  <p className="text-xs text-white/70 font-bold uppercase tracking-widest leading-relaxed">
                    Years of collective experience
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-heading font-bold text-electric mb-2">
                    350+
                  </p>
                  <p className="text-xs text-white/70 font-bold uppercase tracking-widest leading-relaxed">
                    Projects completed in Indiana
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Absolute Glow Accent in the background */}
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-electric/10 blur-[100px] pointer-events-none rounded-full" />
        </div>
      </section>
    </main>
  );
}
