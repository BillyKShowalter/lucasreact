import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowUpRight, Clock3, Tag } from "lucide-react";
import { getAllPosts, type BlogPost } from "@/lib/blogs";
import { defaultMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { TrustSection } from "@/components/TrustSection";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Blog | Lucas Construction",
  description: "Construction, roofing, remodeling, and exterior guides for Terre Haute homeowners.",
};

export default function BlogPage() {
  let posts: BlogPost[] = [];

  try {
    const fetched = getAllPosts();
    if (Array.isArray(fetched)) {
      posts = fetched;
    }
  } catch {
    posts = [];
  }

  const hasPosts = posts.length > 0;
  const featuredPost = hasPosts ? posts[0] : undefined;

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

      {featuredPost && (
        <div className="rounded-3xl border border-white/30 bg-white/10 p-8 text-white shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">Featured insight</p>
          <h2 className="mt-2 text-3xl font-semibold">{featuredPost.title}</h2>
          <p className="mt-2 text-sm text-white/80">{featuredPost.excerpt}</p>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-200"
          >
            Read featured article
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {hasPosts ? (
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
      ) : (
        <div className="rounded-3xl border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-accent shadow-card">
          <p>No blog posts are available right now. Check back soon for local construction insights.</p>
          <p className="mt-3 text-xs text-accent">
            Need help sooner? Request a custom guide or call us for a quick consult—our crew responds within one business day.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="sm">
              <Link href="/contact">Request an estimate</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={`/contact`}>Download our remodel checklist</Link>
            </Button>
          </div>
        </div>
      )}
      <TrustSection />
    </div>
  );
}
