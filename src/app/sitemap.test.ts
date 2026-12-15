import { getPosts } from "@lib/writing";
import { PROJECTS } from "@lib/projects.contant";
import { beforeEach, expect, test, vi } from "vitest";
import sitemap from "./sitemap";

// The real loader imports .mdx files, which only Next can compile.
vi.mock("@lib/writing", () => ({ getPosts: vi.fn() }));

beforeEach(() => {
  vi.mocked(getPosts).mockResolvedValue([]);
});

test("lists the main pages and every project on the live domain", async () => {
  const urls = (await sitemap()).map((entry) => entry.url);
  expect(urls).toEqual(
    expect.arrayContaining([
      "https://www.jadurani.me",
      "https://www.jadurani.me/projects",
      "https://www.jadurani.me/contact-me",
      ...PROJECTS.map((p) => `https://www.jadurani.me/projects/${p.path}`),
    ])
  );
  expect(new Set(urls).size).toBe(urls.length);
});

test("lists writing and each published post", async () => {
  vi.mocked(getPosts).mockResolvedValue([
    {
      slug: "first-post",
      title: "First post",
      date: "2026-12-05",
      description: "About the first post.",
    },
  ]);
  const entries = await sitemap();
  const urls = entries.map((entry) => entry.url);
  expect(urls).toContain("https://www.jadurani.me/writing");
  expect(urls).toContain("https://www.jadurani.me/writing/first-post");
  expect(
    entries.find((e) => e.url.endsWith("/writing/first-post"))?.lastModified
  ).toBe("2026-12-05");
  // Drafts never reach the sitemap: getPosts() already leaves them out in
  // production, so the sitemap must not ask for them.
  expect(getPosts).toHaveBeenCalledWith();
});

test("leaves writing out while there are no published posts", async () => {
  const urls = (await sitemap()).map((entry) => entry.url);
  expect(
    urls.some((url) => url.includes("/writing") || url.includes("/blog"))
  ).toBe(false);
});
