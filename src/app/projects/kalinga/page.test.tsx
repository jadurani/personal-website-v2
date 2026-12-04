import { PROJECTS } from "@lib/projects.contant";
import { expect, test, vi } from "vitest";
import { metadata } from "./page";

// next/font only works inside Next's compiler.
vi.mock("next/font/google", () => {
  const font = () => ({ className: "", variable: "", style: {} });
  return { Ibarra_Real_Nova: font, Public_Sans: font };
});

test("search results and link previews describe what Kalinga does", () => {
  expect(metadata.title).toBe("Kalinga | Jadurani Davalos");
  expect(metadata.description).toMatch(/PhilHealth-accredited facilities/);
  // About the project, not about me or how it was made.
  expect(metadata.description).not.toMatch(/\bI\b/);
  expect(metadata.description).not.toMatch(/AI coding agent/);
});

test("the project card describes what Kalinga does", () => {
  const card = PROJECTS.find((p) => p.title === "Kalinga");
  expect(card?.description).toMatch(/PhilHealth-accredited facilities/);
  expect(card?.description).not.toMatch(/AI coding agent/);
});
