import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS, type ProjectEntry } from "@/lib/constants";
import { defaultMetadata } from "@/lib/seo";
import { TrustSection } from "@/components/TrustSection";
import { InnerPageHero } from "@/components/InnerPageHero";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Project Portfolio | Lucas Construction",
  description: "Roofing, siding, custom cabinets, additions, and deck projects completed across Terre Haute and the Wabash Valley.",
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
    <>
      <InnerPageHero
        badge="Portfolio"
        title={
          <>
            Proof of <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">Execution.</span>
          </>
        }
        subtitle="Roof replacements, custom cabinetry, additions, and outdoor living spaces built without compromise across the Wabash Valley."
        imageSrc="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2500&auto=format&fit=crop"
      />

      <section className="py-24 relative z-10 bg-background border-b border-white/5">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {EXTENDED_PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col relative overflow-hidden rounded-[24px] liquid-glass border border-white/10 hover:border-electric/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,210,255,0.1)]"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover saturate-[0.85] group-hover:saturate-100 transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 400px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-sm bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-electric shadow-lg z-20">
                    {project.category}
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-8">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-primaryDark mb-4">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {project.location}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span>Completed {project.year}</span>
                  </div>

                  <h3 className="text-2xl font-light text-white mb-3 group-hover:text-electric transition-colors">{project.title}</h3>
                  <p className="text-sm font-light text-primaryDark leading-relaxed mb-8 flex-1">{project.summary}</p>

                  <div className="mt-auto border-t border-white/10 pt-6">
                    <Link href="/contact" className="inline-flex items-center justify-between w-full text-xs font-bold text-primaryLight group-hover:text-electric transition-colors uppercase tracking-widest">
                      Request Similar Build <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrustSection />
    </>
  );
}
