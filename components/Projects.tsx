"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Projects</p>
            <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">
              Recent exterior and build highlights
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-accent">
              Roof replacements, siding upgrades, additions, and custom decks built for long-term durability and
              curb appeal.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/projects">View all projects</Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * idx }}
              className="group relative overflow-hidden rounded-2xl shadow-card"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 560px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-white/85">
                  <span>{project.category}</span>
                  <span className="h-px w-8 bg-white/60" />
                  <span>{project.location}</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
