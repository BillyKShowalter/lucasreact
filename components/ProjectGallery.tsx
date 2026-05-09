"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import { PROJECTS, type ProjectEntry } from "@/lib/constants";

type ProjectGalleryProps = {
  projects?: ProjectEntry[];
};

export function ProjectGallery({ projects = PROJECTS }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const slides = useMemo(
    () =>
      projects.map((project) => ({
        src: project.image,
        alt: `${project.title} in ${project.location}`,
        title: project.title,
        description: `${project.category} - ${project.location}`,
      })),
    [projects],
  );

  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
      <div className="container px-6">
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-electric" />
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
              Project Gallery
            </p>
          </div>
          <h2 className="text-3xl font-semibold leading-tight tracking-normal text-white normal-case sm:text-5xl">
            Finished work with real visual proof.
          </h2>
          <p className="mt-5 text-lg font-light leading-relaxed text-white/75">
            A closer look at roofing, remodels, decks, patios, and custom
            construction work across Terre Haute and the Wabash Valley.
          </p>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {projects.map((project, index) => {
            const imagePosition = project.focalPoint
              ? `${project.focalPoint.x}% ${project.focalPoint.y}%`
              : "50% 50%";
            const isTall = index % 3 === 1;

            return (
              <button
                key={`${project.title}-${project.year}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-surface text-left shadow-[0_18px_50px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-electric/45 hover:shadow-[0_28px_70px_rgba(0,0,0,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
              >
                <span
                  className={`relative block ${isTall ? "aspect-[4/5]" : "aspect-[4/3]"} overflow-hidden`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} project in ${project.location}`}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: imagePosition }}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity group-hover:opacity-75" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-black/45 text-white backdrop-blur-md transition group-hover:border-electric/60 group-hover:text-electric">
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </span>
                <span className="block p-5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-electric">
                    {project.category}
                  </span>
                  <span className="mt-2 block text-xl font-semibold leading-tight tracking-normal text-white">
                    {project.title}
                  </span>
                  <span className="mt-3 flex items-center gap-2 text-sm font-light text-white/60">
                    <MapPin className="h-4 w-4 text-electric" />
                    {project.location} / {project.year}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        open={activeIndex >= 0}
        close={() => setActiveIndex(-1)}
        index={activeIndex >= 0 ? activeIndex : 0}
        slides={slides}
        controller={{ closeOnBackdropClick: true }}
      />
    </section>
  );
}
