import { describe, expect, test } from "vitest";
import { formatPostDate, listPosts } from "./writing";

const meta = (date: string, draft = false) => ({
  title: `Post from ${date}`,
  date,
  description: "About the post.",
  draft,
});

describe("listPosts", () => {
  const files = [
    { file: "older.mdx", metadata: meta("2026-01-10") },
    { file: "draft.mdx", metadata: meta("2026-12-01", true) },
    { file: "newer.mdx", metadata: meta("2026-11-30") },
  ];

  test("leaves drafts out", () => {
    const slugs = listPosts(files, { includeDrafts: false }).map((p) => p.slug);
    expect(slugs).not.toContain("draft");
    expect(slugs).toHaveLength(2);
  });

  test("keeps drafts when asked (for previewing in dev)", () => {
    const slugs = listPosts(files, { includeDrafts: true }).map((p) => p.slug);
    expect(slugs).toContain("draft");
  });

  test("puts the newest post first", () => {
    const slugs = listPosts(files, { includeDrafts: true }).map((p) => p.slug);
    expect(slugs).toEqual(["draft", "newer", "older"]);
  });

  test("uses the file name without .mdx as the slug and ignores other files", () => {
    const posts = listPosts(
      [
        { file: "hello-world.mdx", metadata: meta("2026-01-01") },
        { file: "notes.txt", metadata: meta("2026-01-02") },
      ],
      { includeDrafts: false }
    );
    expect(posts).toEqual([{ slug: "hello-world", ...meta("2026-01-01") }]);
  });

  test("treats a missing draft flag as published", () => {
    const { title, date, description } = meta("2026-01-01");
    const noDraftFlag = { title, date, description };
    const posts = listPosts([{ file: "a.mdx", metadata: noDraftFlag }], {
      includeDrafts: false,
    });
    expect(posts.map((p) => p.slug)).toEqual(["a"]);
  });

  test("fails loudly when a post is missing its title or date", () => {
    expect(() =>
      listPosts([{ file: "broken.mdx", metadata: { title: "No date" } }], {
        includeDrafts: false,
      })
    ).toThrow(/broken\.mdx/);
  });
});

test("formats the date for readers without shifting the day", () => {
  expect(formatPostDate("2026-12-05")).toBe("December 5, 2026");
});
