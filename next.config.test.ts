import { expect, test } from "vitest";
import config from "./next.config.mjs";

test("old /blog links redirect permanently to /writing", async () => {
  const redirects = await config.redirects!();
  expect(redirects).toEqual(
    expect.arrayContaining([
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/blog/:slug", destination: "/writing/:slug", permanent: true },
    ])
  );
});
