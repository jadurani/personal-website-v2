import { getPosts } from "@lib/blog";
import { PROJECTS } from "@lib/projects.contant";
import type { MetadataRoute } from "next";

const SITE = "https://www.jadurani.me";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    "/projects",
    "/contact-me",
    ...PROJECTS.map((p) => `/projects/${p.path}`),
  ];
  // getPosts() leaves drafts out in production builds.
  const posts = await getPosts();
  const blog: MetadataRoute.Sitemap = posts.length
    ? [
        { url: `${SITE}/blog` },
        ...posts.map((post) => ({
          url: `${SITE}/blog/${post.slug}`,
          lastModified: post.date,
        })),
      ]
    : [];
  return [...paths.map((path) => ({ url: `${SITE}${path}` })), ...blog];
}
