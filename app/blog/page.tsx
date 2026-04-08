import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowUpRight, Clock3, Tag } from "lucide-react";
import { getAllPosts } from "@/lib/blogs";
import { defaultMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Blog | Lucas Construction",
  description: "Construction, roofing, remodeling, and exterior guides for Terre Haute homeowners.",
};

const posts = getAllPosts();

export default function BlogPage() {
  return (
    <div className="container space-y-10 pb-16">
      <div className="rounded-3xl bg-primary text-white p-10 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Blog</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Insights for Terre Haute homeowners</h1>
        <p className="mt-3 max-w-3xl text-lg text-white/80">
          Practical guides on roofing, exteriors, decks, and remodels—written for Indiana weather, local codes,
          and fast project timelines.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="dark" className="bg-secondary hover:bg-secondaryDark">
            <Link href="/contact">Request an estimate</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:border-white/60">
            <Link href="/services/roofing">See our services</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card">
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 768px) 520px, 100vw"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
            </div>
            <div className="space-y-3 p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-accent">
                <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                <span className="h-px w-6 bg-gray-200" />
                <span className="inline-flex items-center gap-1 text-secondary">
                  <Clock3 className="h-4 w-4" />
                  {post.readMinutes} min read
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-primary group-hover:text-secondary">{post.title}</h2>
              <p className="text-sm leading-relaxed text-accent">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
                    <Tag className="h-3 w-3 text-secondary" />
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2">
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary">
                  Read article
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
