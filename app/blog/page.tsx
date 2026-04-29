import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata = {
  ...defaultMetadata,
  title: "Blog | Lucas Construction",
  description:
    "Local construction insights and homeowner guides for Terre Haute roofing, remodels, decks, and exterior maintenance.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Blog | Lucas Construction",
    description:
      "Local construction insights and homeowner guides for Terre Haute roofing, remodels, decks, and exterior maintenance.",
    images: [
      {
        url: `${SITE_URL}${BLOG_POSTS[0]?.coverImage ?? "/images/terre-haute-roofing-siding-1024.webp"}`,
        width: 1600,
        height: 900,
        alt: BLOG_POSTS[0]?.title ?? "Lucas Construction Blog",
      },
    ],
  },
};

export default function BlogLandingPage() {
  const featuredPost = BLOG_POSTS[0];
  const gridPosts = BLOG_POSTS.slice(1);

  return (
    <main className="min-h-screen bg-background pb-40">
      <section className="pt-40 pb-12 px-6">
        <div className="container max-w-7xl mx-auto border-b border-white/10 pb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 tracking-tight">
            Insights for <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-white">Terre Haute</span> homeowners
          </h1>
          <p className="text-white/75 text-lg max-w-2xl leading-relaxed font-light">
            Practical guides on roofing, exteriors, decks, and remodels—written specifically for Indiana weather, local codes, and fast project timelines.
          </p>
        </div>
      </section>

      {featuredPost && (
        <section className="px-6 mb-20">
          <div className="container max-w-7xl mx-auto">
            <Link
              href={`/blog/${featuredPost.slug}`}
              aria-label={`Read featured article: ${featuredPost.title}`}
              className="group relative flex flex-col md:flex-row bg-surface border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:border-electric/40 transition-all duration-500"
            >
              <div className="w-full md:w-1/2 h-72 md:h-auto relative overflow-hidden bg-black">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <p className="text-electric font-bold tracking-[0.2em] uppercase text-[10px] mb-4 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-electric" /> Featured Insight
                </p>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4 tracking-tight group-hover:text-electric transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-white/75 leading-relaxed mb-8 font-light line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center text-[11px] font-bold tracking-widest uppercase text-white mt-auto">
                  Read Article
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 text-electric transition-transform duration-300" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="px-6 relative z-10">
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                aria-label={`Read article: ${post.title}`}
                className="group flex flex-col bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-electric/30 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              >
                <div className="relative h-56 overflow-hidden bg-black">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-white/70 font-bold mb-4">
                    <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readMinutes} min
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3 tracking-tight group-hover:text-electric transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-white/75 text-sm leading-relaxed mb-8 flex-grow line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-[10px] font-bold tracking-widest uppercase text-electric mt-auto">
                    Read Article
                    <ArrowRight className="h-3 w-3 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
