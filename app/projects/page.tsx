import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, BUSINESS, type ProjectEntry } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { defaultMetadata } from "@/lib/seo";
import { TrustSection } from "@/components/TrustSection";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Projects | Lucas Construction",
  description: "Roofing, siding, remodels, additions, and deck projects completed across the Wabash Valley.",
};

const EXTENDED_PROJECTS: ProjectEntry[] = [
  ...PROJECTS,
  {
    title: "Standing seam metal accent roof",
    location: "Paris, IL",
    image: "https://images.unsplash.com/photo-1465805139202-a644e217f00e?auto=format&fit=crop&w=1400&q=80",
    category: "Metal Roofing",
    summary:
      "Precision standing seam metal roof with custom accent panels and a lifetime coating for storm-ready protection.",
    year: "2023",
  },
  {
    title: "Whole-home exterior refresh",
    location: "Greencastle, IN",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    category: "Exteriors",
    summary:
      "Fiber cement siding, new soffits, and painted trim tied to a documented punch list and photo updates for the entire wrap-around porch.",
    year: "2024",
  },
];

export default function ProjectsPage() {
  return (
    <div className="container space-y-10 pb-16">
      <div className="flex flex-col gap-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-accent hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
        <h1 className="text-4xl font-semibold text-primary sm:text-5xl">Project Gallery</h1>
        <p className="max-w-3xl text-lg text-accent">
          Roof replacements, siding upgrades, additions, and decks. Built cleanly with precise detailing and
          documented progress for homeowners.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link href="/contact">Request an estimate</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {EXTENDED_PROJECTS.map((project) => (
          <article key={project.title} className="group relative overflow-hidden rounded-3xl bg-white shadow-card">
            <div className="relative h-80 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 768px) 540px, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <div className="flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-white/85">
                <span>{project.category}</span>
                <span className="h-px w-8 bg-white/60" />
                <span>{project.location}</span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-white/80">{project.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.4em] text-white/70">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1">
                  Completed {project.year}
                </span>
              </div>
            </div>
            <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-primary shadow-card">
              View
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </article>
        ))}
      </div>
      <TrustSection />
    </div>
  );
}
