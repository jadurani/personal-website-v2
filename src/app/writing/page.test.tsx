import { getPosts } from "@lib/writing";
import { notFound } from "next/navigation";
import { expect, test, vi } from "vitest";
import WritingPage from "./page";

// The real loader imports .mdx files, which only Next can compile.
vi.mock("@lib/writing", () => ({
  getPosts: vi.fn(),
  formatPostDate: (d: string) => d,
}));
vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

test("/writing is not found while nothing is published, so /blog never lands on an empty page", async () => {
  vi.mocked(getPosts).mockResolvedValue([]);
  await expect(WritingPage()).rejects.toThrow("NEXT_NOT_FOUND");
  expect(notFound).toHaveBeenCalled();
});
