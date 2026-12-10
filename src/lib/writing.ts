import { readdir } from "node:fs/promises";
import path from "node:path";
import { navLinks, type NavLink } from "./nav-links";

/** What each post exports as `export const metadata = { ... }`. */
export type PostMetadata = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  description: string;
  /** Drafts are hidden in production builds and shown in `next dev`. */
  draft?: boolean;
};

export type Post = PostMetadata & { slug: string };

type PostFile = { file: string; metadata: Partial<PostMetadata> };

const POSTS_DIR = path.join(process.cwd(), "src/content/writing");

/**
 * Turns the raw `.mdx` files into the list of posts to show: slug from the
 * file name, drafts left out unless asked for, newest first.
 */
export function listPosts(
  files: PostFile[],
  { includeDrafts }: { includeDrafts: boolean }
): Post[] {
  return files
    .filter(({ file }) => file.endsWith(".mdx"))
    .map(({ file, metadata }) => {
      const { title, date, description } = metadata;
      if (!title || !date || !description) {
        throw new Error(
          `src/content/writing/${file} needs \`export const metadata = { title, date, description }\`.`
        );
      }
      return { slug: file.replace(/\.mdx$/, ""), ...metadata } as Post;
    })
    .filter((post) => includeDrafts || !post.draft)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    );
}

/** Imports a post's compiled MDX module (its content and metadata). */
export function importPost(slug: string) {
  // The .mdx extension must be spelled out so the bundler can find the files.
  return import(`../content/writing/${slug}.mdx`);
}

/** Every post to publish. Drafts are included only outside production. */
export async function getPosts(): Promise<Post[]> {
  const files = await readdir(POSTS_DIR);
  const entries = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => ({
        file,
        metadata: (await importPost(file.replace(/\.mdx$/, ""))).metadata ?? {},
      }))
  );
  return listPosts(entries, {
    includeDrafts: process.env.NODE_ENV !== "production",
  });
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}

/** "2026-12-05" -> "December 5, 2026", in UTC so the day never shifts. */
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** The menu links, with Writing only when at least one post is listed. */
export async function getNavLinks(): Promise<NavLink[]> {
  return navLinks({ hasWriting: (await getPosts()).length > 0 });
}
