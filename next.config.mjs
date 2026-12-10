import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // PostHog's /ingest endpoints use trailing slashes; don't redirect them.
  skipTrailingSlashRedirect: true,
  // Analytics go through our own domain to PostHog EU (see instrumentation-client.ts).
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
  // The section used to live at /portfolio; keep old links working.
  async redirects() {
    return [
      { source: "/portfolio", destination: "/projects", permanent: true },
      {
        source: "/portfolio/:slug*",
        destination: "/projects/:slug*",
        permanent: true,
      },
      // The writing section was briefly called the blog.
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/blog/:slug", destination: "/writing/:slug", permanent: true },
    ];
  },
};

// Compiles .mdx imports: posts in src/content/writing, styled by
// src/mdx-components.tsx.
const withMDX = createMDX();

export default withMDX(nextConfig);
