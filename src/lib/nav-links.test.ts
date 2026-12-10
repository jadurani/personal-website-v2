import { expect, test } from "vitest";
import { navLinks } from "./nav-links";

test("leaves Writing out of the menu while nothing is published", () => {
  expect(navLinks({ hasWriting: false }).map((l) => l.label)).toEqual([
    "Home",
    "Projects",
    "Contact Me",
  ]);
});

test("shows Writing between Projects and Contact Me once a post is published", () => {
  const links = navLinks({ hasWriting: true });
  expect(links.map((l) => l.label)).toEqual([
    "Home",
    "Projects",
    "Writing",
    "Contact Me",
  ]);
  expect(links.find((l) => l.label === "Writing")?.path).toBe("/writing");
});
