import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs";
import { defaultMetadata, SITE_URL } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Blog | Construction Tips & Guides | Lucas Construction | Terre Haute",
  description:
    "Expert construction insights and homeowner guides for Terre Haute roofing, remodels, decks, patios, and exterior maintenance. Local advice for Indiana weather and building codes.",
  keywords: [
    "Terre Haute roofing tips",
    "Indiana home remodeling",
    "deck building guide",
    "exterior maintenance",
    "storm damage repair",
    "home improvement Wabash Valley",
  ],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Blog | Construction Tips & Guides | Lucas Construction",
    description:
      "Expert construction insights and homeowner guides for Terre Haute roofing, remodels, decks, patios, and exterior maintenance.",
    images: [
      {
        url: `${SITE_URL}${BLOG_POSTS[0]?.coverImage ?? "/images/terre-haute-roofing-siding-1024.webp"}`,
        width: 1600,
        height: 900,
        alt: BLOG_POSTS[0]?.title ?? "Lucas Construction Blog",
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [
      `${SITE_URL}${BLOG_POSTS[0]?.coverImage ?? "/images/terre-haute-roofing-siding-1024.webp"}`,
    ],
  },
};

export default function BlogLandingPage() {
  const featuredPost = BLOG_POSTS[0];
  const gridPosts = BLOG_POSTS.slice(1);

  return (
    <main className="min-h-screen bg-background pb-40">
      <section className="px-6 pb-12 pt-40">
        <div className="container mx-auto max-w-7xl border-b border-white/10 pb-12">
          <h1 className="mb-6 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Insights for{" "}
            <span className="bg-gradient-to-r from-electric to-white bg-clip-text text-transparent">
              Terre Haute
            </span>{" "}
            Homeowners
          </h1>
          <p className="max-w-2xl text-lg font-light leading-relaxed text-white/75">
            Practical guides on roofing, exteriors, decks, and remodels—written
            specifically for Indiana weather, local codes, and fast project
            timelines.
          </p>
        </div>
      </section>

      {/* Blog Introduction Content */}
      <section className="relative z-10 px-6 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 font-light leading-relaxed text-muted">
            <p>
              At Lucas Construction, we believe informed homeowners make better
              decisions. Our blog provides practical, locally-focused advice for
              homeowners across the Wabash Valley. From understanding Indiana
              building codes to choosing materials that withstand our unique
              climate, we cover the topics that matter most to our community.
            </p>
            <p>
              Each article is written by our experienced team, drawing on years
              of hands-on construction work in Terre Haute, Brazil, Clinton, and
              surrounding areas. Whether you&apos;re planning a roof replacement,
              kitchen remodel, or deck addition, our guides will help you
              navigate the process with confidence.
            </p>
          </div>
        </div>
      </section>

      {featuredPost && (
        <section className="mb-20 px-6">
          <div className="container mx-auto max-w-7xl">
            <Link
              href={`/blog/${featuredPost.slug}`}
              aria-label={`Read featured article: ${featuredPost.title}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl transition-all duration-500 hover:border-electric/40 md:flex-row"
            >
              <div className="relative h-72 w-full overflow-hidden bg-black md:h-auto md:w-1/2">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  priority
                  className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="flex w-full flex-col justify-center p-8 md:w-1/2 md:p-12">
                <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-electric">
                  <span className="h-[1px] w-4 bg-electric" /> Featured Insight
                </p>
                <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground transition-colors group-hover:text-electric">
                  {featuredPost.title}
                </h2>
                <p className="mb-8 line-clamp-3 font-light leading-relaxed text-white/75">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-auto flex items-center text-[11px] font-bold uppercase tracking-widest text-white">
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4 text-electric transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="relative z-10 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                aria-label={`Read article: ${post.title}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-electric/30"
              >
                <div className="relative h-56 overflow-hidden bg-black">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-grow flex-col p-8">
                  <div className="mb-4 flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/70">
                    <span>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readMinutes} min
                    </span>
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-electric">
                    {post.title}
                  </h3>
                  <p className="mb-8 line-clamp-2 flex-grow text-sm leading-relaxed text-white/75">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-widest text-electric">
                    Read Article
                    <ArrowRight className="ml-2 h-3 w-3 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog CTA Section */}
      <section className="container relative z-10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-8 text-center shadow-2xl md:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent" />
            <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
              Have a Construction Question?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl font-light leading-relaxed text-muted">
              Our team is here to help with all your roofing, remodeling, and
              construction needs. Contact us for expert advice and a free
              estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-md bg-electric px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-black shadow-lg transition-all hover:-translate-y-0.5 hover:bg-electricHover"
              >
                Contact Us
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-white/20 bg-transparent px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all hover:bg-white/5"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
