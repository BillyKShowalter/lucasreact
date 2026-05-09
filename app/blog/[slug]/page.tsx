import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Tag } from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blogs";
import { BUSINESS } from "@/lib/constants";
import { SITE_URL, defaultMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { BlogCTA } from "@/components/BlogCTA";

type Params = { slug: string };

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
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
          url: `${SITE_URL}${post.coverImage}`,
          width: 1600,
          height: 900,
          alt: post.title,
        },
      ],
      url: `${SITE_URL}/blog/${resolvedParams.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  if (!post) return notFound();

  // LocalBusiness schema for structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    image: `${SITE_URL}${post.coverImage}`,
  };

  return (
    <article className="container mx-auto max-w-7xl space-y-8 px-6 pb-40 pt-32 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col gap-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-electric">
            Blog
          </p>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-accent">
            <span>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="h-px w-6 bg-gray-200" />
            <span className="inline-flex items-center gap-2 text-electric">
              <Clock3 className="h-4 w-4" />
              {post.readMinutes} min read
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-foreground"
              >
                <Tag className="h-3 w-3 text-electric" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-background/95 shadow-soft">
        <div className="relative h-[360px] w-full">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/25 to-electric/70" />
        </div>
        <div className="absolute inset-0 bg-grid-light opacity-15" />
        <div className="relative space-y-3 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-electric">
            Lucas Construction
          </p>
          <p className="max-w-3xl text-lg text-white/85">
            Roofing, exteriors, remodels, decks, and new construction—built
            cleanly for Indiana weather with clear communication.
          </p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="space-y-8 rounded-3xl border border-white/10 bg-surface/95 p-8 shadow-[0_25px_45px_rgba(0,0,0,0.18)]">
          {post.sections.map((section, sectionIdx) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-semibold text-foreground">
                {section.heading}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-muted"
                  dangerouslySetInnerHTML={{
                    __html: paragraph.replace(
                      /\[(.*?)\]\((.*?)\)/g,
                      '<a href="$2" class="text-electric hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-electric/50 rounded-sm">$1</a>'
                    ),
                  }}
                />
              ))}
              {/* Insert CTA after the 3rd section if it exists, or at the very end */}
              {sectionIdx === 2 && (
                <BlogCTA
                  title={`Need help with ${post.tags[0].toLowerCase()}?`}
                  description="We solve local construction challenges with documented scopes and daily updates."
                />
              )}
            </div>
          ))}
          {/* Fallback CTA if sections are fewer than 3 */}
          {post.sections.length < 3 && <BlogCTA />}
        </div>

        <div className="space-y-4 rounded-3xl border border-white/10 bg-background/95 p-6 shadow-[0_25px_45px_rgba(0,0,0,0.18)]">
          <h3 className="text-xl font-semibold text-foreground">
            Plan your project
          </h3>
          <p className="text-sm text-white/75">
            Need roofing, exteriors, remodels, or a new deck? We respond within
            one business day to schedule a site visit.
          </p>
          <div className="flex flex-col gap-3">
            <Button asChild>
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={BUSINESS.phoneLink}>Call {BUSINESS.phone}</Link>
            </Button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-surface/95 p-4 text-sm text-white/75">
            <p className="font-semibold text-foreground">More articles</p>
            <ul className="mt-3 space-y-2">
              {BLOG_POSTS.filter((p) => p.slug !== post.slug)
                .slice(0, 3)
                .map((p) => (
                  <li
                    key={p.slug}
                    className="flex justify-between gap-2 text-sm"
                  >
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-foreground hover:text-electric"
                    >
                      {p.title}
                    </Link>
                    <span className="text-xs text-accent">
                      {p.readMinutes} min
                    </span>
                  </li>
                ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-surface/95 p-4 text-sm text-white/75">
            <p className="font-semibold text-foreground">Service areas</p>
            <p>
              Terre Haute • Brazil • Clinton • West Terre Haute • Seelyville •
              Paris, IL • Sullivan • Greencastle
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
