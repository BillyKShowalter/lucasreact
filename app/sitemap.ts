import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/blog",
    "/services/roofing",
    "/services/additions",
    "/services/new-construction",
    "/services/decks",
    "/services/kitchen-bath-remodels",
    "/services/patios",
    "/services/custom-cabinets",
    "/projects",
    "/contact",
  ];

  const blogRoutes = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  const lastModified = new Date();

  return [...routes, ...blogRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
  }));
}
