import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { PROJECTS, type ProjectEntry } from "@/lib/constants";

type ProjectSpotlightProps = {
  project?: ProjectEntry;
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: string[];
  ctaHref?: string;
  ctaLabel?: string;
  imagePriority?: boolean;
};

const DEFAULT_FEATURES = [
  "Documented scope and daily progress updates",
  "Material details selected for Indiana weather",
  "Clean site protection and final walkthrough",
];

export function ProjectSpotlight({
  project = PROJECTS[2] ?? PROJECTS[0],
  eyebrow = "Featured Project",
  title,
  description,
  features = DEFAULT_FEATURES,
  ctaHref = "/projects",
  ctaLabel = "View Project Gallery",
  imagePriority = false,
}: ProjectSpotlightProps) {
  const imagePosition = project.focalPoint
    ? `${project.focalPoint.x}% ${project.focalPoint.y}%`
    : "50% 50%";

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-surface/80 py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
      <div className="container relative z-10 grid gap-10 px-6 lg:grid-cols-[1.08fr,0.92fr] lg:items-center lg:gap-14">
        <div className="group relative overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]">
            <Image
              src={project.image}
              alt={`${project.title} project in ${project.location}`}
              fill
              priority={imagePriority}
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.035]"
              style={{ objectPosition: imagePosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-white/10 bg-black/50 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {project.category}
              </span>
              <span className="rounded-md border border-white/10 bg-black/50 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                {project.year}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-electric" />
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-electric">
              {eyebrow}
            </p>
          </div>
          <h2 className="text-3xl font-semibold leading-tight tracking-normal text-white normal-case sm:text-5xl">
            {title ?? project.title}
          </h2>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-white/55">
            <MapPin className="h-4 w-4 text-electric" />
            {project.location}
          </p>
          <p className="mt-6 text-lg font-light leading-relaxed text-white/75">
            {description ?? project.summary}
          </p>

          <ul className="mt-8 space-y-3">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-base font-light leading-relaxed text-white/80"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-electric" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-md border border-electric/40 bg-electric px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black shadow-[0_18px_45px_rgba(245,158,11,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electricHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
