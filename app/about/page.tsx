import Link from "next/link";
import Image from "next/image";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background pb-40">
      {/* 1. HERO SECTION (pt-40 clears the fixed Navbar) */}
      <section className="relative overflow-hidden px-6 pb-24 pt-32 sm:pt-40">
        <SectionGlow />
        <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left Column: Text Content */}
          <div className="space-y-8">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-electric">
              <span className="h-[1px] w-6 bg-electric"></span> About
            </p>

            <Reveal>
              <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                About{" "}
                <span className="bg-gradient-to-r from-electric to-white bg-clip-text text-transparent">
                  Lucas Construction
                </span>
              </h1>
            </Reveal>

            <p className="max-w-xl text-xl font-light leading-relaxed text-white/75">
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
                className="rounded-sm bg-electric px-8 py-4 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all hover:bg-electricHover"
              >
                Request a free estimate
              </Link>
              <Link
                href="/projects"
                className="rounded-sm border border-white/20 bg-surface px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-white/5"
              >
                See our work
              </Link>
            </div>
          </div>

          {/* Right Column: The Lucas Standard Image Card */}
          <div className="group relative h-full min-h-[500px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.7)]">
            <SectionGlow />

            {/* Background Image: Using the new main hero */}
            <div className="absolute inset-0 z-0 bg-black">
              <Image
                src="/images/lucas-construction-main-hero.webp"
                alt="Lucas Construction Indiana"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Cinematic Shadow: Heavy gradient ensures text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 flex h-full flex-col justify-end p-10 md:p-12">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                Lucas Construction
              </p>
              <h2 className="mb-4 font-heading text-3xl font-bold text-white">
                Serving Indiana since 2012
              </h2>
              <p className="mb-5 max-w-md text-base font-light leading-relaxed text-white/85">
                Proudly serving Indiana since 2012, Lucas Construction has built
                a reputation for dependable service, quality workmanship, and
                honest communication. We believe every project deserves careful
                planning, skilled execution, and a finished result that exceeds
                expectations.
              </p>
              <p className="mb-10 max-w-md text-base font-light leading-relaxed text-white/80">
                Our team combines experience, creativity, and precision to
                deliver remodeling and construction solutions tailored to each
                client&apos;s needs. Whether it&apos;s a residential renovation,
                commercial improvement, or custom addition, we approach every
                project with professionalism and pride.
              </p>

              {/* Stats Grid with electric accents */}
              <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
                <div>
                  <p className="mb-2 font-heading text-4xl font-bold text-electric">
                    25+
                  </p>
                  <p className="text-xs font-bold uppercase leading-relaxed tracking-widest text-white/70">
                    Years of collective experience
                  </p>
                </div>
                <div>
                  <p className="mb-2 font-heading text-4xl font-bold text-electric">
                    350+
                  </p>
                  <p className="text-xs font-bold uppercase leading-relaxed tracking-widest text-white/70">
                    Projects completed in Indiana
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Absolute Glow Accent in the background */}
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-electric/10 blur-[100px]" />
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Our Story
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Built on Trust, Crafted with Precision
            </h2>
          </div>
          <div className="space-y-6 font-light leading-relaxed text-muted">
            <p>
              Lucas Construction was founded on a simple principle: treat every
              project like it&apos;s your own home. What started as a small
              residential roofing crew in Terre Haute has grown into a
              full-service construction company serving the entire Wabash
              Valley, but our core values haven&apos;t changed.
            </p>
            <p>
              Owner Patrick Lucas built the company on the belief that
              construction shouldn&apos;t be stressful. We provide detailed scopes,
              transparent pricing, and daily communication so homeowners always
              know what&apos;s happening with their project. No surprises, no hidden
              fees, just honest work done right.
            </p>
            <p>
              Today, our team handles everything from emergency roof repairs to
              custom home builds, bringing the same attention to detail and
              commitment to quality on every job. We&apos;re licensed, insured, and
              proud of our A+ BBB rating and 5-star reviews from satisfied
              customers across Vigo County and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative z-10 bg-surface/30 px-6 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Why Choose Us
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              The Lucas Difference
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Local Expertise
              </h3>
              <p className="font-light leading-relaxed text-muted">
                We understand Indiana construction—from frost-depth requirements
                to storm-resistant roofing. Our team knows Vigo County building
                codes and works efficiently with local inspectors.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Transparent Process
              </h3>
              <p className="font-light leading-relaxed text-muted">
                Detailed scopes, itemized estimates, and daily photo updates.
                You&apos;ll never wonder what&apos;s happening with your project or where
                your money is going.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Clean Job Sites
              </h3>
              <p className="font-light leading-relaxed text-muted">
                We protect your property with ram board, dust barriers, and
                landscaping covers. Daily magnet sweeps and debris removal keep
                your yard safe and tidy.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Licensed & Insured
              </h3>
              <p className="font-light leading-relaxed text-muted">
                Full licensing and insurance coverage on every project. Your
                home and investment are protected from start to finish.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Quality Materials
              </h3>
              <p className="font-light leading-relaxed text-muted">
                We use premium materials from trusted suppliers—impact-rated
                shingles, fiber cement siding, quartz countertops—selected for
                durability and performance.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-background/50 p-6">
              <h3 className="mb-3 text-xl font-bold text-foreground">
                Warranty Protection
              </h3>
              <p className="font-light leading-relaxed text-muted">
                All our work is backed by manufacturer warranties and our own
                workmanship guarantee. We stand behind every project we
                complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="relative z-10 px-6 py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-electric">
              Credentials
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Professional Recognition
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface p-6">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-electric" />
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  A+ BBB Rating
                </h3>
                <p className="font-light leading-relaxed text-muted">
                  Recognized by the Better Business Bureau for uncompromising
                  integrity, ethical business practices, and exceptional
                  customer service.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface p-6">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-electric" />
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  5-Star Rated
                </h3>
                <p className="font-light leading-relaxed text-muted">
                  Consistently top-rated by customers for quality workmanship,
                  professional communication, and reliable project completion.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface p-6">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-electric" />
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  Fully Licensed
                </h3>
                <p className="font-light leading-relaxed text-muted">
                  Properly licensed for all construction work in Indiana, with
                  ongoing training to stay current with building codes and best
                  practices.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface p-6">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-electric" />
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  Insured Coverage
                </h3>
                <p className="font-light leading-relaxed text-muted">
                  Comprehensive liability and workers&apos; compensation insurance
                  protects your property and provides peace of mind on every
                  project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO Content Section */}
      <section className="container relative z-10 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="border-t border-white/10 pt-12">
            <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
              Your Trusted Terre Haute Construction Partner
            </h2>
            <div className="space-y-4 font-light leading-relaxed text-muted">
              <p>
                Lucas Construction is proud to call Terre Haute home. We
                understand the unique challenges of construction in the Wabash
                Valley—from the clay soil that affects foundations to the severe
                weather that tests our roofing installations. Our local
                knowledge means we build smarter, using techniques and materials
                specifically suited for Indiana&apos;s climate.
              </p>
              <p>
                We serve homeowners throughout Vigo County, including Brazil,
                Clinton, West Terre Haute, Seelyville, and surrounding
                communities. Our team is familiar with local suppliers, building
                departments, and neighborhood requirements, making every project
                run more smoothly.
              </p>
              <p>
                When you choose Lucas Construction, you&apos;re not just hiring a
                contractor—you&apos;re partnering with neighbors who care about our
                community. We&apos;re invested in every project because our
                reputation is built right here, one satisfied customer at a
                time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
