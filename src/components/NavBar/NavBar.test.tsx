import { navLinks } from "@lib/nav-links";
import { fireEvent, render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { expect, test, vi } from "vitest";
import { NavBar } from "./NavBar";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));
// The menu icons are SVG imports without sizes in tests; a plain img will do.
vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

// The slide-in menu is "open" when its panel sits at right-0.
const menuPanel = (container: HTMLElement) =>
  container.querySelector("header > div.fixed")!;

test("the phone menu closes when the page changes, e.g. with the back button", () => {
  vi.mocked(usePathname).mockReturnValue("/projects");
  const links = navLinks({ hasWriting: true });
  const { container, rerender } = render(<NavBar links={links} />);

  fireEvent.click(screen.getByAltText("open menu icon"));
  expect(menuPanel(container).className).toMatch(/\bright-0\b/);

  // The layout keeps NavBar mounted across navigation; only the path changes.
  vi.mocked(usePathname).mockReturnValue("/writing");
  rerender(<NavBar links={links} />);
  expect(menuPanel(container).className).not.toMatch(/\bright-0\b/);
});
