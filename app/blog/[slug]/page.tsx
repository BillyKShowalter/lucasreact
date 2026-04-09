import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Tag } from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blogs";
import { BUSINESS } from "@/lib/constants";
import { defaultMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

type Params = { slug: string };

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return defaultMetadata;
  const urlTitle = `${post.title} | Lucas Construction Blog`;
  return {
    ...defaultMetadata,
    title: urlTitle,
    description: post.excerpt,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: urlTitle,
      description: post.excerpt,
      images: [
        {
          url: post.coverImage,
          width: 1600,
          height: 900,
          alt: post.title,
        },
      ],
    },
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();

  return (
    <article className="container space-y-8 pb-16">
      <div className="flex flex-col gap-4">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-accent hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">Blog</p>
          <h1 className="text-4xl font-semibold text-primary sm:text-5xl">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-accent">
            <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
            <span className="h-px w-6 bg-gray-200" />
            <span className="inline-flex items-center gap-2 text-secondary">
              <Clock3 className="h-4 w-4" />
              {post.readMinutes} min read
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
                <Tag className="h-3 w-3 text-secondary" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-primary shadow-soft">
        <div className="relative h-[360px] w-full">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/25 to-primary/70" />
        </div>
        <div className="absolute inset-0 bg-grid-light opacity-15" />
        <div className="relative space-y-3 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Lucas Construction</p>
          <p className="max-w-3xl text-lg text-white/85">
            Roofing, exteriors, remodels, decks, and new construction—built cleanly for Indiana weather with clear communication.
          </p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="space-y-8 rounded-3xl border border-gray-100 bg-white p-8 shadow-card">
          {post.sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-semibold text-primary">{section.heading}</h2>
              {section.body.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-accent">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="space-y-4 rounded-3xl border border-gray-100 bg-background p-6 shadow-card">
          <h3 className="text-xl font-semibold text-primary">Plan your project</h3>
          <p className="text-sm text-accent">
            Need roofing, exteriors, remodels, or a new deck? We respond within one business day to schedule a site visit.
          </p>
          <div className="flex flex-col gap-3">
            <Button asChild>
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>Call {BUSINESS.phone}</Link>
            </Button>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-4 text-sm text-accent">
            <p className="font-semibold text-primary">More articles</p>
            <ul className="mt-3 space-y-2">
              {BLOG_POSTS.filter((p) => p.slug !== post.slug)
                .slice(0, 3)
                .map((p) => (
                  <li key={p.slug} className="flex justify-between gap-2 text-sm">
                    <Link href={`/blog/${p.slug}`} className="text-primary hover:text-secondary">
                      {p.title}
                    </Link>
                    <span className="text-xs text-accent">{p.readMinutes} min</span>
                  </li>
                ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-4 text-sm text-accent">
            <p className="font-semibold text-primary">Service areas</p>
            <p>Terre Haute • Brazil • Clinton • West Terre Haute • Seelyville • Paris, IL • Sullivan • Greencastle</p>
          </div>
        </div>
      </div>
    </article>
  );
}
